"use client";
import { useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) router.push("/dashboard"); // logged in → dashboard
      else router.push("/login"); // not logged in → login page
    };
    checkSession();
  }, []);

  return null; // nothing rendered
}
