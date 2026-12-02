import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, Mail, ShieldCheck, User } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { ErrorBanner, LoadingSkeleton } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { isValidEmail } from "../utils/validators";

export function AuthPage() {
  const { signIn, signUp, authLoading, isSupabaseConfigured } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const [mode, setMode] = useState(location.pathname === "/register" ? "register" : "login");

  useEffect(() => {
    setMode(location.pathname === "/register" ? "register" : "login");
    setError("");
  }, [location.pathname]);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (mode === "register" && !displayName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!isValidEmail(email) || password.length < 6) {
      setError("Please enter a valid email address and a password of at least 6 characters.");
      return;
    }

    setLoading(true);
    const res =
      mode === "login"
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password, displayName.trim());
    setLoading(false);

    if (!res.ok) {
      setError(res.error || "Authentication failed.");
      return;
    }
    navigate("/dashboard");
  }

  if (authLoading) {
    return (
      <div className="mx-auto max-w-md py-6">
        <LoadingSkeleton count={2} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md py-6 space-y-6">
      <SeoHead
        title={mode === "login" ? "Student Login" : "Create Student Account"}
        description="Sign in or create a free student account to sync mock test attempts, bookmarks, and study streaks."
        canonicalPath={mode === "login" ? "/login" : "/register"}
      />

      <div className="saas-card p-6 sm:p-8 space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-extrabold">
            {mode === "login" ? "Welcome Back" : "Create Student Account"}
          </h1>
          <p className="text-xs text-slate-500">
            Sync your mock test scores, wrong-answer notebook, and streaks across devices.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
            <ShieldCheck className="inline h-4 w-4 mr-1" />
            <strong>Instant Local Account Mode:</strong> Create your student account or sign in right away. Your dashboard, attempts, and bookmarks are saved separately for your account (add Supabase keys in <code>.env.local</code> anytime for cloud sync).
          </div>
        )}

        {error && <ErrorBanner message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name</label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Sunil Kumar"
                  className="input-field !pl-9"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1">Email Address</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="input-field !pl-9"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="input-field !pl-9"
                required
                minLength={6}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="text-center text-xs text-slate-600 dark:text-slate-400">
          {mode === "login" ? (
            <>
              New here?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  navigate("/register");
                }}
                className="font-bold text-blue-700 hover:underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already registered?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  navigate("/login");
                }}
                className="font-bold text-blue-700 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </div>

        <div className="border-t border-slate-200 pt-4 text-center dark:border-slate-800">
          <Link to="/test?set=1" className="btn-secondary w-full !text-xs">
            Continue as Guest (No Login Required)
          </Link>
        </div>
      </div>
    </div>
  );
}
