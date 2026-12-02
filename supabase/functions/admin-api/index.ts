// Supabase Edge Function: Server-Verified Admin CRUD & CSV Bulk Import
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } }
    });
    const { data: userData, error: userErr } = await authClient.auth.getUser();
    if (userErr || !userData?.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: corsHeaders });
    }

    const adminClient = createClient(supabaseUrl, serviceKey);
    const { data: roleRow } = await adminClient
      .from("admin_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .maybeSingle();

    if (!roleRow || !["admin", "editor"].includes(roleRow.role)) {
      return new Response(JSON.stringify({ error: "Forbidden: Admin privileges required" }), {
        status: 403,
        headers: corsHeaders
      });
    }

    const { action, payload } = await req.json();

    if (action === "get_stats") {
      const [{ count: qCount }, { count: attemptCount }, { count: userCount }] = await Promise.all([
        adminClient.from("questions").select("*", { count: "exact", head: true }),
        adminClient.from("attempts").select("*", { count: "exact", head: true }),
        adminClient.from("profiles").select("*", { count: "exact", head: true })
      ]);
      return new Response(JSON.stringify({ questions: qCount ?? 0, attempts: attemptCount ?? 0, students: userCount ?? 0 }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (action === "upsert_question") {
      const q = payload;
      if (!q?.question_en && !q?.question_hi) {
        return new Response(JSON.stringify({ error: "Question text required" }), { status: 400, headers: corsHeaders });
      }
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        return new Response(JSON.stringify({ error: "Exactly 4 options required" }), { status: 400, headers: corsHeaders });
      }
      if (!Number.isInteger(q.correct_index) || q.correct_index < 0 || q.correct_index > 3) {
        return new Response(JSON.stringify({ error: "correct_index must be 0..3" }), { status: 400, headers: corsHeaders });
      }

      const { data: savedQ, error: qErr } = await adminClient
        .from("questions")
        .upsert({
          id: q.id || undefined,
          legacy_id: q.legacy_id || null,
          exam_id: q.exam_id || null,
          subject_id: q.subject_id,
          topic_id: q.topic_id || null,
          difficulty: q.difficulty || "medium",
          question_en: q.question_en || "",
          question_hi: q.question_hi || "",
          image_url: q.image_url || null,
          source_type: q.source_type || "practice",
          source_verified: Boolean(q.source_verified),
          pyq_year: q.pyq_year || null,
          pyq_shift: q.pyq_shift || null,
          is_published: q.is_published !== false,
          created_by: userData.user.id
        })
        .select("id")
        .single();

      if (qErr) throw qErr;

      await adminClient.from("options").delete().eq("question_id", savedQ.id);
      await adminClient.from("options").insert(
        q.options.map((opt: { en?: string; hi?: string }, idx: number) => ({
          question_id: savedQ.id,
          option_index: idx,
          option_en: opt.en || "",
          option_hi: opt.hi || ""
        }))
      );
      await adminClient.from("question_answers").upsert(
        { question_id: savedQ.id, correct_index: q.correct_index },
        { onConflict: "question_id" }
      );
      await adminClient.from("question_explanations").upsert(
        { question_id: savedQ.id, explanation_en: q.explanation_en || "", explanation_hi: q.explanation_hi || "" },
        { onConflict: "question_id" }
      );

      return new Response(JSON.stringify({ ok: true, id: savedQ.id }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify({ error: "Unsupported admin action" }), { status: 400, headers: corsHeaders });
  } catch (_err) {
    return new Response(JSON.stringify({ error: "Internal server error." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
});
