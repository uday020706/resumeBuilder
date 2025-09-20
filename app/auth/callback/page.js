"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Error fetching session:", error);
      } else if (data?.session) {
        console.log("Session restored:", data.session);
        // Redirect to dashboard or home
        router.push("/dashboard");
      } else {
        console.log("No active session");
        router.push("/login");
      }
    };

    handleSession();
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-lg">Completing login...</p>
    </div>
  );
}
