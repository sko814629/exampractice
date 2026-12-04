import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { isValidEmail } from "../utils/validators";

export function ContactPage() {
  const { notify } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || message.trim().length < 5) {
      notify("Please fill out your name, a valid email address, and a message (min 5 characters).", "error");
      return;
    }
    setSent(true);
    notify("Thank you! Your feedback has been recorded.", "success");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <SeoHead
        title="Contact Us & Feedback"
        description="Send feedback, report an issue, or suggest new exam categories on Exam Practice (RRB Practice Set)."
        canonicalPath="/contact"
      />

      <div className="saas-card p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <Mail className="h-6 w-6 text-blue-700 dark:text-blue-400" />
          <div>
            <h1 className="text-2xl font-extrabold">Contact Us &amp; Feedback</h1>
            <p className="text-xs text-slate-500">Questions, corrections, or suggestions? Reach out below.</p>
          </div>
        </div>

        {sent ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 space-y-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
            <div>
              <CheckCircle2 className="inline h-5 w-5 mr-1.5 text-emerald-600" />
              Thank you for your feedback! We review all student suggestions to keep our question bank accurate.
            </div>
            <button type="button" onClick={() => setSent(false)} className="btn-secondary !py-1.5 !px-3 !text-xs">
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Your Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Message / Suggestion</label>
              <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="input-field" required />
            </div>
            <button type="submit" className="btn-primary">
              <Send className="h-4 w-4" /> Send Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
