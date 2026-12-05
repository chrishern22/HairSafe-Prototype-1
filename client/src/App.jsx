import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import HomePage from './pages/HomePage.jsx';
import AccountsPage from './pages/AccountsPage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import RecommendationsPage from './pages/RecommendationsPage.jsx';
import StylistsPage from './pages/StylistsPage.jsx';
import StylistProfilePage from './pages/StylistProfilePage.jsx';
import StylistDashboardPage from './pages/StylistDashboardPage.jsx';
import LearnPage from './pages/LearnPage.jsx';
import AppointmentsPage from './pages/AppointmentsPage.jsx';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/account" element={<AccountsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/stylists" element={<StylistsPage />} />
          <Route path="/stylists/:id" element={<StylistProfilePage />} />
          <Route path="/stylist-dashboard" element={<StylistDashboardPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="*" element={<h1 className="page-title">Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
