// Supabase Edge Function: Server-Side Answer Verification & Scoring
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
    const { attemptId, answers = {}, guestTokenHash = null, timeTakenSec = 0 } = await req.json();

    const { data: attempt, error: attErr } = await adminClient
      .from("attempts")
      .select("*, question_sets(positive_marks, negative_marks)")
      .eq("id", attemptId)
      .single();

    if (attErr || !attempt) {
      return new Response(JSON.stringify({ error: "Attempt not found" }), { status: 404, headers: corsHeaders });
    }

    if (attempt.user_id && attempt.user_id !== userId) {
      return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403, headers: corsHeaders });
    }
    if (!attempt.user_id && attempt.guest_token_hash !== guestTokenHash) {
      return new Response(JSON.stringify({ error: "Invalid guest session" }), { status: 403, headers: corsHeaders });
    }
    if (attempt.status === "submitted") {
      return new Response(JSON.stringify({ error: "Attempt already submitted" }), { status: 409, headers: corsHeaders });
    }

    const order: Array<{ question_id: string; option_order: number[] }> = attempt.question_order ?? [];
    const assignedIds = order.map((o) => o.question_id);

    for (const qId of Object.keys(answers)) {
      if (!assignedIds.includes(qId)) {
        return new Response(JSON.stringify({ error: `Question ${qId} not assigned to attempt` }), { status: 400, headers: corsHeaders });
      }
      const sel = answers[qId];
      if (sel !== null && (!Number.isInteger(sel) || sel < 0 || sel > 3)) {
        return new Response(JSON.stringify({ error: `Invalid option index for ${qId}` }), { status: 400, headers: corsHeaders });
      }
    }

    const { data: keyRows } = await adminClient
      .from("question_answers")
      .select("question_id, correct_index")
      .in("question_id", assignedIds);

    const { data: expRows } = await adminClient
      .from("question_explanations")
      .select("question_id, explanation_en, explanation_hi")
      .in("question_id", assignedIds);

    const keyMap = new Map((keyRows ?? []).map((r) => [r.question_id, r.correct_index]));
    const expMap = new Map((expRows ?? []).map((r) => [r.question_id, r]));

    const pos = Number(attempt.question_sets?.positive_marks ?? 1);
    const neg = Number(attempt.question_sets?.negative_marks ?? 1 / 3);

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const rowsToUpsert = [];
    const breakdown = [];

    for (const entry of order) {
      const qId = entry.question_id;
      const displaySelection = answers[qId] ?? null;
      const origSelection = displaySelection === null ? null : entry.option_order[displaySelection];
      const correctOrigIdx = keyMap.get(qId);
      const isCorrect = origSelection !== null && origSelection === correctOrigIdx;

      if (origSelection === null) skipped++;
      else if (isCorrect) correct++;
      else wrong++;

      rowsToUpsert.push({
        attempt_id: attemptId,
        question_id: qId,
        selected_option_index: origSelection,
        is_visited: true,
        is_correct: origSelection === null ? null : isCorrect,
        answered_at: new Date().toISOString()
      });

      const correctDisplayIdx = entry.option_order.indexOf(correctOrigIdx);
      breakdown.push({
        question_id: qId,
        selected_display_index: displaySelection,
        correct_display_index: correctDisplayIdx,
        is_correct: origSelection === null ? null : isCorrect,
        explanation: expMap.get(qId) ?? null
      });
    }

    await adminClient.from("student_answers").upsert(rowsToUpsert, { onConflict: "attempt_id,question_id" });

    const score = Number((correct * pos - wrong * neg).toFixed(2));
    const maxScore = Number((assignedIds.length * pos).toFixed(2));
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Number(((correct / attempted) * 100).toFixed(2)) : 0;
    const clampedTime = Math.max(0, Math.min(attempt.duration_seconds || 36000, Math.round(Number(timeTakenSec) || 0)));

    await adminClient
      .from("attempts")
      .update({
        status: "submitted",
        submitted_at: new Date().toISOString(),
        time_taken_sec: clampedTime,
        correct_count: correct,
        wrong_count: wrong,
        skipped_count: skipped,
        score,
        max_score: maxScore,
        accuracy_pct: accuracy
      })
      .eq("id", attemptId);

    return new Response(
      JSON.stringify({ attemptId, correct, wrong, skipped, score, maxScore, accuracy, breakdown }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (_err) {
    return new Response(JSON.stringify({ error: "Internal server error." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
});
