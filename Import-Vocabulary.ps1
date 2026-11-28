#requires -Version 7.0
param([string]$ArchivePath, [string]$NamesArchivePath)

$ErrorActionPreference = 'Stop'
$revision = '3.6.2+20261019180022'
$checksum = 'EF3EA475127CE2A85C60BAA3CA5A8F7E33B836E02C4FAD6633B3DD72D2B362C9'
$source = "https://github.com/scriptin/jmdict-simplified/releases/download/$revision/jmdict-eng-$revision.json.zip"
$downloaded = -not $ArchivePath
$downloadedNames = -not $NamesArchivePath
if ($downloaded) {
    $ArchivePath = Join-Path ([IO.Path]::GetTempPath()) "nihongo-kaidan-jmdict-$([guid]::NewGuid()).zip"
}
if ($downloadedNames) {
    $NamesArchivePath = Join-Path ([IO.Path]::GetTempPath()) "nihongo-kaidan-jmnedict-$([guid]::NewGuid()).zip"
}

function Test-Applies($Restrictions, [string]$Text) {
    return @($Restrictions) -ccontains '*' -or @($Restrictions) -ccontains $Text
}

try {
    if ($downloaded) { Invoke-WebRequest -Uri $source -OutFile $ArchivePath }
    if ((Get-FileHash -LiteralPath $ArchivePath -Algorithm SHA256).Hash -ne $checksum) {
        throw 'JMdict archive checksum mismatch. No vocabulary was written.'
    }
    $catalogText = Get-Content -LiteralPath (Join-Path $PSScriptRoot '..\kanji-catalog.js') -Raw
    $catalog = ConvertFrom-Json -InputObject ($catalogText -replace '(?s)^.*?const kanjiCatalog = ', '' -replace ';\s*$', '')
    $levels = @{}
    $candidates = @{}
    foreach ($entry in $catalog) {
        $levels[$entry.character] = [int]$entry.level.Substring(1)
        $candidates[$entry.character] = [Collections.Generic.List[object]]::new()
    }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $ArchivePath))
    try {
        $stream = [IO.StreamReader]::new($zip.Entries[0].Open())
        $reader = [Newtonsoft.Json.JsonTextReader]::new($stream)
        try {
            $tags = $null
            $inWords = $false
            while ($reader.Read()) {
                if ($reader.TokenType -eq 'PropertyName' -and $reader.Value -eq 'tags') {
                    $null = $reader.Read()
                    $tags = ConvertFrom-Json -AsHashtable -InputObject ([Newtonsoft.Json.Linq.JObject]::Load($reader).ToString())
                }
                elseif ($reader.TokenType -eq 'PropertyName' -and $reader.Value -eq 'words') {
                    $null = $reader.Read()
                    $inWords = $true
                    break
                }
            }
            if (-not $inWords -or -not $tags) { throw 'Unexpected JMdict metadata structure.' }
            $processed = 0
            while ($reader.Read() -and $reader.TokenType -ne 'EndArray') {
                $token = [Newtonsoft.Json.Linq.JObject]::Load($reader)
                $processed++
                if (-not $token['kanji'].HasValues) { continue }
                $eligibleSpellings = [Collections.Generic.HashSet[string]]::new()
                foreach ($spellingToken in $token['kanji']) {
                    $text = [string]$spellingToken['text']
                    if ($text.Length -gt 10) { continue }
                    $lowerBound = $text.Length * 5
                    if ([string]$spellingToken['common'] -eq 'False') { $lowerBound += 100 }
                    foreach ($characterValue in $text.ToCharArray()) {
                        $character = [string]$characterValue
                        if (-not $levels.ContainsKey($character)) { continue }
                        $list = $candidates[$character]
                        if ($list.Count -lt 2 -or $lowerBound -le $list[1].score) {
                            $null = $eligibleSpellings.Add($text)
                            break
                        }
                    }
                }
                if (-not $eligibleSpellings.Count) { continue }
                $word = ConvertFrom-Json -AsHashtable -InputObject $token.ToString()
                foreach ($spelling in $word.kanji) {
                    $text = $spelling.text
                    if (-not $eligibleSpellings.Contains($text)) { continue }
                    $characters = @($text.ToCharArray() | ForEach-Object { [string]$_ } | Where-Object { $levels.ContainsKey($_) } | Select-Object -Unique)
                    if (-not $characters.Count -or $text.Length -gt 10) { continue }
                    $minimumScore = $text.Length * 5
                    if (-not $spelling.common) { $minimumScore += 100 }
                    $canImprove = $false
                    foreach ($character in $characters) {
                        $list = $candidates[$character]
                        if ($list.Count -lt 2 -or $minimumScore -le $list[1].score) {
                            $canImprove = $true
                            break
                        }
                    }
                    if (-not $canImprove) { continue }
                    $best = $null
                    foreach ($reading in $word.kana) {
                        if (-not (Test-Applies $reading.appliesToKanji $text)) { continue }
                        foreach ($sense in $word.sense) {
                            if (-not (Test-Applies $sense.appliesToKanji $text) -or
                                -not (Test-Applies $sense.appliesToKana $reading.text)) { continue }
                            if (@($sense.misc | Where-Object { $_ -cin @('derog', 'vulg', 'X', 'sens') }).Count) { continue }
                            $glosses = @($sense.gloss | Where-Object { $_.lang -eq 'eng' } | Select-Object -First 3 -ExpandProperty text)
                            if (-not $glosses.Count) { continue }
                            $markers = @($spelling.tags) + @($reading.tags) + @($sense.misc) + @($sense.field) + @($sense.dialect)
                            $labels = @($markers | Select-Object -Unique | ForEach-Object {
                                if (-not $tags.Contains($_)) { throw "Unknown dictionary tag: $_" }
                                $tags[$_]
                            })
                            $meaning = $glosses -join '; '
                            if ($labels.Count) { $meaning += ' [' + ($labels -join '; ') + ']' }
                            if ($sense.info.Count) { $meaning += ' (' + ($sense.info -join '; ') + ')' }
                            $score = $text.Length * 5
                            if (-not $spelling.common) { $score += 100 }
                            if (-not $reading.common) { $score += 15 }
                            $score += $markers.Count * 40
                            if (@($markers | Where-Object { $_ -cin @('arch', 'obs', 'obsc', 'rare', 'uk', 'oK', 'ok', 'rK', 'rk', 'sK', 'ik', 'iK', 'ateji') }).Count) {
                                $score += 1000
                            }
                            if (-not $best -or $score -lt $best.score) {
                                $best = [pscustomobject]@{
                                    word = $text
                                    reading = $reading.text
                                    meaning = $meaning
                                    id = $word.id
                                    score = $score
                                }
                            }
                            break
                        }
                    }
                    if (-not $best) { continue }
                    foreach ($character in $characters) {
                        $difficulty = 0
                        foreach ($other in $characters) {
                            if ($levels[$other] -lt $levels[$character]) { $difficulty += 30 }
                        }
                        $candidate = [pscustomobject]@{
                            word = $best.word
                            reading = $best.reading
                            meaning = $best.meaning
                            id = $best.id
                            score = $best.score + $difficulty
                        }
                        $list = $candidates[$character]
                        for ($i = $list.Count - 1; $i -ge 0; $i--) {
                            if ($list[$i].word -eq $candidate.word) {
                                if ($list[$i].score -le $candidate.score) { $candidate = $null; break }
                                $list.RemoveAt($i)
                            }
                        }
                        if (-not $candidate) { continue }
                        $list.Add($candidate)
                        if ($list.Count -gt 1) {
                            $ranked = @($list | Sort-Object score, word, reading, id | Select-Object -First 2)
                            $list.Clear()
                            $list.AddRange([object[]]$ranked)
                        }
                    }
                    $nameIds = @{
                        '崚' = '5723291'; '晟' = '5725211'; '舜' = '5363488'
                        '彪' = '5613836'; '赳' = '5736831'
                    }
                    $neededNames = @($nameIds.Keys | Where-Object { -not $candidates[$_].Count })
                    if ($neededNames.Count) {
                        if ($downloadedNames) {
                            Invoke-WebRequest -Uri "https://github.com/scriptin/jmdict-simplified/releases/download/$revision/jmnedict-all-$revision.json.zip" -OutFile $NamesArchivePath
                        }
                        if ((Get-FileHash -LiteralPath $NamesArchivePath -Algorithm SHA256).Hash -ne 'FC65946E5D446A22071255D433C41034F6EDEDAAC42A2F150BDD10AEE33E2656') {
                            throw 'JMnedict archive checksum mismatch.'
                        }
                        $namesZip = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $NamesArchivePath))
                        $namesStream = [IO.StreamReader]::new($namesZip.Entries[0].Open())
                        $namesReader = [Newtonsoft.Json.JsonTextReader]::new($namesStream)
                        try {
                            while ($namesReader.Read()) {
                                if ($namesReader.TokenType -eq 'PropertyName' -and $namesReader.Value -eq 'words') {
                                    $null = $namesReader.Read()
                                    break
                                }
                            }
                            $remaining = [Collections.Generic.HashSet[string]]::new([string[]]$neededNames)
                            while ($remaining.Count -and $namesReader.Read() -and $namesReader.TokenType -ne 'EndArray') {
                                $nameToken = [Newtonsoft.Json.Linq.JObject]::Load($namesReader)
                                $id = [string]$nameToken['id']
                                $character = $neededNames | Where-Object { $nameIds[$_] -eq $id } | Select-Object -First 1
                                if (-not $character) { continue }
                                $name = ConvertFrom-Json -AsHashtable -InputObject $nameToken.ToString()
                                if (-not @($name.kanji | Where-Object { $_.text -eq $character }).Count) { throw "Name spelling mismatch: $id" }
                                $reading = $name.kana | Where-Object { Test-Applies $_.appliesToKanji $character } | Select-Object -First 1
                                $translation = $name.translation | Where-Object { $_.type -ccontains 'given' } | Select-Object -First 1
                                $english = $translation.translation | Where-Object { $_.lang -eq 'eng' } | Select-Object -First 1
                                if (-not $reading -or -not $english) { throw "Name reading or translation missing: $id" }
                                $candidates[$character].Add([pscustomobject]@{
                                    word = $character; reading = $reading.text
                                    meaning = "$($english.text) [given name; name example, not general vocabulary]"
                                    id = "jmnedict:$id"; score = 0
                                })
                                $null = $remaining.Remove($character)
                            }
                            if ($remaining.Count) { throw "Unresolved name examples: $($remaining -join ' ')" }
                        }
                        finally { $namesReader.Close(); $namesStream.Dispose(); $namesZip.Dispose() }
                    }
                }
            }
            $result = [ordered]@{}
            $missing = @()
            foreach ($entry in $catalog) {
                $rows = @($candidates[$entry.character] | Sort-Object score, word, reading, id |
                    Select-Object -First 2)
                if (-not $rows.Count) { $missing += $entry.character; continue }
                $result[$entry.character] = @($rows | ForEach-Object {
                    ,@($_.word, $_.reading, $_.meaning, $_.id)
                })
            }
            if ($missing.Count) { throw "No eligible vocabulary for: $($missing -join ' ')" }
            $json = ConvertTo-Json -InputObject $result -Depth 5 -Compress
            $header = "// Generated by tools\Import-Vocabulary.ps1; JMdict/JMnedict release $revision.`n// Dictionary extract: EDRDG CC BY-SA 4.0. See kanji-license.html.`n"
            [IO.File]::WriteAllText((Join-Path $PSScriptRoot '..\kanji-vocabulary.js'), $header + "const kanjiVocabulary = $json;`n", [Text.UTF8Encoding]::new($false))
            Write-Output "Processed $processed dictionary entries; vocabulary available for $($result.Count) kanji."
        }
        finally {
            if ($reader) { $reader.Close() }
            if ($stream) { $stream.Dispose() }
        }
    }
    finally { $zip.Dispose() }
}
finally {
    if ($downloaded -and (Test-Path -LiteralPath $ArchivePath)) { Remove-Item -LiteralPath $ArchivePath }
    if ($downloadedNames -and (Test-Path -LiteralPath $NamesArchivePath)) { Remove-Item -LiteralPath $NamesArchivePath }
}