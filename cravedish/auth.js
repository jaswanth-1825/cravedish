
(() => {
  const url = window.CRAVEDISH_SUPABASE_URL;
  const key = window.CRAVEDISH_SUPABASE_ANON_KEY;
  const configured = !!(url && key && !key.includes("PASTE_YOUR"));
  window.craveAuth = { client: null, user: null, configured, ready: Promise.resolve(null) };

  if (!configured) {
    window.craveAuth.ready = Promise.resolve(null);
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll("[data-auth-required]").forEach(el => {
        el.addEventListener("click", e => {
          e.preventDefault();
          alert("Connect your Supabase publishable/anon key in supabase-config.js first.");
        });
      });
    });
    return;
  }

  const client = window.supabase.createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  window.craveAuth.client = client;

  window.craveAuth.ready = (async () => {
    const { data: { session }, error } = await client.auth.getSession();
    if (error) console.error("Supabase session error:", error.message);
    window.craveAuth.user = session?.user || null;
    if (session?.user) {
      try {
        const { data, error: readError } = await client
          .from("cravedish_user_data")
          .select("state")
          .eq("user_id", session.user.id)
          .maybeSingle();
        if (!readError && data?.state) {
          localStorage.setItem("cravedish_stitch_v2", JSON.stringify(data.state));
        } else if (readError) {
          console.warn("Could not load cloud data:", readError.message);
        }
      } catch (err) { console.warn(err); }
    }
    return window.craveAuth.user;
  })();

  client.auth.onAuthStateChange((_event, session) => {
    window.craveAuth.user = session?.user || null;
    const page = document.body?.dataset.page;
    if (!session && page === "profile") location.replace("sign-in.html?next=profile.html");
  });

  window.craveAuth.saveState = async (state) => {
    const user = window.craveAuth.user;
    if (!user) return;
    const { error } = await client.from("cravedish_user_data").upsert({
      user_id: user.id, state, updated_at: new Date().toISOString()
    }, { onConflict: "user_id" });
    if (error) console.error("Cloud save failed:", error.message);
  };

  window.craveAuth.signOut = async () => {
    const { error } = await client.auth.signOut();
    if (error) throw error;
    location.href = "index.html";
  };

  document.addEventListener("DOMContentLoaded", async () => {
    await window.craveAuth.ready;
    const user = window.craveAuth.user;
    if (document.body?.dataset.page === "profile" && !user) {
      location.replace("sign-in.html?next=profile.html");
      return;
    }
    document.querySelectorAll("[data-auth-name]").forEach(el => {
      el.textContent = user?.user_metadata?.full_name || user?.email || "Guest";
    });
    document.querySelectorAll("[data-auth-actions]").forEach(el => {
      el.innerHTML = user
        ? '<a href="profile.html">My Account</a><a href="sign-out.html">Sign Out</a>'
        : '<a href="sign-in.html">Sign In</a><a href="sign-up.html">Sign Up</a>';
    });
  });
})();
