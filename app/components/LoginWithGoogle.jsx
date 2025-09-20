"use client"; // ensures this runs on client-side
import { supabase } from "../lib/supabaseClient";

export default function LoginWithGoogle() {
  const handleGoogleLogin = async () => {
    // this triggers Google OAuth
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin, // after login, user returns to your site
      },
    });
    if (error) {
      console.error("Google login error:", error.message);
    }
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md"
    >
      Sign in with Google
    </button>
  );
}
