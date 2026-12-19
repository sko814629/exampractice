import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  Home,
  Layers,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Timer,
  Trophy,
  User,
  X,
  Zap
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { PrintablePdfSheet } from "./PrintablePdfSheet";
import { useApp } from "../store/AppContext";

const NAV_GROUPS = [
  {
    label: "Learn & Practice",
    items: [
      { to: "/", label: "Home", icon: Home, end: true },
      { to: "/dashboard", label: "Student Dashboard", icon: LayoutDashboard },
      { to: "/exams", label: "All Exams", icon: GraduationCap },
      { to: "/practice/subjects", label: "Subject-wise Practice", icon: BookOpen },
      { to: "/practice/topics", label: "Topic-wise Practice", icon: Layers },
      { to: "/daily-quiz", label: "Daily Quiz", icon: Flame },
      { to: "/shortcuts", label: "Fast Tricks & Videos", icon: Zap }
    ]
  },
  {
    label: "Tests & Archive",
    items: [
      { to: "/mock-tests", label: "Mock Tests", icon: Timer },
      { to: "/pyq", label: "Previous Year Papers", icon: FileText },
      { to: "/bookmarks", label: "Bookmarks & Revision", icon: Bookmark },
    { to: "/mistakes", label: "Mistake Notebook", icon: BookOpen },
    { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
      { to: "/results", label: "My Results", icon: Award },
      { to: "/analytics", label: "Performance Analytics", icon: BarChart3 }
    ]
  },
  {
    label: "Account & Admin",
    items: [
      { to: "/profile", label: "User Profile", icon: User },
      { to: "/admin", label: "Admin Panel", icon: ShieldCheck },
      { to: "/about", label: "About Us", icon: Compass }
    ]
  }
];

export function AppShell({ children }) {
  const {
    darkMode,
    setDarkMode,
    lang,
    setLang,
    user,
    profile,
    signOut,
    announcements,
    drafts,
    toast,
    dataError,
    retryRemoteSync,
    printSheet
  } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef(null);

  useEffect(() => {
    setSidebarOpen(false);
    setNotifOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setSidebarOpen(false);
        setNotifOpen(false);
      }
    }
    function onPointerDown(e) {
      if (notifOpen && notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [notifOpen]);

  const activeDraftCount = Object.keys(drafts || {}).length;
  const notifCount = announcements.length + (activeDraftCount > 0 ? 1 : 0);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/practice/session?q=${encodeURIComponent(q)}`);
    setSidebarOpen(false);
  }

  return (
    <>
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
    >
      Skip to main content
    </a>
    <div className="print:hidden min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Toggle navigation sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/" className="shrink-0 focus:outline-none" aria-label="Exam Practice Home">
              <BrandLogo />
            </Link>
          </div>

          {/* Keyword Search (shown at lg+ when sidebar is static so tablet header stays roomy) */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex flex-1 max-w-xs xl:max-w-md mx-3">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search MCQs by topic or keyword..."
                aria-label="Search MCQs by keyword"
                className="w-full rounded-xl border border-slate-200 bg-slate-100/80 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </form>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="hidden sm:inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              {[
                { id: "bi", label: "BI" },
                { id: "hi", label: "हि" },
                { id: "en", label: "EN" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    lang === opt.id
                      ? "bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                  title={`Language: ${opt.label}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Dark Mode */}
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {notifCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-purple-600 ring-2 ring-white dark:ring-slate-900" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 z-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold">Notifications</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 text-xs">
                    {activeDraftCount > 0 && (
                      <Link
                        to="/mock-tests"
                        onClick={() => setNotifOpen(false)}
                        className="block rounded-xl bg-blue-50 p-2.5 text-blue-800 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-200"
                      >
                        You have {activeDraftCount} unfinished test session(s) saved. Click to resume.
                      </Link>
                    )}
                    {announcements.length === 0 && activeDraftCount === 0 ? (
                      <p className="py-3 text-center text-slate-600 dark:text-slate-400">No new notifications right now.</p>
                    ) : (
                      announcements.slice(0, 4).map((a) => (
                        <div key={a.id} className="rounded-xl border border-slate-200 p-2.5 dark:border-slate-800">
                          <div className="font-semibold text-slate-900 dark:text-white">{a.title}</div>
                          <div className="mt-0.5 text-slate-600 dark:text-slate-400">{a.body}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 max-w-[140px] lg:max-w-[180px]"
                  title={profile.displayName || "Student"}
                >
                  <User className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{profile.displayName || "Student"}</span>
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="btn-secondary !px-3 !py-2 !text-xs"
                  title="Sign out"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary !px-3.5 !py-2 !text-xs">
                <LogIn className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          aria-label="Primary Sidebar"
          className={`fixed inset-y-0 left-0 z-30 w-64 shrink-0 border-r border-slate-200 bg-white pt-20 pb-6 transition-transform duration-200 lg:static lg:translate-x-0 lg:pt-6 dark:border-slate-800 dark:bg-slate-900 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="h-full overflow-y-auto px-3 space-y-6">
            <form onSubmit={handleSearchSubmit} className="lg:hidden px-1">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search MCQs..."
                  className="input-field !pl-9 !py-2"
                />
              </div>
            </form>

            {/* Mobile Language Switcher */}
            <div className="sm:hidden px-1">
              <div className="grid grid-cols-3 rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
                {[
                  { id: "bi", label: "Bilingual" },
                  { id: "hi", label: "हिन्दी" },
                  { id: "en", label: "English" }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`rounded-lg py-1.5 transition ${
                      lang === opt.id
                        ? "bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {group.label}
                </div>
                <nav className="space-y-1" aria-label={group.label}>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? "bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-sm"
                              : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          }`
                        }
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main id="main-content" className="min-w-0 flex-1 overflow-x-clip px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
          {dataError && (
            <div
              role="status"
              className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <span>Cloud sync notice: {dataError} — using offline question bank.</span>
              <button type="button" onClick={retryRemoteSync} className="font-bold underline hover:no-underline">
                Retry Sync
              </button>
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#0F2744] text-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <BrandLogo onDark />
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Free bilingual (Hindi + English) MCQ practice &amp; mock test platform for RRB NTPC,
                Group D, ALP, SSC, Banking &amp; competitive exam aspirants.
              </p>
              <p className="mt-3">
                <a
                  href="https://t.me/exampracticej6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 text-xs font-semibold text-sky-300 hover:text-white"
                >
                  📲 Join Telegram Channel
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Exams &amp; Practice</h2>
              <ul className="mt-2.5 space-y-1 text-xs text-slate-300">
                <li><Link to="/rrb-ntpc-mock-test" className="inline-block py-0.5 hover:text-white">RRB NTPC Mock Tests</Link></li>
                <li><Link to="/maths-mcq-practice" className="inline-block py-0.5 hover:text-white">Maths MCQ &amp; Tricks</Link></li>
                <li><Link to="/reasoning-mcq-practice" className="inline-block py-0.5 hover:text-white">Reasoning MCQ Practice</Link></li>
                <li><Link to="/gk-mcq-practice" className="inline-block py-0.5 hover:text-white">GK &amp; Science Practice</Link></li>
                <li><Link to="/pyq" className="inline-block py-0.5 hover:text-white">Previous Year Papers</Link></li>
                <li><Link to="/rrb-ntpc-syllabus" className="inline-block py-0.5 hover:text-white">RRB NTPC Syllabus</Link></li>
                <li><Link to="/rrb-ntpc-cut-off" className="inline-block py-0.5 hover:text-white">RRB NTPC Cut Off</Link></li>
                <li><Link to="/rrb-group-d-mock-test" className="inline-block py-0.5 hover:text-white">RRB Group D Mock Test</Link></li>
                <li><Link to="/rrb-alp-mock-test" className="inline-block py-0.5 hover:text-white">RRB ALP Mock Test</Link></li>
                <li><Link to="/maths-tricks-for-rrb" className="inline-block py-0.5 hover:text-white">Maths Tricks for RRB</Link></li>
                <li><Link to="/ssc-cgl-mock-test" className="inline-block py-0.5 hover:text-white">SSC CGL Mock Test</Link></li>
                <li><Link to="/rrb-technician-mock-test" className="inline-block py-0.5 hover:text-white">RRB Technician Mock Test</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Student Tools</h2>
              <ul className="mt-2.5 space-y-1 text-xs text-slate-300">
                <li><Link to="/dashboard" className="inline-block py-0.5 hover:text-white">Student Dashboard</Link></li>
                <li><Link to="/study-planner" className="inline-block py-0.5 hover:text-white">Study Planner</Link></li>
                <li><Link to="/analytics" className="inline-block py-0.5 hover:text-white">Performance Analytics</Link></li>
                <li><Link to="/bookmarks" className="inline-block py-0.5 hover:text-white">Bookmarks &amp; Wrong Notebook</Link></li>
                <li><Link to="/results" className="inline-block py-0.5 hover:text-white">My Results &amp; History</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Information</h2>
              <ul className="mt-2.5 space-y-1 text-xs text-slate-300">
                <li><Link to="/about" className="inline-block py-0.5 hover:text-white">About Us</Link></li>
                <li><Link to="/contact" className="inline-block py-0.5 hover:text-white">Contact &amp; Feedback</Link></li>
                <li><Link to="/privacy-policy" className="inline-block py-0.5 hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms" className="inline-block py-0.5 hover:text-white">Terms of Use &amp; Disclaimer</Link></li>
                <li><Link to="/exams" className="inline-block py-0.5 hover:text-white">RRB Exam Pattern &amp; Syllabus</Link></li>
                <li><Link to="/login" className="inline-block py-0.5 hover:text-white">Student Login / Register</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slate-300">
            <p>
              <strong>Disclaimer:</strong> Independent educational practice platform — not an official RRB or Indian Railways website.
            </p>
            <p className="shrink-0">&copy; {new Date().getFullYear()} Exam Practice (RRB Practice Set).</p>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`pointer-events-none fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-sm z-50 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
            toast.type === "error"
              ? "bg-red-600"
              : toast.type === "success"
              ? "bg-emerald-600"
              : "bg-slate-900"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
    <PrintablePdfSheet sheet={printSheet} />
    </>
  );
}

