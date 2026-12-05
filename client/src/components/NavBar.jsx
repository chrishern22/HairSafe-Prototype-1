import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function NavBar() {
  const { role, loginAs, logout, loggedIn } = useApp();
  const navigate = useNavigate();

  return (
    <nav className="nav">
      <Link to="/" className="nav__brand">✂ HairSafe</Link>
      <div className="nav__links">
        <Link to="/stylists">Stylists</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/recommendations">Recommendations</Link>
        <Link to="/learn">Learn</Link>
        <Link to="/appointments">Appointments</Link>
        <Link to="/account">Account</Link>
        <Link to="/stylist-dashboard">Stylist Dashboard</Link>
      </div>
      <div className="nav__spacer" />
      <div className="role-switcher">
        <span>demo:</span>
        {['guest', 'customer', 'stylist'].map((r) => (
          <button
            key={r}
            className={`tab ${role === r ? 'tab--active' : ''}`}
            onClick={() => loginAs(r)}
          >
            {r === 'guest' ? 'Guest' : r === 'customer' ? 'Customer' : 'Stylist'}
          </button>
        ))}
      </div>
      {loggedIn && (
        <button className="btn btn--small btn--danger" onClick={() => { logout(); navigate('/'); }}>
          Log out
        </button>
      )}
    </nav>
  );
}
