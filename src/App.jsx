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
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const DailyQuizPage = lazy(() => import("./pages/DailyQuizPage").then((m) => ({ default: m.DailyQuizPage })));
const DashboardPage = lazy(() => import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })));
const ExamsPage = lazy(() => import("./pages/ExamsPage").then((m) => ({ default: m.ExamsPage })));
const MockTestRunnerPage = lazy(() => import("./pages/MockTestRunnerPage").then((m) => ({ default: m.MockTestRunnerPage })));
const MockTestsPage = lazy(() => import("./pages/MockTestsPage").then((m) => ({ default: m.MockTestsPage })));
const PracticeSessionPage = lazy(() => import("./pages/PracticeSessionPage").then((m) => ({ default: m.PracticeSessionPage })));
const ProfilePage = lazy(() => import("./pages/ProfilePage").then((m) => ({ default: m.ProfilePage })));
const PyqPapersPage = lazy(() => import("./pages/PyqPapersPage").then((m) => ({ default: m.PyqPapersPage })));
const ResultsPage = lazy(() => import("./pages/ResultsPage").then((m) => ({ default: m.ResultsPage })));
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

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <AppProvider>
          <AppShell>
            <ErrorBoundary>
              <Suspense fallback={<LoadingSkeleton count={4} />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/index.html" element={<Navigate to="/" replace />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/exams" element={<ExamsPage />} />
                  <Route path="/about-exam" element={<Navigate to="/exams" replace />} />
                  <Route path="/about-exam.html" element={<ExamsPage />} />
                  <Route path="/practice" element={<Navigate to="/practice/subjects" replace />} />
                  <Route path="/practice/subjects" element={<SubjectPracticePage />} />
                  <Route path="/practice/topics" element={<TopicPracticePage />} />
                  <Route path="/practice/session" element={<PracticeSessionPage />} />
                  <Route path="/daily-quiz" element={<DailyQuizPage />} />
                  <Route path="/mock-tests" element={<MockTestsPage />} />
                  <Route path="/tests" element={<Navigate to="/mock-tests" replace />} />
                  <Route path="/mock-test" element={<Navigate to="/mock-tests" replace />} />
                  <Route path="/test" element={<MockTestRunnerPage />} />
                  <Route path="/test.html" element={<MockTestRunnerPage />} />
                  <Route path="/pyq" element={<PyqPapersPage />} />
                  <Route path="/shortcuts" element={<ShortcutsVideosPage />} />
                  <Route path="/videos" element={<ShortcutsVideosPage />} />
                  <Route path="/bookmarks" element={<BookmarksPage />} />
                  <Route path="/results" element={<ResultsPage />} />
                  <Route path="/result" element={<Navigate to="/results" replace />} />
                  <Route path="/result.html" element={<ResultsPage />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="/login" element={<AuthPage />} />
                  <Route path="/register" element={<AuthPage />} />
                  <Route path="/signup" element={<Navigate to="/register" replace />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
                  <Route path="/contact.html" element={<ContactPage />} />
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
