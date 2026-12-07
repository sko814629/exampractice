import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock } from "lucide-react";

// RRB NTPC UG CBT-1 (CEN 07/2026) is tentatively expected in the 1st week of
// January 2027 as per the RRB indicative notice of 30 Nov 2026. The exact
// date is NOT announced yet, so the countdown targets the middle of that
// expected week and is clearly labelled tentative.
const TARGET = new Date("2027-01-05T09:00:00+05:30");

export function ExamCountdown() {
  const days = useMemo(() => {
    const now = new Date();
    return Math.ceil((TARGET.getTime() - now.getTime()) / 86400000);
  }, []);

  return (
    <section className="saas-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex items-start gap-4">
        <span className="rounded-2xl bg-blue-700 p-3 text-white">
          <CalendarDays className="h-6 w-6" />
        </span>
        <div>
          <h2 className="text-base font-extrabold sm:text-lg">RRB NTPC UG CBT-1 Exam Countdown</h2>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            Expected: <strong>1st week of January 2027</strong> (RRB tentative notice). Pakki date ke liye
            official RRB website zaroor check karein.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 sm:text-4xl">
            {days > 0 ? days : "—"}
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <Clock className="h-3 w-3" /> Days Left
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Link to="/study-planner" className="btn-primary !py-2 !text-xs">Study Plan Banao</Link>
          <Link to="/mock-tests" className="btn-secondary !py-2 !text-xs">Full Mock Test Do</Link>
        </div>
      </div>
    </section>
  );
}
