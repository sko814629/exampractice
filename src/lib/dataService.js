import { isSupabaseConfigured, supabase } from "./supabase";

const REQUEST_TIMEOUT_MS = 6000;

async function fetchJsonWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const contentType = res.headers.get("content-type") || "";
    const payload = contentType.includes("application/json") ? await res.json().catch(() => null) : null;
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: payload?.error || `Request failed with status ${res.status}`
      };
    }
    return { ok: true, status: res.status, data: payload };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      error: err?.name === "AbortError" ? "Request timed out." : err?.message || "Network unavailable."
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Checks whether the Worker API + D1 or Supabase backend is reachable.
 * Never throws unhandled rejections; always returns structured status.
 */
export async function syncRemoteQuestionBank() {
  if (isSupabaseConfigured && supabase) {
    try {
      const [{ data: exData, error: exErr }, { data: subData, error: subErr }, { data: topData, error: topErr }, { data: qData, error: qErr }] =
        await Promise.all([
          supabase.from("exams").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
          supabase.from("subjects").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
          supabase.from("topics").select("*").eq("is_active", true),
          supabase
            .from("questions")
            .select(
              "id, difficulty, question_en, question_hi, explanation_en, explanation_hi, image_url, source_type, source_verified, pyq_year, pyq_shift, is_published, exams(slug), subjects(slug, name_en), topics(slug), options(option_index, option_en, option_hi), question_answers(correct_option_index, explanation_en, explanation_hi)"
            )
            .eq("is_published", true)
            .limit(500)
        ]);

      if (exErr || subErr || topErr || qErr) {
        const msg = exErr?.message || subErr?.message || topErr?.message || qErr?.message || "Supabase sync failed.";
        return { ok: false, source: "supabase", error: msg };
      }

      const exams = (exData || []).map((e) => ({
        slug: e.slug,
        nameEn: e.name_en,
        nameHi: e.name_hi || "",
        category: e.category || "Railway",
        durationMinutes: e.default_duration_min || 90,
        totalQuestions: e.total_questions || 100,
        positiveMarks: Number(e.positive_marks ?? 1),
        negativeMarks: Number(e.negative_marks ?? 1 / 3),
        description: e.description || ""
      }));

      const subjects = (subData || []).map((s) => ({
        slug: s.slug,
        nameEn: s.name_en,
        nameHi: s.name_hi || "",
        color: "#1D4ED8"
      }));

      const topics = (topData || []).map((t) => ({
        slug: t.slug,
        subjectSlug: subjects.find((s) => s.id === t.subject_id)?.slug || "general-awareness",
        nameEn: t.name_en,
        nameHi: t.name_hi || ""
      }));

      const questions = (qData || [])
        .map((q) => {
          const sortedOpts = [...(q.options || [])].sort((a, b) => a.option_index - b.option_index);
          const ansRow = Array.isArray(q.question_answers) ? q.question_answers[0] : q.question_answers;
          if (sortedOpts.length !== 4 || !ansRow) return null;
          return {
            id: q.id,
            examSlug: q.exams?.slug || "rrb-ntpc-cbt-1",
            subjectSlug: q.subjects?.slug || "general-awareness",
            legacySubject: q.subjects?.name_en || "General Awareness",
            topicSlug: q.topics?.slug || "general",
            difficulty: q.difficulty || "medium",
            question: q.question_hi || q.question_en || "",
            questionEn: q.question_en || "",
            questionHi: q.question_hi || "",
            options: sortedOpts.map((o) => o.option_en || o.option_hi || ""),
            optionsEn: sortedOpts.map((o) => o.option_en || o.option_hi || ""),
            optionsHi: sortedOpts.map((o) => o.option_hi || o.option_en || ""),
            answer: ansRow.correct_option_index,
            explanation: ansRow.explanation_hi || ansRow.explanation_en || q.explanation_hi || q.explanation_en || "",
            explanationEn: ansRow.explanation_en || q.explanation_en || "",
            explanationHi: ansRow.explanation_hi || q.explanation_hi || "",
            imageUrl: q.image_url || "",
            sourceType: q.source_type || "practice",
            sourceVerified: Boolean(q.source_verified),
            pyqYear: q.pyq_year || null,
            pyqShift: q.pyq_shift || "",
            isPublished: q.is_published !== false
          };
        })
        .filter(Boolean);

      return { ok: true, source: "supabase", exams, subjects, topics, questions };
    } catch (err) {
      return { ok: false, source: "supabase", error: err?.message || "Failed to connect to Supabase." };
    }
  }

  // Only poll Cloudflare Worker D1 endpoints when explicitly enabled via VITE_ENABLE_WORKER_API=true
  // to avoid spurious 503 network console noise on static/local deployments.
  if (import.meta.env.VITE_ENABLE_WORKER_API !== "true") {
    return { ok: true, source: "local-bundle" };
  }

  const health = await fetchJsonWithTimeout("/api/health");
  if (!health.ok) {
    return { ok: false, source: "local-bundle", error: health.error };
  }

  const examsRes = await fetchJsonWithTimeout("/api/exams");
  if (!examsRes.ok) {
    return { ok: false, source: "worker-api", error: examsRes.error };
  }
  return { ok: true, source: "worker-api", workerExams: examsRes.data?.exams || [] };
}
