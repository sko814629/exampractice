import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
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

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/exams" element={<ExamsPage />} />
            <Route path="/about-exam.html" element={<ExamsPage />} />
            <Route path="/practice/subjects" element={<SubjectPracticePage />} />
            <Route path="/practice/topics" element={<TopicPracticePage />} />
            <Route path="/practice/session" element={<PracticeSessionPage />} />
            <Route path="/daily-quiz" element={<DailyQuizPage />} />
            <Route path="/mock-tests" element={<MockTestsPage />} />
            <Route path="/test" element={<MockTestRunnerPage />} />
            <Route path="/test.html" element={<MockTestRunnerPage />} />
            <Route path="/pyq" element={<PyqPapersPage />} />
            <Route path="/shortcuts" element={<ShortcutsVideosPage />} />
            <Route path="/videos" element={<ShortcutsVideosPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/result.html" element={<ResultsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact.html" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AppShell>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
