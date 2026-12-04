import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home, RotateCcw } from "lucide-react";
import { SeoHead } from "./SeoHead";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unexpected rendering error." };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl py-12 px-4">
          <div className="saas-card p-6 sm:p-8 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-extrabold">Something went wrong loading this page</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">{this.state.message}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: "" });
                  window.location.assign("/");
                }}
                className="btn-primary"
              >
                <RotateCcw className="h-4 w-4" /> Reload Home
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: "" });
                  window.history.back();
                }}
                className="btn-secondary"
              >
                <ArrowLeft className="h-4 w-4" /> Go Back
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <div className="mx-auto max-w-xl py-10">
      <SeoHead
        title="404 Page Not Found"
        description="The page you opened does not exist on Exam Practice. Return to mock tests or topic-wise MCQ practice."
        canonicalPath={pathname || "/404"}
        noIndex
      />
      <div className="saas-card p-6 sm:p-8 text-center space-y-4">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          404 &bull; Page Not Found
        </span>
        <h1 className="text-2xl font-extrabold">The page you opened does not exist</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The link may have changed or been mistyped. Jump back to practice sets or your dashboard below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
          <Link to="/mock-tests" className="btn-secondary">
            Explore Mock Tests
          </Link>
          <button type="button" onClick={() => window.history.back()} className="btn-secondary">
            <ArrowLeft className="h-4 w-4" /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
