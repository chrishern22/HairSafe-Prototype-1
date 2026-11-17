import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="nav">
      <Link to="/" className="nav__brand">HairSafe</Link>
      <Link to="/quiz">Quiz</Link>
      <Link to="/stylists">Find Stylists</Link>
      <Link to="/learn">Learn</Link>
      <Link to="/appointments">Appointments</Link>
      <Link to="/login">Log in</Link>
    </nav>
  );
}
