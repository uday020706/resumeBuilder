// app/api/admin/generateSignedUrl/route.js (server)
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function POST(request) {
  const { filePath, expires } = await request.json();
  const { data, error } = await supabaseAdmin.storage
    .from("resumes")
    .createSignedUrl(filePath, expires || 3600);

  if (error) {
    return new Response(JSON.stringify({ error }), { status: 500 });
  }

  return new Response(JSON.stringify(data));
}
