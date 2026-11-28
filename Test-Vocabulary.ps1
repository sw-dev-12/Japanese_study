#requires -Version 7.0
param(
    [Parameter(Mandatory)][string]$ArchivePath,
    [Parameter(Mandatory)][string]$NamesArchivePath
)

$ErrorActionPreference = 'Stop'
function Read-GeneratedJson([string]$Filename, [string]$Variable) {
    $text = Get-Content -LiteralPath (Join-Path $PSScriptRoot "..\$Filename") -Raw
    return ConvertFrom-Json -AsHashtable -InputObject ($text -replace "(?s)^.*?const $Variable = ", '' -replace ';\s*$', '')
}
$catalog = Read-GeneratedJson 'kanji-catalog.js' 'kanjiCatalog'
$vocabulary = Read-GeneratedJson 'kanji-vocabulary.js' 'kanjiVocabulary'
$requests = @{}
$rowsChecked = 0
foreach ($entry in $catalog) {
    $rows = $vocabulary[$entry.character]
    if ($rows.Count -lt 1 -or $rows.Count -gt 2) { throw "Invalid word count: $($entry.character)" }
    $spellings = [Collections.Generic.HashSet[string]]::new()
    foreach ($row in $rows) {
        if ($row.Count -ne 4 -or @($row | Where-Object { $_ -isnot [string] -or -not $_ }).Count) {
            throw "Invalid row shape: $($entry.character)"
        }
        if (-not $row[0].Contains($entry.character) -or -not $spellings.Add($row[0])) {
            throw "Unrelated or duplicated word: $($entry.character)"
        }
        if ($row[1] -notmatch '^[\p{IsHiragana}\p{IsKatakana}ー・]+$') { throw "Invalid kana reading: $($row[0])" }
        if (-not $requests.ContainsKey($row[3])) { $requests[$row[3]] = [Collections.Generic.List[object]]::new() }
        $requests[$row[3]].Add($row)
    }
}
if ($vocabulary.Count -ne $catalog.Count) { throw 'Catalogue/vocabulary key counts differ.' }
foreach ($expected in @(
    @{ character = '万'; word = '万' },
    @{ character = '漢'; word = '漢字' },
    @{ character = '駅'; word = '駅' }
)) {
    if ($vocabulary[$expected.character].Count -lt 2 -or
        -not @($vocabulary[$expected.character] | Where-Object { $_[0] -ceq $expected.word }).Count) {
        throw "Common-word ranking regression: $($expected.character)"
    }
}
Add-Type -AssemblyName System.IO.Compression.FileSystem
foreach ($source in @(
    @{ path = $ArchivePath; prefix = ''; hash = 'EF3EA475127CE2A85C60BAA3CA5A8F7E33B836E02C4FAD6633B3DD72D2B362C9' },
    @{ path = $NamesArchivePath; prefix = 'jmnedict:'; hash = 'FC65946E5D446A22071255D433C41034F6EDEDAAC42A2F150BDD10AEE33E2656' }
)) {
    if ((Get-FileHash -LiteralPath $source.path -Algorithm SHA256).Hash -ne $source.hash) { throw 'Source checksum mismatch.' }
    $zip = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $source.path))
    $stream = [IO.StreamReader]::new($zip.Entries[0].Open())
    $reader = [Newtonsoft.Json.JsonTextReader]::new($stream)
    $pending = [Collections.Generic.HashSet[string]]::new([string[]]@($requests.Keys | Where-Object {
        if ($source.prefix) { $_.StartsWith($source.prefix) } else { -not $_.Contains(':') }
    }))
    try {
        while ($reader.Read()) {
            if ($reader.TokenType -eq 'PropertyName' -and $reader.Value -eq 'words') {
                $null = $reader.Read()
                break
            }
        }
        while ($reader.Read() -and $reader.TokenType -ne 'EndArray') {
            $token = [Newtonsoft.Json.Linq.JObject]::Load($reader)
            $id = $source.prefix + [string]$token['id']
            if (-not $requests.ContainsKey($id)) { continue }
            $word = ConvertFrom-Json -AsHashtable -InputObject $token.ToString()
            foreach ($row in $requests[$id]) {
                if (-not @($word.kanji | Where-Object { $_.text -ceq $row[0] }).Count) { throw "Spelling mismatch: $id" }
                $reading = $word.kana | Where-Object {
                    $_.text -ceq $row[1] -and ($_.appliesToKanji -ccontains '*' -or $_.appliesToKanji -ccontains $row[0])
                } | Select-Object -First 1
                if (-not $reading) { throw "Incompatible reading: $id" }
                $valid = $false
                if ($source.prefix) {
                    foreach ($translation in $word.translation) {
                        if ($translation.type -cnotcontains 'given') { continue }
                        foreach ($english in $translation.translation) {
                            if ($english.lang -eq 'eng' -and $row[2] -ceq "$($english.text) [given name; name example, not general vocabulary]") {
                                $valid = $true
                            }
                        }
                    }
                }
                else {
                    foreach ($sense in $word.sense) {
                        if (($sense.appliesToKanji -cnotcontains '*' -and $sense.appliesToKanji -cnotcontains $row[0]) -or
                            ($sense.appliesToKana -cnotcontains '*' -and $sense.appliesToKana -cnotcontains $row[1])) { continue }
                        if (@($sense.misc | Where-Object { $_ -cin @('derog', 'vulg', 'X', 'sens') }).Count) { continue }
                        $gloss = @($sense.gloss | Where-Object { $_.lang -eq 'eng' } | Select-Object -First 3 -ExpandProperty text) -join '; '
                        if ($gloss -and ($row[2] -ceq $gloss -or $row[2].StartsWith("$gloss [", [StringComparison]::Ordinal) -or
                            $row[2].StartsWith("$gloss (", [StringComparison]::Ordinal))) { $valid = $true }
                    }
                }
                if (-not $valid) { throw "Meaning does not match an eligible spelling/reading sense: $id" }
                $rowsChecked++
            }
            $requests.Remove($id)
            $null = $pending.Remove($id)
            if (-not $pending.Count) { break }
        }
    }
    finally { $reader.Close(); $stream.Dispose(); $zip.Dispose() }
}
if ($requests.Count) { throw "Unverified source IDs: $($requests.Keys -join ', ')" }
Write-Output "PASS: $rowsChecked word/name rows for $($catalog.Count) kanji verified against pinned dictionary spellings, readings and English senses."