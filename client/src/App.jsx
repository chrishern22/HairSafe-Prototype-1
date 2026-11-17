import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import HomePage from './pages/HomePage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import StylistsPage from './pages/StylistsPage.jsx';
import StylistProfilePage from './pages/StylistProfilePage.jsx';
import LearnPage from './pages/LearnPage.jsx';
import AppointmentsPage from './pages/AppointmentsPage.jsx';
import NewReviewPage from './pages/NewReviewPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import StylistDashboardPage from './pages/StylistDashboardPage.jsx';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/stylists" element={<StylistsPage />} />
          <Route path="/stylists/:id" element={<StylistProfilePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/reviews/new" element={<NewReviewPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/stylist/dashboard" element={<StylistDashboardPage />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
