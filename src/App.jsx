import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { ErrorBoundary, NotFoundPage } from "./components/ErrorBoundary";
import { AboutPage } from "./pages/AboutPage";
import { AdminPage } from "./pages/AdminPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { AuthPage } from "./pages/AuthPage";
import { BookmarksPage } from "./pages/BookmarksPage";
import { ContactPage } from "./pages/ContactPage";
import { DailyQuizPage } from "./pages/DailyQuizPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ExamsPage } from "./pages/ExamsPage";
import { HomePage } from "./pages/HomePage";
import { MockTestRunnerPage } from "./pages/MockTestRunnerPage";
import { MockTestsPage } from "./pages/MockTestsPage";
import { PracticeSessionPage } from "./pages/PracticeSessionPage";
import { ProfilePage } from "./pages/ProfilePage";
import { PyqPapersPage } from "./pages/PyqPapersPage";
import { ResultsPage } from "./pages/ResultsPage";
import { ShortcutsVideosPage } from "./pages/ShortcutsVideosPage";
import { SubjectPracticePage } from "./pages/SubjectPracticePage";
import { TopicPracticePage } from "./pages/TopicPracticePage";
import { AppProvider } from "./store/AppContext";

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
            </ErrorBoundary>
          </AppShell>
        </AppProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
