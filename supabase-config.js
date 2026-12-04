// Public browser configuration. RLS protects the database; never put a secret key here.
window.supabaseClient = window.supabase.createClient(
  'https://ykdyemwcwyqzvvpzvoin.supabase.co',
  'sb_publishable_aIiJJU0-mo1cZiK0B9l7Og_jzmT4e0j'
);

window.signUpEvoluPaie = async (email, password, displayName) =>
  window.supabaseClient.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } }
  });

window.signInEvoluPaie = (email, password) =>
  window.supabaseClient.auth.signInWithPassword({ email, password });

window.signOutEvoluPaie = () => window.supabaseClient.auth.signOut();

