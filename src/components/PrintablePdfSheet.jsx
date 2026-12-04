import React from "react";
import { LETTERS } from "../utils/quizEngine";

export function PrintablePdfSheet({ sheet }) {
  if (!sheet) return null;

  return (
    <div id="print-sheet" className="hidden print:block bg-white text-slate-900 p-4 text-sm leading-relaxed">
      {/* Header */}
      <div className="border-b-2 border-slate-800 pb-3 mb-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Exam Practice &bull; RRB Practice Set
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">{sheet.title}</h1>
            {sheet.subtitle && <p className="text-xs text-slate-600">{sheet.subtitle}</p>}
          </div>
        </div>
        {Array.isArray(sheet.meta) && sheet.meta.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-700">
            {sheet.meta.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        )}
      </div>

      {/* Section Summary Table for Result PDF */}
      {sheet.kind === "result" && Array.isArray(sheet.sectionStats) && sheet.sectionStats.length > 0 && (
        <div className="mb-5 print-avoid-break">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">
            Section-Wise Breakdown
          </h2>
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-2.5 py-1.5 text-left">Subject</th>
                <th className="border border-slate-300 px-2.5 py-1.5 text-center">Total</th>
                <th className="border border-slate-300 px-2.5 py-1.5 text-center">Correct</th>
                <th className="border border-slate-300 px-2.5 py-1.5 text-center">Wrong</th>
                <th className="border border-slate-300 px-2.5 py-1.5 text-center">Skipped</th>
                <th className="border border-slate-300 px-2.5 py-1.5 text-center">Score</th>
              </tr>
            </thead>
            <tbody>
              {sheet.sectionStats.map((s) => (
                <tr key={s.name}>
                  <td className="border border-slate-300 px-2.5 py-1.5 font-semibold">{s.name}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-center">{s.total}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-center">{s.correct}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-center">{s.wrong}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-center">{s.skipped}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-center font-bold">{s.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Result Items */}
      {sheet.kind === "result" && Array.isArray(sheet.items) && (
        <div className="space-y-3">
          {sheet.items.map((item) => (
            <div key={item.index} className="border border-slate-300 rounded-lg p-3 print-avoid-break">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Q{item.index}. [{item.subject}]</span>
                <span className="uppercase">{item.status}</span>
              </div>
              <p className="font-semibold mb-1.5">{item.question}</p>
              <div className="text-xs space-y-0.5">
                <div><strong>Your Answer:</strong> {item.userAnswer}</div>
                <div><strong>Correct Answer:</strong> {item.correctAnswer}</div>
                <div className="mt-1 text-slate-700"><strong>Explanation:</strong> {item.explanation}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Question Set / Revision / PYQ PDF */}
      {sheet.kind === "questions" && Array.isArray(sheet.items) && (
        <div className="space-y-4">
          <div className="space-y-3">
            {sheet.items.map((item) => (
              <div key={item.index} className="border border-slate-300 rounded-lg p-3 print-avoid-break">
                <div className="text-xs font-bold text-slate-600 mb-1">
                  Q{item.index}. [{item.subject}]
                </div>
                <p className="font-semibold mb-1.5">{item.question}</p>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {item.options.map((opt, idx) => (
                    <div key={idx}><strong>{LETTERS[idx]})</strong> {opt}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {sheet.includeAnswers && (
            <div className="pt-4 border-t-2 border-slate-800 space-y-2">
              <h2 className="text-base font-extrabold">Answer Key &amp; Explanations</h2>
              {sheet.items.map((item) => (
                <div key={`ans_${item.index}`} className="text-xs border-b border-slate-200 pb-2 print-avoid-break">
                  <div>
                    <strong>Q{item.index}:</strong> {item.correctAnswer}
                  </div>
                  <div className="text-slate-700">
                    <strong>Explanation:</strong> {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Shortcuts Cheat-Sheet PDF */}
      {sheet.kind === "shortcuts" && Array.isArray(sheet.groups) && (
        <div className="space-y-4">
          {sheet.groups.map((g) => (
            <div key={g.id} className="space-y-2">
              <h2 className="text-base font-extrabold border-b border-slate-300 pb-1">{g.subject}</h2>
              {g.tricks.map((t) => (
                <div key={t.title} className="border border-slate-300 rounded-lg p-2.5 text-xs print-avoid-break">
                  <div className="font-bold">{t.title}</div>
                  <div className="font-mono text-slate-800 my-0.5">{t.formula}</div>
                  <div className="text-slate-700"><strong>Fast Logic:</strong> {t.shortcut}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-3 border-t border-slate-300 text-[10px] text-slate-500 text-center">
        Disclaimer: Free educational practice material — not an official RRB or Indian Railways document.
      </div>
    </div>
  );
}
