// Supabase Edge Function: Server-Side Attempt Creation (hides answer keys)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-guest-token"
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
    const { data: userData } = await authClient.auth.getUser();
    const userId = userData?.user?.id ?? null;

    const adminClient = createClient(supabaseUrl, serviceKey);
    const body = await req.json();
    const { setId, mode = "mock", questionIds = [], durationMinutes = 30, guestTokenHash = null, shuffleOptions = false } = body;

    let selectedIds: string[] = questionIds;
    let resolvedDuration = durationMinutes;

    if (setId) {
      const { data: setRow, error: setErr } = await adminClient
        .from("question_sets")
        .select("id, duration_minutes")
        .eq("id", setId)
        .single();
      if (setErr || !setRow) {
        return new Response(JSON.stringify({ error: "Question set not found" }), { status: 404, headers: corsHeaders });
      }
      resolvedDuration = setRow.duration_minutes;
      const { data: items } = await adminClient
        .from("question_set_items")
        .select("question_id")
        .eq("question_set_id", setId)
        .order("display_order", { ascending: true });
      selectedIds = (items ?? []).map((i) => i.question_id);
    }

    if (!selectedIds.length) {
      return new Response(JSON.stringify({ error: "No questions available for attempt" }), { status: 400, headers: corsHeaders });
    }

    const { data: questions } = await adminClient
      .from("questions")
      .select("id, difficulty, question_en, question_hi, image_url, subjects(slug, name_en), topics(slug, name_en), options(option_index, option_en, option_hi)")
      .in("id", selectedIds)
      .eq("is_published", true);

    const questionOrder = selectedIds.map((qId) => {
      const perm = [0, 1, 2, 3];
      if (shuffleOptions) {
        for (let i = perm.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [perm[i], perm[j]] = [perm[j], perm[i]];
        }
      }
      return { question_id: qId, option_order: perm };
    });

    const now = new Date();
    const expiresAt = new Date(now.getTime() + resolvedDuration * 60 * 1000);

    const { data: attempt, error: attErr } = await adminClient
      .from("attempts")
      .insert({
        user_id: userId,
        guest_token_hash: userId ? null : guestTokenHash,
        question_set_id: setId ?? null,
        mode,
        question_order: questionOrder,
        started_at: now.toISOString(),
        expires_at: expiresAt.toISOString(),
        duration_seconds: resolvedDuration * 60,
        status: "in_progress"
      })
      .select("id, started_at, expires_at, duration_seconds")
      .single();

    if (attErr) throw attErr;

    const qMap = new Map((questions ?? []).map((q) => [q.id, q]));
    const publicQuestions = questionOrder.map((entry) => {
      const q = qMap.get(entry.question_id);
      if (!q) return null;
      const orderedOptions = entry.option_order.map((origIdx) =>
        (q.options ?? []).find((o: { option_index: number }) => o.option_index === origIdx)
      );
      return {
        id: q.id,
        difficulty: q.difficulty,
        question_en: q.question_en,
        question_hi: q.question_hi,
        image_url: q.image_url,
        subject: q.subjects,
        topic: q.topics,
        options: orderedOptions.map((o, displayIdx) => ({
          display_index: displayIdx,
          option_en: o?.option_en ?? "",
          option_hi: o?.option_hi ?? ""
        }))
      };
    }).filter(Boolean);

    return new Response(
      JSON.stringify({ attempt, questions: publicQuestions }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (_err) {
    return new Response(JSON.stringify({ error: "Internal server error." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
});
