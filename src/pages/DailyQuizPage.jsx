import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Calendar, Flame, Play, Sparkles, Target } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { getLocalizedQuestion } from "../utils/bilingual";
import { pickDailyQuestions } from "../utils/dailyQuestions";

export function DailyQuizPage() {
  const { lang, publishedQuestions, dashboardStats, attempts } = useApp();
  const todayStr = new Date().toISOString().slice(0, 10);

  const dailyQuestions = useMemo(
    () => pickDailyQuestions(publishedQuestions, 10).map((q) => getLocalizedQuestion(q, lang)),
    [publishedQuestions, lang]
  );

  const completedToday = attempts.some(
    (a) => a.mode === "daily" && String(a.submittedAt || "").slice(0, 10) === todayStr
  );

  return (
    <div className="space-y-6">
      <SeoHead
        title="RRB NTPC Daily Quiz — Roz 10 MCQs Free (Hindi + English)"
        description="Roz ka free RRB NTPC Daily Quiz: 10 MCQs, 10 minute, Hindi + English, solution ke saath. Streak banao aur exam tak roz practice karo."
        canonicalPath="/daily-quiz"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Daily Quiz me kitne sawaal hote hain?", acceptedAnswer: { "@type": "Answer", text: "Roz 10 sawaal, 10 minute me — Maths, Reasoning aur General Awareness mix. Har sawaal Hindi + English me solution ke saath milta hai." } },
            { "@type": "Question", name: "Kya Daily Quiz free hai?", acceptedAnswer: { "@type": "Answer", text: "Haan, bilkul free hai aur login ke bina bhi de sakte hain." } },
            { "@type": "Question", name: "Roz quiz dene se kya fayda hota hai?", acceptedAnswer: { "@type": "Answer", text: "Roz 10 sawaal matlab mahine me 300 sawaal ki practice. Streak se padhai ki aadat banti hai aur speed-accuracy dono sudharti hain." } }
          ]
        }}
      />

      <section className="rounded-3xl bg-gradient-to-r from-[#0F2744] via-indigo-800 to-purple-800 p-5 sm:p-7 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Calendar className="h-3.5 w-3.5" /> {todayStr}
            </span>
            <h1 className="text-2xl font-extrabold sm:text-3xl">RRB NTPC Daily Quiz — Roz 10 Sawaal</h1>
            <p className="max-w-xl text-sm text-blue-100">
              Solve today&apos;s curated 10 mixed MCQs across Maths, Reasoning, and General Awareness to maintain your daily streak.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur">
            <div className="inline-flex items-center gap-1.5 text-2xl font-extrabold text-amber-300">
              <Flame className="h-6 w-6" /> {dashboardStats.streak} {dashboardStats.streak === 1 ? "Day" : "Days"}
            </div>
            <div className="text-xs text-blue-100">Current Study Streak</div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link to="/test?mode=daily&count=10&minutes=10" className="btn-primary !bg-emerald-500 hover:!bg-emerald-600 w-full sm:w-auto">
            <Play className="h-4 w-4" />
            {completedToday ? "Retake Today's Timed Challenge" : "Start Timed Daily Quiz (10 Mins)"}
          </Link>
          <Link
            to="/practice/session?mode=daily"
            className="btn-secondary !border-white/30 !bg-white/10 !text-white hover:!bg-white/20 w-full sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            Untimed Practice Mode
          </Link>
        </div>
      </section>

      <section className="saas-card p-4 sm:p-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-blue-700 dark:text-blue-400" />
          Today&apos;s Challenge Syllabus Preview ({dailyQuestions.length} Questions)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {dailyQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Q{idx + 1} &bull; {q.legacySubject}</span>
                <span className="capitalize">{q.difficulty}</span>
              </div>
              <p className="line-clamp-2 font-medium text-slate-800 dark:text-slate-200">{q.question}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="saas-card p-5 sm:p-6 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Roz ka Daily Quiz kyun dein? (Why daily practice works)</h2>
        <p>RRB NTPC ki taiyaari me sabse badi galti ye hoti hai ki student ek din 5 ghante padhta hai aur phir 4 din kuch nahi karta. Exam speed aur yaad-dasht ka khel hai, aur dono roz ki chhoti practice se bante hain. Daily Quiz isi liye banaya gaya hai: roz sirf 10 sawaal, 10 minute — Maths, Reasoning aur General Awareness teeno ka mix, bilkul asli CBT-1 pattern ki tarah. 10 minute har koi nikaal sakta hai, chahe college ho, naukri ho ya ghar ka kaam.</p>
        <p>Hisab seedha hai: roz 10 sawaal matlab ek mahine me 300 sawaal aur exam tak hazaaron sawaal ki practice, bina thakaan ke. Har sawaal Hindi + English dono bhashaon me milta hai aur jawab ke baad solution bhi samjhaya jata hai, taaki galti wahi par sudhar jaye. Timer laga hota hai isliye speed ki practice bhi saath-saath hoti rehti hai — asli exam me har sawaal ke liye ek minute se kam samay milta hai, ye aadat roz ke quiz se hi banti hai.</p>
        <h3 className="font-bold text-slate-900 dark:text-white">Streak kaise kaam karti hai?</h3>
        <p>Har din quiz dene par aapki streak (lagataar dinon ki ginti) badhti hai. Streak tootne ka dar hi woh chhoti si taakat hai jo aapko roz phone uthakar 10 sawaal karne par majboor karti hai — aur yahi aadat aakhir me selection tak le jati hai. Ek din chhoot jaye to ghabrayein nahi, agle din se phir shuru karein; lambi streak se zyada zaroori hai ki practice ruke nahi.</p>
        <h3 className="font-bold text-slate-900 dark:text-white">Daily Quiz ke baad kya karein?</h3>
        <p>Quiz me jis topic ke sawaal galat hue, usi topic ki topic-wise practice turant karein — galti taazi hoti hai to sudhaar bhi pakka hota hai. Hafte me ek baar full mock test dein taaki 100 sawaal aur 90 minute ka stamina bane, aur previous year questions ka ek set solve karein taaki asli paper ka level samajh aaye. Syllabus page par dekh sakte hain ki kaunse topics sabse zyada marks dete hain, taaki roz ki practice sahi disha me jaye.</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link to="/rrb-ntpc-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Mock Test</Link>
          <Link to="/rrb-ntpc-previous-year-questions" className="btn-secondary !py-1.5 !px-3 !text-xs">Previous Year Questions</Link>
          <Link to="/rrb-ntpc-syllabus" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Syllabus</Link>
          <Link to="/mock-tests" className="btn-secondary !py-1.5 !px-3 !text-xs">Full Mock Tests</Link>
        </div>
      </section>

      <section className="saas-card p-5 sm:p-6" aria-label="Aksar poochhe jaane wale sawaal">
        <h2 className="text-lg font-extrabold">Aksar Poochhe Jaane Wale Sawaal (FAQ)</h2>
        <div className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div><h3 className="font-semibold">Daily Quiz me kitne sawaal hote hain?</h3><p>Roz 10 sawaal, 10 minute me — Maths, Reasoning aur General Awareness mix. Har sawaal Hindi + English me solution ke saath milta hai.</p></div>
          <div><h3 className="font-semibold">Kya Daily Quiz free hai?</h3><p>Haan, bilkul free hai aur login ke bina bhi de sakte hain.</p></div>
          <div><h3 className="font-semibold">Roz quiz dene se kya fayda hota hai?</h3><p>Roz 10 sawaal matlab mahine me 300 sawaal ki practice. Streak se padhai ki aadat banti hai aur speed-accuracy dono sudharti hain.</p></div>
        </div>
      </section>
    </div>
  );
}
