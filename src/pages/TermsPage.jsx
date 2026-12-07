import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { SeoHead } from "../components/SeoHead";

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SeoHead
        title="Terms of Use & Disclaimer | Exam Practice"
        description="Terms of Use and Disclaimer of Exam Practice — an independent, free bilingual practice platform for RRB NTPC, Group D, ALP, Technician and SSC exam aspirants."
        canonicalPath="/terms"
      />
      <div className="saas-card p-6 sm:p-8 space-y-5">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Terms of Use &amp; Disclaimer</h1>
        <p className="text-xs text-slate-500">Last updated: 7 December 2026</p>

        <h2 className="text-lg font-bold">1. About this website</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>Exam Practice</strong> (https://exampractice.sk0814629.workers.dev) is a free, independent
          educational practice platform for students preparing for RRB NTPC, Group D, ALP, Technician, SSC and
          other competitive exams. By using this website, you agree to these terms.
        </p>

        <h2 className="text-lg font-bold">2. Disclaimer — not an official website</h2>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Official Disclaimer:
          </strong>{" "}
          Exam Practice is <strong>not</strong> affiliated with, endorsed by, or connected to the Railway
          Recruitment Board (RRB), Indian Railways, Staff Selection Commission (SSC) or any government body.
          Exam dates, eligibility, syllabus and notifications shown here are compiled from public sources for
          guidance only — always verify them on the official RRB / SSC websites before applying.
        </div>

        <h2 className="text-lg font-bold">3. Content and ownership</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Practice questions on this website are compiled from previous-year exam papers and standard public
          study sources, and are provided only for self-practice. Explanations, page design, text and software
          on this website belong to Exam Practice and may not be copied or republished commercially without
          permission. If you believe any content belongs to you and should be removed, write to
          kumar71564@gmail.com and we will review it promptly.
        </p>

        <h2 className="text-lg font-bold">4. Accuracy</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          We work hard to keep every answer and explanation correct, but mistakes can happen. Exam Practice does
          not guarantee selection, marks or results in any exam, and is not responsible for any decision taken
          only on the basis of information on this website.
        </p>

        <h2 className="text-lg font-bold">5. Acceptable use</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <li>Use the website only for your own exam preparation.</li>
          <li>Do not try to hack, overload, scrape in bulk, or misuse the website or other students' accounts.</li>
          <li>Do not post abusive or misleading content through any feature of the website.</li>
        </ul>

        <h2 className="text-lg font-bold">6. Changes</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          We may update features or these terms from time to time. The latest version will always be available
          on this page.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/privacy-policy" className="btn-secondary">Privacy Policy</Link>
          <Link to="/about" className="btn-secondary">About Us</Link>
          <Link to="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
