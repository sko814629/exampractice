import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { ErrorBoundary, NotFoundPage } from "./components/ErrorBoundary";
import { LoadingSkeleton } from "./components/StatusViews";
import { HomePage } from "./pages/HomePage";
import { AppProvider } from "./store/AppContext";

const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const AdminPage = lazy(() => import("./pages/AdminPage").then((m) => ({ default: m.AdminPage })));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage").then((m) => ({ default: m.AnalyticsPage })));
const AuthPage = lazy(() => import("./pages/AuthPage").then((m) => ({ default: m.AuthPage })));
const BookmarksPage = lazy(() => import("./pages/BookmarksPage").then((m) => ({ default: m.BookmarksPage })));
const MistakesPage = lazy(() => import("./pages/MistakesPage").then((m) => ({ default: m.MistakesPage })));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage").then((m) => ({ default: m.LeaderboardPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("./pages/TermsPage").then((m) => ({ default: m.TermsPage })));
const DailyQuizPage = lazy(() => import("./pages/DailyQuizPage").then((m) => ({ default: m.DailyQuizPage })));
const StudyPlannerPage = lazy(() => import("./pages/StudyPlannerPage").then((m) => ({ default: m.StudyPlannerPage })));
const DashboardPage = lazy(() => import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })));
const ExamsPage = lazy(() => import("./pages/ExamsPage").then((m) => ({ default: m.ExamsPage })));
const MockTestRunnerPage = lazy(() => import("./pages/MockTestRunnerPage").then((m) => ({ default: m.MockTestRunnerPage })));
const MockTestsPage = lazy(() => import("./pages/MockTestsPage").then((m) => ({ default: m.MockTestsPage })));
const PracticeSessionPage = lazy(() => import("./pages/PracticeSessionPage").then((m) => ({ default: m.PracticeSessionPage })));
const ProfilePage = lazy(() => import("./pages/ProfilePage").then((m) => ({ default: m.ProfilePage })));
const PyqPapersPage = lazy(() => import("./pages/PyqPapersPage").then((m) => ({ default: m.PyqPapersPage })));
const ResultsPage = lazy(() => import("./pages/ResultsPage").then((m) => ({ default: m.ResultsPage })));
const SeoLandingPage = lazy(() => import("./pages/SeoLandingPage").then((m) => ({ default: m.SeoLandingPage })));
const ShortcutsVideosPage = lazy(() => import("./pages/ShortcutsVideosPage").then((m) => ({ default: m.ShortcutsVideosPage })));
const SubjectPracticePage = lazy(() => import("./pages/SubjectPracticePage").then((m) => ({ default: m.SubjectPracticePage })));
const TopicPracticePage = lazy(() => import("./pages/TopicPracticePage").then((m) => ({ default: m.TopicPracticePage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function PreserveQueryRedirect({ to }) {
  const { search } = useLocation();
  return <Navigate to={`${to}${search || ""}`} replace />;
}

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <AppProvider>
          <AppShell>
            <ErrorBoundary>
              <Suspense fallback={<div className="min-h-[60vh]"><LoadingSkeleton count={4} /></div>}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/index.html" element={<PreserveQueryRedirect to="/" />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/exams" element={<ExamsPage />} />
                  <Route path="/about-exam" element={<PreserveQueryRedirect to="/exams" />} />
                  <Route path="/about-exam.html" element={<PreserveQueryRedirect to="/exams" />} />
                  <Route path="/practice" element={<PreserveQueryRedirect to="/practice/subjects" />} />
                  <Route path="/practice/subjects" element={<SubjectPracticePage />} />
                  <Route path="/practice/topics" element={<TopicPracticePage />} />
                  <Route path="/practice/session" element={<PracticeSessionPage />} />
                  <Route path="/daily-quiz" element={<DailyQuizPage />} />
                  <Route path="/study-planner" element={<StudyPlannerPage />} />
                  <Route path="/mock-tests" element={<MockTestsPage />} />
                  <Route path="/tests" element={<PreserveQueryRedirect to="/mock-tests" />} />
                  <Route path="/mock-test" element={<PreserveQueryRedirect to="/mock-tests" />} />
                  <Route path="/test" element={<MockTestRunnerPage />} />
                  <Route path="/test.html" element={<PreserveQueryRedirect to="/test" />} />
                  <Route path="/pyq" element={<PyqPapersPage />} />
                  <Route path="/shortcuts" element={<ShortcutsVideosPage />} />
                  <Route path="/rrb-ntpc-mock-test" element={<SeoLandingPage pageKey="rrb-ntpc-mock-test" />} />
                  <Route path="/maths-mcq-practice" element={<SeoLandingPage pageKey="maths-mcq-practice" />} />
                  <Route path="/reasoning-mcq-practice" element={<SeoLandingPage pageKey="reasoning-mcq-practice" />} />
                  <Route path="/gk-mcq-practice" element={<SeoLandingPage pageKey="gk-mcq-practice" />} />
                  <Route path="/rrb-ntpc-previous-year-questions" element={<SeoLandingPage pageKey="rrb-ntpc-previous-year-questions" />} />
                  <Route path="/rrb-ntpc-syllabus" element={<SeoLandingPage pageKey="rrb-ntpc-syllabus" />} />
                  <Route path="/profit-and-loss-mcq" element={<SeoLandingPage pageKey="profit-and-loss-mcq" />} />
                  <Route path="/indian-polity-mcq" element={<SeoLandingPage pageKey="indian-polity-mcq" />} />
                  <Route path="/coding-decoding-mcq" element={<SeoLandingPage pageKey="coding-decoding-mcq" />} />
                  <Route path="/number-series-mcq" element={<SeoLandingPage pageKey="number-series-mcq" />} />
                  <Route path="/number-system-mcq" element={<SeoLandingPage pageKey="number-system-mcq" />} />
                  <Route path="/simple-interest-mcq" element={<SeoLandingPage pageKey="simple-interest-mcq" />} />
                  <Route path="/percentage-mcq" element={<SeoLandingPage pageKey="percentage-mcq" />} />
                  <Route path="/time-and-work-mcq" element={<SeoLandingPage pageKey="time-and-work-mcq" />} />
                  <Route path="/blood-relations-mcq" element={<SeoLandingPage pageKey="blood-relations-mcq" />} />
                  <Route path="/indian-history-mcq" element={<SeoLandingPage pageKey="indian-history-mcq" />} />
                  <Route path="/rrb-group-d-mock-test" element={<SeoLandingPage pageKey="rrb-group-d-mock-test" />} />
                  <Route path="/rrb-alp-mock-test" element={<SeoLandingPage pageKey="rrb-alp-mock-test" />} />
                  <Route path="/rrb-ntpc-cut-off" element={<SeoLandingPage pageKey="rrb-ntpc-cut-off" />} />
                  <Route path="/rrb-ntpc-undergraduate-mock-test" element={<SeoLandingPage pageKey="rrb-ntpc-undergraduate-mock-test" />} />
                  <Route path="/rrb-ntpc-exam-pattern" element={<SeoLandingPage pageKey="rrb-ntpc-exam-pattern" />} />
                  <Route path="/maths-tricks-for-rrb" element={<SeoLandingPage pageKey="maths-tricks-for-rrb" />} />
                  <Route path="/ssc-cgl-mock-test" element={<SeoLandingPage pageKey="ssc-cgl-mock-test" />} />
                  <Route path="/rrb-technician-mock-test" element={<SeoLandingPage pageKey="rrb-technician-mock-test" />} />
                  <Route path="/videos" element={<PreserveQueryRedirect to="/shortcuts" />} />
                  <Route path="/bookmarks" element={<BookmarksPage />} />
                  <Route path="/mistakes" element={<MistakesPage />} />
                  <Route path="/leaderboard" element={<LeaderboardPage />} />
                  <Route path="/results" element={<ResultsPage />} />
                  <Route path="/result" element={<PreserveQueryRedirect to="/results" />} />
                  <Route path="/result.html" element={<PreserveQueryRedirect to="/results" />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="/login" element={<AuthPage />} />
                  <Route path="/register" element={<AuthPage />} />
                  <Route path="/signup" element={<PreserveQueryRedirect to="/register" />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/contact-us" element={<PreserveQueryRedirect to="/contact" />} />
                  <Route path="/contact.html" element={<PreserveQueryRedirect to="/contact" />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </AppShell>
        </AppProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
