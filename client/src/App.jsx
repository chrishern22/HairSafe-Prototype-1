import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
import SignInPage from './pages/SignInPage.jsx';
import VerifyCodePage from './pages/VerifyCodePage.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import { useApp } from './context/AppContext.jsx';

// Rule 8 (Level 3 §3): guests must sign in to take the quiz, save stylists,
// record appointments, or leave reviews. They get sent back afterwards.
function RequireAuth({ children, roles }) {
  const { role, loggedIn } = useApp();
  const location = useLocation();
  if (!loggedIn) {
    return <Navigate to={`/signin?returnTo=${encodeURIComponent(location.pathname)}`} replace />;
  }
  if (roles && !roles.includes(role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

// Level 3 §4c #3 — every page gets its own black-and-gold background design.
const pageBg = (pathname) => {
  if (pathname === '/') return 'home';
  const seg = pathname.split('/')[1] || 'home';
  return seg.replace(/-/g, '_');
};

export default function App() {
  const location = useLocation();
  return (
    <>
      <NavBar />
      <main className={`page-bg page-bg--${pageBg(location.pathname)}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/verify" element={<VerifyCodePage />} />
          <Route path="/welcome" element={
            <RequireAuth><WelcomePage /></RequireAuth>
          } />
          <Route path="/account" element={<AccountsPage />} />
          <Route path="/quiz" element={
            <RequireAuth roles={['customer', 'admin']}><QuizPage /></RequireAuth>
          } />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/stylists" element={<StylistsPage />} />
          <Route path="/stylists/:id" element={<StylistProfilePage />} />
          <Route path="/stylist-dashboard" element={
            <RequireAuth roles={['stylist', 'admin']}><StylistDashboardPage /></RequireAuth>
          } />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/appointments" element={
            <RequireAuth roles={['customer', 'admin']}><AppointmentsPage /></RequireAuth>
          } />
          <Route path="*" element={<h1 className="page-title">Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
