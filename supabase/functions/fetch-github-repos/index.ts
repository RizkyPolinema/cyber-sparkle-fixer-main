import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    // Ambil project yang belum ada image
    const { data: projects, error: fetchError } = await supabase
      .from("projects")
      .select("*")
      .is("custom_image_url", null);

    if (fetchError) throw fetchError;
    if (!projects || projects.length === 0) {
      return new Response(JSON.stringify({ message: "No projects need image update" }), { headers: corsHeaders });
    }

    const githubImageUrl = "const githubImageUrl = "https://github.com/RizkyPolinema/BattleFrontend/raw/468d22b34c187a8d5343d33108c9f113fec42842/preview.png";
      ";
    const results: any[] = [];

    for (const project of projects) {
      const { error: updateError } = await supabase
        .from("projects")
        .update({ custom_image_url: githubImageUrl })
        .eq("id", project.id);

      if (updateError) {
        results.push({ project: project.name, status: "error", error: updateError.message });
      } else {
        results.push({ project: project.name, status: "success" });
      }
    }

    return new Response(JSON.stringify({ message: "Projects updated", results }), { headers: corsHeaders });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: corsHeaders });
  }
});
