const accountProgress = (() => {
    let catalog = {};
    let client;
    let user;
    let ready = true;
    let values = {};
    let dirty = {};
    let generation = 0;
    let saving = false;
    let timer;
    let redraw = () => {};
    const status = (message, error = false) => {
      const element = document.querySelector("#account-status");
      element.textContent = message;
      element.setAttribute("role", error ? "alert" : "status");
      element.dataset.error = String(error);
    };
    const report = (message, error) => {
      console.error(message, error);
      status(`${message} ${error.message || error}`, true);
    };
    const cacheKey = () => `nihongo-kaidan-account-${user.id}`;
    function cache() {
      localStorage.setItem(cacheKey(), JSON.stringify({ values, dirty }));
    }
    function refresh() {
      const name = user?.email || user?.user_metadata?.full_name || user?.user_metadata?.user_name || "your account";
      document.querySelector("#account-user").textContent = user ? `Signed in as ${name}` : "Guest study";
      document.querySelector("#account-signout").hidden = !user;
      document.querySelector("#account-import").hidden = !user || !ready;
      document.querySelector("#account-login").hidden = Boolean(user);
      document.querySelectorAll("[data-progress-item]").forEach((item) => {
        item.disabled = !ready || Boolean(item.closest("[data-progress-error]"));
      });
      document.querySelectorAll("[data-card-index]").forEach((item) => {
        const original = item.closest(".kanji-topic").querySelectorAll(".kanji-check")[Number(item.dataset.cardIndex)];
        item.disabled = original.disabled;
        item.checked = original.checked;
      });
      document.querySelector("#progress-save-note").textContent = user
        ? "Account progress · check sync status above"
        : "Updates from your lesson progress · saved on this device";
    }
    async function save() {
      clearTimeout(timer);
      if (!user || !ready || saving || !Object.keys(dirty).length) return;
      const current = generation;
      const userId = user.id;
      const batch = { ...dirty };
      saving = true;
      status("Saving account progress...");
      try {
        const { error } = await client.from("study_progress").upsert(
          Object.entries(batch).map(([item_id, learned]) => ({ user_id: userId, item_id, learned })),
          { onConflict: "user_id,item_id" }
        );
        if (error) throw error;
        if (current !== generation) return;
        Object.entries(batch).forEach(([id, value]) => {
          if (dirty[id] === value) delete dirty[id];
        });
        cache();
        status(Object.keys(dirty).length ? "More changes waiting to sync..." : "Saved to your account.");
      } catch (error) {
        if (current === generation) report("Could not sync. Changes remain on this browser; use Retry sync.", error);
      } finally {
        if (current === generation) {
          saving = false;
          if (Object.keys(dirty).some((id) => !(id in batch) || dirty[id] !== batch[id])) {
            timer = setTimeout(save, 500);
          }
        }
      }
    }
    async function load() {
      const current = generation;
      ready = false;
      refresh();
      status("Loading account progress...");
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey()) || '{"values":{},"dirty":{}}');
        if (!cached || typeof cached.dirty !== "object" || cached.dirty === null ||
            Array.isArray(cached.dirty) || Object.values(cached.dirty).some((value) => typeof value !== "boolean")) {
          throw new Error("Invalid account progress cache. Do not clear it without backing up pending changes.");
        }
        const rows = [];
        for (let start = 0; ; start += 1000) {
          const { data, error } = await client.from("study_progress")
            .select("item_id,learned").eq("user_id", user.id).order("item_id").range(start, start + 999);
          if (error) throw error;
          if (current !== generation) return;
          rows.push(...data);
          if (data.length < 1000) break;
        }
        values = Object.fromEntries(rows.map((row) => [row.item_id, row.learned]));
        dirty = cached.dirty;
        Object.assign(values, dirty);
        ready = true;
        cache();
        redraw();
        refresh();
        status("Account progress loaded.");
        await save();
      } catch (error) {
        if (current === generation) {
          ready = false;
          report("Could not load account progress. Study tracking is paused; use Retry sync.", error);
          refresh();
        }
      }
    }
    async function switchUser(nextUser) {
      if (nextUser?.id === user?.id) return;
      generation += 1;
      clearTimeout(timer);
      saving = false;
      user = nextUser;
      values = {};
      dirty = {};
      if (user) {
        ready = false;
        redraw();
        await load();
      }
      else {
        ready = true;
        redraw();
        refresh();
        status("Guest mode. Progress is saved only on this browser.");
      }
    }
    function getGuestItem(key) {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        const flags = JSON.parse(stored);
        if (!Array.isArray(flags) || flags.some((flag) => typeof flag !== "boolean")) {
          throw new Error(`Invalid guest progress: ${key}`);
        }
        return stored;
      }
      return null;
    }
    async function signOut() {
      if (Object.keys(dirty).length) {
        await save();
        if (Object.keys(dirty).length) throw new Error("Progress is not synced. Retry sync before signing out.");
      }
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) throw error;
      // Everything is synced, so the account copy is not left behind on shared computers.
      try { localStorage.removeItem(cacheKey()); } catch (cleanupError) { console.warn("Could not remove the account copy.", cleanupError); }
      await switchUser(null);
    }
    return {
      get ready() { return ready; },
      get storageScope() { return user ? `user-${user.id}` : "guest"; },
      get signedIn() { return Boolean(user); },
      signOut,
      getGuestItem,
      getItem(key) {
        if (!user) return getGuestItem(key);
        const ids = catalog[key];
        return JSON.stringify(ids ? ids.map((id) => values[id] === true) : []);
      },
      setItem(key, serialized) {
        if (!user) return localStorage.setItem(key, serialized);
        if (!ready) return;
        const ids = catalog[key];
        if (!ids) throw new Error(`Unregistered progress group: ${key}`);
        const flags = JSON.parse(serialized);
        ids.forEach((id, index) => {
          const learned = flags[index] === true;
          if ((values[id] === true) !== learned) {
            values[id] = learned;
            dirty[id] = learned;
          }
        });
        cache();
        if (Object.keys(dirty).length) {
          status("Changes saved on this browser; waiting to sync...");
          clearTimeout(timer);
          timer = setTimeout(save, 600);
        }
      },
      async initialize(entries, onChange) {
        catalog = entries;
        redraw = onChange;
        const config = window.nihongoKaidanConfig;
        refresh();
        // Accounts stay invisible until config.js has Supabase settings; progress is saved in this browser.
        if (!config?.supabaseUrl || !config?.supabasePublishableKey) return;
        document.querySelector("#account-panel").hidden = false;
        document.querySelector("#setup-check").hidden = false;
        ready = false;
        refresh();
        try {
          client = await siteAuth.getClient();
          client.auth.onAuthStateChange((event, session) => {
            if (event === "INITIAL_SESSION") return;
            setTimeout(() => { switchUser(session?.user || null).catch((error) => report("Account transition failed.", error)); }, 0);
          });
          const { data, error } = await client.auth.getSession();
          if (error) throw error;
          if (data.session?.user) await switchUser(data.session.user);
          else { ready = true; refresh(); status("Guest mode. Sign in to save progress across devices."); }
        } catch (error) {
          ready = !user;
          refresh();
          report("Account setup failed. Guest progress is still available. Reload after fixing the setup.", error);
        }
        document.querySelector("#account-login").addEventListener("click", () => siteAuth.open("signin"));
        document.querySelector("#account-signout").addEventListener("click", async () => {
          try { await signOut(); } catch (error) { report("Could not sign out.", error); }
        });
        document.querySelector("#account-retry").addEventListener("click", async () => {
          if (!client) { status("Reload after fixing the account setup.", true); return; }
          if (user) {
            if (ready && Object.keys(dirty).length) await save();
            else await load();
          }
        });
        document.querySelector("#account-import").addEventListener("click", async () => {
          if (!user || !ready) return;
          try {
            const imported = {};
            Object.entries(catalog).forEach(([key, ids]) => {
              const flags = JSON.parse(getGuestItem(key) || "[]");
              ids.forEach((id, index) => {
                if (flags[index] === true && values[id] !== true) imported[id] = true;
              });
            });
            Object.assign(values, imported);
            Object.assign(dirty, imported);
            cache();
            redraw();
            refresh();
            status("Guest progress merged without clearing any learned account items.");
            await save();
          } catch (error) { report("Guest progress could not be imported.", error); }
        });
        window.addEventListener("online", () => { if (user) { if (ready) save(); else load(); } });
        window.addEventListener("beforeunload", (event) => {
          if (user && Object.keys(dirty).length) { event.preventDefault(); event.returnValue = ""; }
        });
        refresh();
      },
      refresh
    };
  })();
  