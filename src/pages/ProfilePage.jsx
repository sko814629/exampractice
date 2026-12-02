import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Save, User } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { LoadingSkeleton } from "../components/StatusViews";
import { useApp } from "../store/AppContext";

export function ProfilePage() {
  const { user, isAdmin, authLoading, profile, updateProfile, exams, lang, setLang, darkMode, setDarkMode, dashboardStats } = useApp();
  const [displayName, setDisplayName] = useState(profile.displayName || "");
  const [targetExamSlug, setTargetExamSlug] = useState(profile.targetExamSlug || "rrb-ntpc-cbt-1");
  const [targetExamDate, setTargetExamDate] = useState(profile.targetExamDate || "");

  useEffect(() => {
    setDisplayName(profile.displayName || "");
    setTargetExamSlug(profile.targetExamSlug || "rrb-ntpc-cbt-1");
    setTargetExamDate(profile.targetExamDate || "");
  }, [profile.displayName, profile.targetExamSlug, profile.targetExamDate]);

  function handleSave(e) {
    e.preventDefault();
    updateProfile({
      displayName: displayName.trim().slice(0, 80) || "Guest Aspirant",
      targetExamSlug,
      targetExamDate: targetExamDate || "",
      preferredLanguage: lang
    });
  }

  if (authLoading) {
    return (
      <div className="mx-auto max-w-2xl">
        <LoadingSkeleton count={2} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SeoHead title="User Profile" description="Manage your target exam and language preferences." canonicalPath="/profile" noIndex />

      <div className="saas-card p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold">User Profile &amp; Preferences</h1>
            <p className="text-xs text-slate-500">
              {user ? `Signed in as ${user.email}` : "Guest Mode (browser-persisted progress)"} &bull;{" "}
              {isAdmin ? "Admin Role Verified" : "Student"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Display Name</label>
            <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="input-field" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Target Exam</label>
              <select value={targetExamSlug} onChange={(e) => setTargetExamSlug(e.target.value)} className="input-field">
                {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{ex.nameEn}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Target Exam Date (Countdown)</label>
              <input
                type="date"
                value={targetExamDate}
                onChange={(e) => setTargetExamDate(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Preferred Language</label>
              <select value={lang} onChange={(e) => setLang(e.target.value)} className="input-field">
                <option value="bi">Bilingual (Hindi + English)</option>
                <option value="hi">Hindi (हिन्दी)</option>
                <option value="en">English</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer pb-2">
                <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
                Enable Dark Mode
              </label>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            <Save className="h-4 w-4" /> Save Profile
          </button>
        </form>

        <div className="border-t border-slate-200 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:border-slate-800">
          <span>Completed Tests: <strong>{dashboardStats.totalTests}</strong> &bull; Accuracy: <strong>{dashboardStats.accuracy}%</strong></span>
          {!user && <Link to="/login" className="font-bold text-blue-700 hover:underline">Sign in to sync across devices &rarr;</Link>}
        </div>
      </div>
    </div>
  );
}
