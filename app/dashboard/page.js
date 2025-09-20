"use client" 

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";
import AuthGuard from "../components/AuthGuard";


const Dashboard = () => {
const [user, setUser] = useState(null);
  const [resumes, setResumes] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchUserAndResumes = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/login"); // redirect if not logged in
      } else {
        setUser(data.user);

        // fetch resumes for this user
        const { data: resumesData, error } = await supabase
          .from("resumes")
          .select("*")
          .eq("user_id", data.user.id)
          .order("created_at", { ascending: false });

        if (error) console.error(error);
        else setResumes(resumesData);
      }
    };

    fetchUserAndResumes();
  
  }, [router])
  // listen for auth state changes
useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") router.push("/login");
      if (event === "SIGNED_IN") setUser(session.user);
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

 if (!user)
  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Loading...</p>
    </div>
  );



   return (
    <AuthGuard> 
  <section>
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-2xl font-bold">Your Resumes</h2>
      <Link href="/editor/new">
        <button className="px-4 py-4 bg-blue-600 text-white rounded">
          Create New
        </button>
      </Link>
    </div>

    <div className="bg-white rounded shadow-sm p-6 space-y-4">
      {resumes.length === 0 ? (
        <p className="text-gray-600">
          You haven't created any resumes yet.
        </p>
      ) : (
        resumes.map((resume) => (
          <div key={resume.id} className="p-4 border rounded">
            <h3 className="font-semibold">{resume.title || "Untitled Resume"}</h3>
            <p className="text-sm text-gray-500">
              Created at: {new Date(resume.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  </section>
  </AuthGuard>
);

}

export default Dashboard
