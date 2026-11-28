// Public browser configuration only. Never put a secret or service_role key here.
window.nihongoKaidanConfig = {
    supabaseUrl: "",
    supabasePublishableKey: "",
    // Sign-in options shown in the Sign in window. Each one must also be enabled in
    // Supabase > Authentication > Providers. Supported: "google", "azure" (Microsoft),
    // "facebook", "x" (X / Twitter) and "email" (email + password).
    authProviders: ["google", "azure", "facebook", "x", "email"]
  };
  