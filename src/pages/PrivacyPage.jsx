import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { SeoHead } from "../components/SeoHead";

export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SeoHead
        title="Privacy Policy | Exam Practice"
        description="Privacy Policy of Exam Practice — what data we collect, how it is used, cookies, Google Analytics and your rights. Free bilingual RRB NTPC, Group D, ALP and SSC practice platform."
        canonicalPath="/privacy-policy"
      />
      <div className="saas-card p-6 sm:p-8 space-y-5">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: 7 December 2026</p>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>Exam Practice</strong> (https://exampractice.sk0814629.workers.dev) is a free educational practice
          website for RRB NTPC, Group D, ALP, Technician, SSC and other government exam aspirants. This page explains,
          in simple words, what information we collect and how we use it.
        </p>

        <h2 className="text-lg font-bold">1. Information we collect</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <li><strong>Account information:</strong> if you register, your name and email address, stored securely with our authentication provider (Supabase).</li>
          <li><strong>Practice data:</strong> your test attempts, scores, bookmarks and mistakes. Guest practice data stays in your own browser (local storage). For logged-in students, attempts may also be saved to our database so you can see them on any device.</li>
          <li><strong>Usage data:</strong> anonymous statistics such as pages visited and tests attempted, collected through Google Analytics 4.</li>
        </ul>

        <h2 className="text-lg font-bold">2. How we use this information</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <li>To run the practice tests, show your results, analytics, streaks and leaderboard.</li>
          <li>To improve the quality of questions, explanations and the website experience.</li>
          <li>We <strong>never sell</strong> your personal information to anyone.</li>
        </ul>

        <h2 className="text-lg font-bold">3. Cookies</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          We use cookies and browser local storage to keep you logged in, remember your language (Hindi/English),
          theme and practice progress. Google Analytics uses cookies to count visits anonymously. In the future,
          Google AdSense advertising may use cookies to show ads; you can control ad personalisation in your
          Google account settings. You can also clear cookies anytime from your browser settings.
        </p>

        <h2 className="text-lg font-bold">4. Third-party services</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          We use Google Analytics (usage statistics), Supabase (login and database) and Cloudflare (website hosting).
          These services process limited technical data under their own privacy policies.
        </p>

        <h2 className="text-lg font-bold">5. Your rights</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          You can ask us anytime to see, correct or delete your account data. Write to us at{" "}
          <strong>kumar71564@gmail.com</strong> and we will act on your request. You can also clear all guest
          practice data yourself by clearing your browser site data.
        </p>

        <h2 className="text-lg font-bold">6. Children</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          This website is made for exam aspirants. Students below 18 years should use it with the guidance of a
          parent, guardian or teacher.
        </p>

        <h2 className="text-lg font-bold">7. Changes to this policy</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          If we change this policy, the new version will be posted on this page with a new date.
        </p>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Note:
          </strong>{" "}
          Exam Practice is an independent educational website. It is not an official website of RRB, Indian
          Railways, SSC or any government body.
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/terms" className="btn-secondary">Terms of Use</Link>
          <Link to="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
