import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { SeoHead } from "../components/SeoHead";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SeoHead
        title="About Exam Practice — Free Exam Prep"
        description="Learn about Exam Practice - an independent bilingual educational MCQ and CBT mock test platform for RRB and government exam aspirants."
        canonicalPath="/about"
      />
      <div className="saas-card p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold sm:text-3xl">About Exam Practice (RRB Practice Set)</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>Exam Practice</strong> एक स्वतंत्र और निःशुल्क शैक्षणिक अभ्यास प्लेटफॉर्म (Free Educational Practice Platform) है,
          जिसे RRB NTPC, Group D, ALP, Technician और अन्य प्रतियोगी परीक्षाओं की तैयारी करने वाले छात्रों के लिए बनाया गया है।
        </p>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Official Disclaimer:
          </strong>{" "}
          This is an independent practice website, not an official RRB or Indian Railways website. Please verify official exam dates, admit cards, and notifications on regional RRB portals.
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/mock-tests" className="btn-primary">Start Practicing</Link>
          <Link to="/contact" className="btn-secondary">Contact &amp; Feedback</Link>
        </div>
      </div>
    </div>
  );
}
