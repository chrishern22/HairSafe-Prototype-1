import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <h1>HairSafe</h1>
      <p className="muted">
        Prototype 1 scaffold — find and book the right local hairstylist in
        Chico, CA. Each page is a placeholder wired to a spec user story;
        see README.md and docs/PRD.md.
      </p>
      <h2>Customer</h2>
      <ul>
        <li><Link to="/quiz">Hair quiz</Link> — recommendations (US-01)</li>
        <li><Link to="/stylists">Find stylists</Link> — ranked + filters (US-02, US-03)</li>
        <li><Link to="/learn">Learn</Link> — top-20 Q&amp;A (US-04)</li>
        <li><Link to="/appointments">Appointments</Link> — calendar + reminders (US-06, US-07)</li>
        <li><Link to="/account">My information</Link> — view/update/delete (US-08)</li>
        <li><Link to="/reviews/new">Leave a review</Link> — stars + photos (US-10)</li>
      </ul>
      <h2>Hairstylist</h2>
      <ul>
        <li><Link to="/stylist/dashboard">Stylist dashboard</Link> — profile + booking link (US-09)</li>
      </ul>
    </>
  );
}
