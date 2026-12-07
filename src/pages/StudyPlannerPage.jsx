import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, CheckCircle2, Clock, Target } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";

const SETTINGS_KEY = "exam_practice_planner_settings_v1";
const DONE_KEY = "exam_practice_planner_done_v1";

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function StudyPlannerPage() {
  const { lang, topics } = useApp();
  const [minutes, setMinutes] = useState(() => loadJson(SETTINGS_KEY, { minutes: 90 }).minutes || 90);
  const [done, setDone] = useState(() => loadJson(DONE_KEY, {}));

  useEffect(() => {
    try { window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ minutes })); } catch { /* ignore */ }
  }, [minutes]);
  useEffect(() => {
    try { window.localStorage.setItem(DONE_KEY, JSON.stringify(done)); } catch { /* ignore */ }
  }, [done]);

  const bySubject = useMemo(() => {
    const pick = (slugs) => topics.filter((t) => slugs.includes(t.subjectSlug));
    return {
      mathematics: pick(["mathematics"]),
      reasoning: pick(["reasoning"]),
      awareness: pick(["general-awareness", "general-science", "current-affairs", "computer-knowledge"])
    };
  }, [topics]);

  const days = useMemo(() => {
    const out = [];
    const today = new Date();
    const perBlock = Math.max(10, Math.round(minutes / 3 / 5) * 5);
    for (let d = 0; d < 7; d += 1) {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d);
      const key = dateKey(date);
      const tasks = [];
      if (d === 6) {
        tasks.push({ label: "Full Mock Test 1 (100 sawal, 90 min)", to: "/mock-tests", mins: 90 });
        tasks.push({ label: "Galtiyon ki Copy — galat sawal dobara karo", to: "/mistakes", mins: 20 });
      } else {
        const m = bySubject.mathematics[d % Math.max(1, bySubject.mathematics.length)];
        const r = bySubject.reasoning[d % Math.max(1, bySubject.reasoning.length)];
        const a = bySubject.awareness[d % Math.max(1, bySubject.awareness.length)];
        if (m) tasks.push({ label: `Maths — ${getLocalizedLabel(m, lang)}`, to: `/practice/session?topic=${m.slug}`, mins: perBlock });
        if (r) tasks.push({ label: `Reasoning — ${getLocalizedLabel(r, lang)}`, to: `/practice/session?topic=${r.slug}`, mins: perBlock });
        if (a) tasks.push({ label: `GK / Science — ${getLocalizedLabel(a, lang)}`, to: `/practice/session?topic=${a.slug}`, mins: perBlock });
      }
      tasks.push({ label: "Daily Quiz (10 sawal)", to: "/daily-quiz", mins: 10 });
      out.push({ key, date, tasks });
    }
    return out;
  }, [bySubject, minutes, lang]);

  const toggle = (key, idx) => {
    const id = `${key}:${idx}`;
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SeoHead
        title="Study Planner — RRB NTPC Daily Study Plan | Exam Practice"
        description="Free personalized RRB NTPC study planner: roz ka Maths, Reasoning aur GK plan, daily quiz aur weekly full mock — apne daily time ke hisaab se. Hindi + English."
        canonicalPath="/study-planner"
      />
      <div className="saas-card p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Study Planner — Roz Ka Plan</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Exam paas hai — ab roz thoda-thoda, sahi topics par. Apna roz ka time chuno, plan apne aap ban jayega.
          Jo kaam ho jaye, us par tick lagate jao. Plan aapke phone/browser me hi save rehta hai.
        </p>
        <label className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> Roz kitne minute padhoge?</span>
          <select
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800"
          >
            <option value={30}>30 minute</option>
            <option value={60}>60 minute (1 ghanta)</option>
            <option value={90}>90 minute</option>
            <option value={120}>120 minute (2 ghante)</option>
          </select>
        </label>
      </div>

      {days.map((day, di) => (
        <div key={day.key} className="saas-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold">
            <CalendarDays className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            {di === 0 ? "Aaj — " : di === 1 ? "Kal — " : ""}
            {day.date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
          </h2>
          <ul className="mt-3 space-y-2">
            {day.tasks.map((task, ti) => {
              const id = `${day.key}:${ti}`;
              const isDone = !!done[id];
              return (
                <li key={id} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => toggle(day.key, ti)}
                    aria-label="Mark done"
                    className={`shrink-0 rounded-full ${isDone ? "text-emerald-600" : "text-slate-300 dark:text-slate-600"}`}
                  >
                    <CheckCircle2 className="h-6 w-6" />
                  </button>
                  <span className={`flex-1 text-sm font-medium ${isDone ? "text-slate-400 line-through" : ""}`}>
                    {task.label}
                    <span className="ml-2 text-xs font-semibold text-slate-400">~{task.mins} min</span>
                  </span>
                  <Link to={task.to} className="btn-secondary !px-3 !py-1.5 !text-xs shrink-0">
                    <Target className="h-3.5 w-3.5" /> Start
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className="text-center text-xs text-slate-500">
        Tip: 7ve din Full Mock zaroor do — wahi asli exam ki practice hai.{" "}
        <Link to="/mock-tests" className="font-semibold text-blue-700 dark:text-blue-400">Mock Tests dekho</Link>
      </p>
    </div>
  );
}
