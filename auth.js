// Shared sign-in UI for every page. Accounts use Supabase Auth; until config.js is filled in,
// the dialog shows the options as "coming soon" and progress stays on this device.
const siteAuth = (() => {
    const SDK_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm";
    const config = window.nihongoKaidanConfig || {};
    const configured = Boolean(config.supabaseUrl && config.supabasePublishableKey);
    const PROVIDERS = {
      google: { label: "Google", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>' },
      azure: { label: "Microsoft", options: { scopes: "email" }, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M1 1h10.5v10.5H1z"/><path fill="#7FBA00" d="M12.5 1H23v10.5H12.5z"/><path fill="#00A4EF" d="M1 12.5h10.5V23H1z"/><path fill="#FFB900" d="M12.5 12.5H23V23H12.5z"/></svg>' },
      facebook: { label: "Facebook", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M15.1 12.8l.4-2.8h-2.7V8.2c0-.8.4-1.5 1.6-1.5h1.2V4.3s-1.1-.2-2.2-.2c-2.2 0-3.7 1.4-3.7 3.9V10H7.3v2.8h2.4V24h3.1V12.8z"/></svg>' },
      x: { label: "X", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9.1L1 2h7l4.8 6.4L18.2 2zm-1.2 18h1.9L7.1 3.9H5.1z"/></svg>' }
    };
    const enabled = Array.isArray(config.authProviders) ? config.authProviders : ["google", "azure", "facebook", "x", "email"];
    const redirectTo = () => new URL(location.pathname, location.origin).href;
    let clientPromise;
    let user = null;
    let mode = "signin";
    let dialog;
    let trigger;
  
    function getClient() {
      if (!configured) return Promise.reject(new Error("Accounts are not connected yet."));
      clientPromise ??= (async () => {
        if (location.protocol === "file:") throw new Error("Accounts require HTTPS hosting or a localhost web server, not a file URL.");
        if (typeof checkAccountSetup === "function") checkAccountSetup();
        else if (String(config.supabasePublishableKey).startsWith("sb_secret_")) throw new Error("A secret key must never be put in browser configuration.");
        const { createClient } = await import(SDK_URL);
        return createClient(config.supabaseUrl, config.supabasePublishableKey);
      })();
      return clientPromise;
    }
  
    const displayName = (account) => account?.email || account?.user_metadata?.full_name ||
      account?.user_metadata?.user_name || account?.user_metadata?.name || "your account";
  
    function message(text, error = false) {
      const element = dialog.querySelector("#auth-message");
      element.textContent = text;
      element.dataset.error = String(error);
      element.setAttribute("role", error ? "alert" : "status");
    }
  
    function setBusy(busy) {
      dialog.querySelectorAll("button, input").forEach((element) => {
        if (!element.matches("[data-auth-close]")) element.disabled = busy || (!configured && !element.matches("[data-auth-mode]"));
      });
    }
  
    function render() {
      const signedIn = Boolean(user);
      dialog.querySelector("[data-auth-view='signed-in']").hidden = !signedIn;
      dialog.querySelector("[data-auth-view='signed-out']").hidden = signedIn || mode === "recovery";
      dialog.querySelector("[data-auth-view='recovery']").hidden = mode !== "recovery";
      dialog.querySelector("#auth-title").textContent = mode === "recovery" ? "Choose a new password"
        : signedIn ? "Your account" : mode === "signup" ? "Create your account" : "Sign in";
      dialog.querySelector("#auth-signed-in-as").textContent = signedIn ? `Signed in as ${displayName(user)}` : "";
      const form = dialog.querySelector("#auth-email-form");
      if (form) {
        form.dataset.mode = mode;
        form.querySelector("#auth-confirm-row").hidden = mode !== "signup";
        form.querySelector("#auth-password-row").hidden = mode === "reset";
        form.querySelector("#auth-password").autocomplete = mode === "signup" ? "new-password" : "current-password";
        form.querySelector("#auth-submit").textContent = { signin: "Sign in", signup: "Create account", reset: "Send reset link" }[mode] || "Sign in";
        form.querySelector("#auth-forgot").hidden = mode !== "signin";
        form.querySelector("#auth-back").hidden = mode !== "reset";
      }
      dialog.querySelectorAll("[data-auth-mode]").forEach((tab) => {
        const active = tab.dataset.authMode === mode || (mode === "reset" && tab.dataset.authMode === "signin");
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      if (trigger) {
        trigger.querySelector(".auth-trigger-label").textContent = signedIn ? "Account" : "Sign in";
        trigger.querySelector(".auth-avatar").textContent = signedIn ? displayName(user).charAt(0).toUpperCase() : "";
        trigger.classList.toggle("signed-in", signedIn);
      }
    }
  
    function setMode(next) {
      mode = next;
      message("");
      render();
    }
  
    const comingSoon = "Accounts are coming soon. Until then, your progress is saved on this device — use Back up & restore on a level page to keep a copy.";
  
    async function oauth(provider) {
      setBusy(true);
      message(`Opening ${PROVIDERS[provider].label}…`);
      try {
        const client = await getClient();
        const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: redirectTo(), ...(PROVIDERS[provider].options || {}) } });
        if (error) throw error;
      } catch (error) {
        setBusy(false);
        message(`Could not sign in with ${PROVIDERS[provider].label}. ${error.message || error}`, true);
      }
    }
  
    async function submitEmail(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const email = form.querySelector("#auth-email").value.trim();
      const password = form.querySelector("#auth-password").value;
      if (mode === "signup" && password !== form.querySelector("#auth-confirm").value) {
        message("The two passwords don't match.", true);
        return;
      }
      if (mode !== "reset" && password.length < 8) {
        message("Use a password of at least 8 characters.", true);
        return;
      }
      setBusy(true);
      try {
        const client = await getClient();
        if (mode === "signin") {
          const { error } = await client.auth.signInWithPassword({ email, password });
          if (error) throw error;
          message("Signed in.");
        } else if (mode === "signup") {
          const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo() } });
          if (error) throw error;
          message(data.session ? "Account created — you're signed in." : "Almost done! Check your email and click the confirmation link, then sign in.");
        } else {
          const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: redirectTo() });
          if (error) throw error;
          message("If that email has an account, a password reset link is on its way.");
        }
        form.querySelector("#auth-password").value = "";
        form.querySelector("#auth-confirm").value = "";
      } catch (error) {
        message(error.message || String(error), true);
      } finally {
        setBusy(false);
      }
    }
  
    async function submitRecovery(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const password = form.querySelector("#auth-new-password").value;
      if (password.length < 8) { message("Use a password of at least 8 characters.", true); return; }
      setBusy(true);
      try {
        const client = await getClient();
        const { error } = await client.auth.updateUser({ password });
        if (error) throw error;
        form.reset();
        mode = "signin";
        render();
        message("Password updated. You're signed in.");
      } catch (error) {
        message(error.message || String(error), true);
      } finally {
        setBusy(false);
      }
    }
  
    async function signOut() {
      setBusy(true);
      try {
        if (typeof accountProgress !== "undefined" && accountProgress.signedIn) await accountProgress.signOut();
        else {
          const client = await getClient();
          const cacheKey = `nihongo-kaidan-account-${user.id}`;
          let pending;
          try { pending = Object.keys(JSON.parse(localStorage.getItem(cacheKey) || "{}").dirty || {}).length > 0; }
          catch { pending = true; }
          if (pending) throw new Error("Some progress hasn't synced yet. Open any JLPT level page to finish syncing, then sign out.");
          const { error } = await client.auth.signOut({ scope: "local" });
          if (error) throw error;
          localStorage.removeItem(cacheKey);
        }
        user = null;
        render();
        message("Signed out. Your progress on this device is still here.");
      } catch (error) {
        message(`Could not sign out. ${error.message || error}`, true);
      } finally {
        setBusy(false);
      }
    }
  
    function buildDialog() {
      dialog = document.createElement("dialog");
      dialog.className = "auth-dialog";
      dialog.setAttribute("aria-labelledby", "auth-title");
      const providerButtons = enabled.filter((id) => PROVIDERS[id]).map((id) =>
        `<button type="button" class="auth-provider" data-provider="${id}">${PROVIDERS[id].icon}<span>Continue with ${PROVIDERS[id].label}</span></button>`).join("");
      const emailEnabled = enabled.includes("email");
      dialog.innerHTML = `
        <div class="auth-card">
          <button type="button" class="auth-close" data-auth-close aria-label="Close">×</button>
          <img class="auth-logo" src="logo.svg" alt="" width="44" height="44" />
          <h2 id="auth-title">Sign in</h2>
          <p class="auth-subtitle">Save your progress and continue on any device.</p>
          ${configured ? "" : `<p class="auth-notice" role="note">🌱 ${comingSoon}</p>`}
          <div data-auth-view="signed-out">
            ${providerButtons ? `<div class="auth-providers">${providerButtons}</div>` : ""}
            ${providerButtons && emailEnabled ? '<div class="auth-divider"><span>or use email</span></div>' : ""}
            ${emailEnabled ? `
            <div class="auth-tabs" role="tablist">
              <button type="button" role="tab" data-auth-mode="signin">Sign in</button>
              <button type="button" role="tab" data-auth-mode="signup">Create account</button>
            </div>
            <form id="auth-email-form" class="auth-form" novalidate>
              <label>Email<input id="auth-email" type="email" autocomplete="email" required /></label>
              <label id="auth-password-row">Password<input id="auth-password" type="password" minlength="8" required /></label>
              <label id="auth-confirm-row" hidden>Confirm password<input id="auth-confirm" type="password" autocomplete="new-password" minlength="8" /></label>
              <button type="submit" class="study-button" id="auth-submit">Sign in</button>
              <button type="button" class="auth-link" id="auth-forgot">Forgot password?</button>
              <button type="button" class="auth-link" id="auth-back" hidden>← Back to sign in</button>
            </form>` : ""}
          </div>
          <form data-auth-view="recovery" class="auth-form" id="auth-recovery-form" hidden>
            <label>New password<input id="auth-new-password" type="password" autocomplete="new-password" minlength="8" required /></label>
            <button type="submit" class="study-button">Save new password</button>
          </form>
          <div data-auth-view="signed-in" hidden>
            <p id="auth-signed-in-as" class="auth-signed-in"></p>
            <button type="button" class="study-button secondary" id="auth-signout">Sign out</button>
          </div>
          <p id="auth-message" class="auth-message" role="status" aria-live="polite"></p>
          <p class="auth-fineprint">Studying as a guest is always free — no account needed.</p>
        </div>`;
      document.body.append(dialog);
      dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
      dialog.querySelector("[data-auth-close]").addEventListener("click", () => dialog.close());
      dialog.querySelectorAll("[data-provider]").forEach((button) => button.addEventListener("click", () => oauth(button.dataset.provider)));
      dialog.querySelectorAll("[data-auth-mode]").forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.authMode)));
      dialog.querySelector("#auth-forgot")?.addEventListener("click", () => setMode("reset"));
      dialog.querySelector("#auth-back")?.addEventListener("click", () => setMode("signin"));
      dialog.querySelector("#auth-email-form")?.addEventListener("submit", submitEmail);
      dialog.querySelector("#auth-recovery-form").addEventListener("submit", submitRecovery);
      dialog.querySelector("#auth-signout").addEventListener("click", signOut);
    }
  
    function buildTrigger() {
      const topbar = document.querySelector(".topbar");
      if (!topbar) return;
      let actions = topbar.querySelector(".topbar-actions");
      if (!actions) {
        actions = document.createElement("div");
        actions.className = "topbar-actions";
        const link = topbar.querySelector(".top-link");
        if (link) actions.append(link);
        topbar.append(actions);
      }
      trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "auth-trigger";
      trigger.innerHTML = '<span class="auth-avatar" aria-hidden="true"></span><span class="auth-trigger-label">Sign in</span>';
      trigger.addEventListener("click", open);
      actions.append(trigger);
    }
  
    function open(nextMode) {
      if (typeof nextMode === "string") mode = nextMode;
      else if (mode === "reset") mode = "signin";
      render();
      if (!configured) setBusy(false);
      if (!dialog.open) dialog.showModal();
    }
  
    async function watchSession() {
      if (!configured) return;
      try {
        const client = await getClient();
        client.auth.onAuthStateChange((event, session) => {
          user = session?.user || null;
          if (event === "PASSWORD_RECOVERY") { mode = "recovery"; open(); message("Enter a new password for your account."); }
          else if (event === "SIGNED_IN" && dialog.open && mode !== "recovery") dialog.close();
          render();
        });
        const { data } = await client.auth.getSession();
        user = data.session?.user || null;
        render();
      } catch (error) {
        console.error("Account setup failed.", error);
      }
    }
  
    function init() {
      buildDialog();
      buildTrigger();
      setMode("signin");
      if (!configured) setBusy(false);
      watchSession();
    }
  
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
    // Returning with Back from a provider page can restore this page with buttons still disabled.
    window.addEventListener("pageshow", (event) => { if (event.persisted && dialog) { setBusy(false); message(""); } });
  
    return { configured, getClient, open, get user() { return user; } };
  })();