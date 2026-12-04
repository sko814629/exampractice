import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Crown, Medal, Play, Trophy } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState, LoadingSkeleton } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

/**
 * Leaderboard — top students by points (sahi jawab x10 + har test x25).
 * Data comes from the Supabase `leaderboard` view, which only counts
 * submitted attempts of logged-in students.
 */
export function LeaderboardPage() {
  const { user } = useApp();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!isSupabaseConfigured || !supabase) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("leaderboard")
        .select("user_id, display_name, total_tests, total_correct, points, best_score")
        .order("points", { ascending: false })
        .limit(50);
      if (cancelled) return;
      if (error) {
        setFailed(true);
      } else {
        setRows(data || []);
      }
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const myRank = user ? rows.findIndex((r) => r.user_id === user.id) : -1;

  return (
    <div className="space-y-6">
      <SeoHead
        title="RRB NTPC Leaderboard — Top Students"
        description="Exam Practice leaderboard: see the top RRB NTPC students by points, tests and correct answers. Login, take free mock tests and climb the rank list."
        canonicalPath="/leaderboard"
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold sm:text-3xl">
            <Trophy className="h-7 w-7 text-amber-500" /> Leaderboard — Top Students
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Sabse zyada points wale students. Points kaise milte hain: har sahi jawab = 10 points, har
            test = 25 points. Rank sirf unki banti hai jo <strong>login karke</strong> test dete hain.
          </p>
        </div>
        <Link to="/mock-tests" className="btn-primary !py-2 !text-xs">
          <Play className="h-3.5 w-3.5" /> Test do, Rank badhao
        </Link>
      </div>

      {myRank >= 0 && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
          🏆 Aapki rank: #{myRank + 1} — {rows[myRank].points} points. Aise hi roz practice karo!
        </div>
      )}

      {loading ? (
        <LoadingSkeleton count={4} />
      ) : failed ? (
        <EmptyState
          icon={Trophy}
          title="Leaderboard abhi load nahi ho paya"
          description="Thodi der baad dobara kholo. Tab tak practice jaari rakho — points judte rahenge."
          action={
            <Link to="/mock-tests" className="btn-primary !py-2 !text-xs">
              <Play className="h-3.5 w-3.5" /> Mock Tests
            </Link>
          }
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={Crown}
          title="Abhi leaderboard khaali hai"
          description="Login karke pehla test do — sabse pehle Topper banne ka mauka tumhare paas hai! Jaise-jaise students test denge, yahan unki rank list banti jayegi."
          action={
            <Link to="/login" className="btn-primary !py-2 !text-xs">
              Login karke Test do
            </Link>
          }
        />
      ) : (
        <section className="saas-card overflow-x-auto p-4 sm:p-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Rank</th>
                <th className="py-2 px-2">Student</th>
                <th className="py-2 px-2">Tests</th>
                <th className="py-2 px-2">Sahi Jawab</th>
                <th className="py-2 px-2">Best Score</th>
                <th className="py-2 pl-2 text-right">Points</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const isMe = user && r.user_id === user.id;
                return (
                  <tr
                    key={r.user_id}
                    className={`border-b border-slate-100 dark:border-slate-800/60 ${
                      isMe ? "bg-amber-50 font-bold dark:bg-amber-950/30" : ""
                    }`}
                  >
                    <td className="py-2.5 pr-3">
                      <span className="inline-flex items-center gap-1 font-extrabold">
                        {i === 0 ? (
                          <Crown className="h-4 w-4 text-amber-500" />
                        ) : i < 3 ? (
                          <Medal className="h-4 w-4 text-slate-400" />
                        ) : null}
                        #{i + 1}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 font-semibold">
                      {r.display_name || "Student"}
                      {isMe && <span className="ml-2 rounded-md bg-amber-200 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-900">AAP</span>}
                    </td>
                    <td className="py-2.5 px-2">{r.total_tests}</td>
                    <td className="py-2.5 px-2 text-emerald-600">{r.total_correct}</td>
                    <td className="py-2.5 px-2">{r.best_score}</td>
                    <td className="py-2.5 pl-2 text-right font-extrabold text-amber-600">{r.points}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
