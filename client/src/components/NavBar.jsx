import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

// Level 3 nav plan: the bar changes with the role —
//   guests    → Stylists, Quiz, Learn + Sign in
//   customers → Stylists, Quiz, Recommendations, Learn, Appointments, Account
//   stylists  → Stylist Dashboard, Account
// On a phone it collapses into a menu icon. The Guest/Customer/Stylist
// buttons are only for demonstrating the roles (per spec §4a).
const LINKS = {
  guest: [
    ['/stylists', 'Stylists'], ['/quiz', 'Quiz'], ['/learn', 'Learn'],
  ],
  customer: [
    ['/stylists', 'Stylists'], ['/quiz', 'Quiz'], ['/recommendations', 'Recommendations'],
    ['/learn', 'Learn'], ['/appointments', 'Appointments'], ['/account', 'Account'],
  ],
  stylist: [
    ['/stylist-dashboard', 'Stylist Dashboard'], ['/account', 'Account'],
  ],
  admin: [
    ['/stylists', 'Stylists'], ['/learn', 'Learn'], ['/account', 'Account'],
  ],
};

export default function NavBar() {
  const { role, loginAs, logout, loggedIn } = useApp();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = LINKS[role] || LINKS.guest;

  return (
    <nav className="nav">
      <Link to="/" className="nav__brand" onClick={() => setOpen(false)}>✂ HairSafe</Link>
      <button
        className="nav__burger" aria-label="Menu" aria-expanded={open}
        onClick={() => setOpen(!open)}
      >☰</button>
      <div className={`nav__links ${open ? 'nav__links--open' : ''}`}>
        {links.map(([to, label]) => (
          <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        {!loggedIn && <Link className="nav__signin" to="/signin" onClick={() => setOpen(false)}>Sign in</Link>}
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
