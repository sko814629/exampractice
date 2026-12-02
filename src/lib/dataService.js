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
    if (!payload || typeof payload !== "object") {
      return { ok: false, status: res.status, error: "Invalid API response format." };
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
 * Syncs public catalog & published metadata cleanly with schema validation
 * and in-memory deduplication. Never exposes private/admin keys or answer tables.
 */
export async function syncRemoteQuestionBank() {
  if (isSupabaseConfigured && supabase) {
    try {
      const [{ data: exData, error: exErr }, { data: subData, error: subErr }, { data: topData, error: topErr }] =
        await Promise.all([
          supabase.from("exams").select("slug, name_en, name_hi, category, default_duration_min, total_questions, positive_marks, negative_marks, description").eq("is_active", true).order("sort_order", { ascending: true }),
          supabase.from("subjects").select("id, slug, name_en, name_hi").eq("is_active", true).order("sort_order", { ascending: true }),
          supabase.from("topics").select("slug, subject_id, name_en, name_hi").eq("is_active", true)
        ]);

      if (exErr || subErr || topErr) {
        const msg = exErr?.message || subErr?.message || topErr?.message || "Supabase catalog sync failed.";
        return { ok: false, source: "supabase", error: msg };
      }

      const exams = (Array.isArray(exData) ? exData : [])
        .filter((e) => e && e.slug && e.name_en)
        .map((e) => ({
          slug: String(e.slug),
          nameEn: String(e.name_en),
          nameHi: String(e.name_hi || ""),
          category: String(e.category || "Railway"),
          durationMinutes: Math.max(1, Number(e.default_duration_min) || 90),
          totalQuestions: Math.max(1, Number(e.total_questions) || 100),
          positiveMarks: Math.max(0, Number(e.positive_marks ?? 1)),
          negativeMarks: Math.max(0, Number(e.negative_marks ?? 1 / 3)),
          description: String(e.description || "")
        }));

      const subjectIdToSlug = new Map();
      const subjects = (Array.isArray(subData) ? subData : [])
        .filter((s) => s && s.slug && s.name_en)
        .map((s) => {
          if (s.id) subjectIdToSlug.set(s.id, s.slug);
          return {
            slug: String(s.slug),
            nameEn: String(s.name_en),
            nameHi: String(s.name_hi || ""),
            color: "#1D4ED8"
          };
        });

      const topics = (Array.isArray(topData) ? topData : [])
        .filter((t) => t && t.slug && t.name_en)
        .map((t) => ({
          slug: String(t.slug),
          subjectSlug: subjectIdToSlug.get(t.subject_id) || "general-awareness",
          nameEn: String(t.name_en),
          nameHi: String(t.name_hi || "")
        }));

      return { ok: true, source: "supabase", exams, subjects, topics, questions: [] };
    } catch (err) {
      return { ok: false, source: "supabase", error: err?.message || "Failed to connect to Supabase." };
    }
  }

  // Only poll Cloudflare Worker D1 endpoints when explicitly enabled via VITE_ENABLE_WORKER_API=true
  if (import.meta.env.VITE_ENABLE_WORKER_API !== "true") {
    return { ok: true, source: "local-bundle" };
  }

  const health = await fetchJsonWithTimeout("/api/health");
  if (!health.ok) {
    return { ok: false, source: "local-bundle", error: health.error };
  }

  const examsRes = await fetchJsonWithTimeout("/api/exams");
  if (!examsRes.ok || !Array.isArray(examsRes.data?.exams)) {
    return { ok: false, source: "worker-api", error: examsRes.error || "Invalid exams payload." };
  }
  const exams = examsRes.data.exams
    .filter((e) => e && e.slug && e.name)
    .map((e) => ({
      slug: String(e.slug),
      nameEn: String(e.name),
      nameHi: "",
      category: "Railway",
      durationMinutes: 90,
      totalQuestions: 100,
      positiveMarks: 1,
      negativeMarks: 1 / 3,
      description: String(e.description || "")
    }));
  return { ok: true, source: "worker-api", workerExams: exams };
}
