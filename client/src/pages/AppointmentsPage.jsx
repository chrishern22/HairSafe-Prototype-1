import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { StarInput } from '../components/Stars.jsx';

// Builds a real Google Calendar "create event" link (US-09).
const gcalUrl = (a) => {
  const dt = (d, t) => `${d.replaceAll('-', '')}T${t.replace(':', '')}00`;
  const start = `${dt(a.date, a.time)}`;
  const endHour = String(Number(a.time.split(':')[0]) + 1).padStart(2, '0');
  const end = `${dt(a.date, `${endHour}:${a.time.split(':')[1]}`)}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `HairSafe: ${a.service} with ${a.stylistName || 'stylist'}`,
  )}&dates=${start}/${end}&details=${encodeURIComponent('Booked via stylist\'s own site — recorded in HairSafe.')}&reminder=15`;
};

export default function AppointmentsPage() {
  const { role, user, appointments, addAppointment, toggleReminder, markInCalendar, addReview } = useApp();
  const [stylists, setStylists] = useState([]);

  // record-appointment form state
  const [af, setAf] = useState({ stylistId: '', serviceId: '', date: '', time: '' });
  const [aErr, setAErr] = useState({});
  const [aOk, setAOk] = useState(false);
  const [formErr, setFormErr] = useState(null);

  // review form state
  const [rf, setRf] = useState({ stylistId: '', appointmentId: '', rating: 0, comment: '', photo: '' });
  const [rErr, setRErr] = useState({});
  const [rOk, setROk] = useState(false);

  useEffect(() => {
    get('/stylists?mode=all').then((d) => setStylists(d.stylists)).catch((e) => setFormErr(e.message));
  }, []);

  const services = useMemo(
    () => stylists.find((s) => s.id === af.stylistId)?.services || [],
    [af.stylistId, stylists],
  );
  const upcoming = appointments.filter((a) => a.status === 'upcoming');
  const completed = appointments.filter((a) => a.status === 'completed');

  if (role !== 'customer') {
    return (
      <>
        <h1 className="page-title">Appointments &amp; Reviews</h1>
        <div className="card card--gold">
          <p>Log in as a customer to record appointments, set reminders, and leave reviews (US-08, US-09, US-12).</p>
          <p className="muted">Demo: pick <strong>Customer</strong> in the nav role switcher.</p>
        </div>
      </>
    );
  }

  const submitAppt = async (e) => {
    e.preventDefault();
    const err = {};
    if (!af.stylistId) err.stylistId = 'Choose a stylist.';
    if (!af.serviceId) err.serviceId = 'Choose a service.';
    if (!af.date) err.date = 'Choose a date.';
    else if (new Date(`${af.date}T${af.time || '00:00'}`) < new Date()) err.date = 'Pick a date in the future.';
    if (!af.time) err.time = 'Choose a time.';
    setAErr(err);
    if (Object.keys(err).length) { setAOk(false); return; }
    try {
      await addAppointment(af);
      setAf({ stylistId: '', serviceId: '', date: '', time: '' });
      setAOk(true);
    } catch (ex) { setFormErr(ex.message); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    const err = {};
    if (!rf.stylistId) err.stylistId = 'Choose a stylist.';
    if (!rf.rating) err.rating = 'Pick a star rating (1–5).';
    if (rf.comment.trim().length < 10) err.comment = 'Write at least 10 characters.';
    if (rf.photo && !/^https?:\/\/.+\..+/.test(rf.photo)) err.photo = 'Enter a valid http(s) image URL or leave blank.';
    setRErr(err);
    if (Object.keys(err).length) { setROk(false); return; }
    try {
      await addReview({ stylistId: rf.stylistId, rating: rf.rating, comment: rf.comment.trim(), photos: rf.photo ? [rf.photo] : [], appointmentId: rf.appointmentId || undefined });
      setRf({ stylistId: '', appointmentId: '', rating: 0, comment: '', photo: '' });
      setROk(true);
    } catch (ex) { setFormErr(ex.message); }
  };

  return (
    <>
      <h1 className="page-title">Appointments &amp; Reviews</h1>
      <p className="page-sub">US-08 / US-09 / US-12 — record external bookings, get reminded, and review stylists.</p>
      {formErr && <p className="form-note form-note--err">API error — {formErr}</p>}

      <h2>Record an appointment</h2>
      <p className="muted">Booked on the stylist's own site? Log it here for tracking and reminders.</p>
      <form className="card" onSubmit={submitAppt} noValidate>
        <div className="grid-2">
          <div className="field">
            <label>Stylist *</label>
            <select value={af.stylistId} onChange={(e) => setAf({ ...af, stylistId: e.target.value, serviceId: '' })}>
              <option value="">Choose…</option>
              {stylists.map((s) => <option key={s.id} value={s.id}>{s.displayName}</option>)}
            </select>
            {aErr.stylistId && <p className="error">{aErr.stylistId}</p>}
          </div>
          <div className="field">
            <label>Service *</label>
            <select value={af.serviceId} onChange={(e) => setAf({ ...af, serviceId: e.target.value })} disabled={!af.stylistId}>
              <option value="">Choose…</option>
              {services.map((s) => <option key={s.id} value={s.id}>{s.name} — ${s.price}</option>)}
            </select>
            {aErr.serviceId && <p className="error">{aErr.serviceId}</p>}
          </div>
          <div className="field">
            <label>Date *</label>
            <input type="date" value={af.date} onChange={(e) => setAf({ ...af, date: e.target.value })} />
            {aErr.date && <p className="error">{aErr.date}</p>}
          </div>
          <div className="field">
            <label>Time *</label>
            <input type="time" value={af.time} onChange={(e) => setAf({ ...af, time: e.target.value })} />
            {aErr.time && <p className="error">{aErr.time}</p>}
          </div>
        </div>
        <button className="btn" type="submit">Save appointment</button>
        {aOk && <p className="form-note form-note--ok" style={{ marginTop: '0.6rem' }}>✓ Appointment saved.</p>}
      </form>

      <h2>Upcoming</h2>
      {upcoming.length === 0 && <p className="muted">No upcoming appointments.</p>}
      {upcoming.map((a) => (
        <div className="card" key={a.id}>
          <p><strong>{a.service}</strong> with {a.stylistName}</p>
          <p className="muted">{a.date} at {a.time}</p>
          <p>
            <label className="option" style={{ display: 'inline-flex', width: 'auto' }}>
              <input type="checkbox" checked={a.reminder} onChange={() => toggleReminder(a.id)} /> 15-minute reminder
            </label>
          </p>
          {a.inCalendar ? (
            <p className="form-note form-note--ok">✓ Added to Google Calendar</p>
          ) : (
            <a className="btn btn--small btn--ghost" href={gcalUrl(a)} target="_blank" rel="noreferrer" onClick={() => markInCalendar(a.id)}>
              Add to Google Calendar ↗
            </a>
          )}
        </div>
      ))}

      <h2>Completed</h2>
      {completed.length === 0 && <p className="muted">Nothing completed yet.</p>}
      {completed.map((a) => (
        <div className="card" key={a.id}>
          <p><strong>{a.service}</strong> with {a.stylistName}</p>
          <p className="muted">{a.date} at {a.time} · completed</p>
        </div>
      ))}

      <h2>Leave a review</h2>
      <p className="muted">Reviews require a login — tying to an appointment is optional.</p>
      <form className="card" onSubmit={submitReview} noValidate>
        <div className="grid-2">
          <div className="field">
            <label>Stylist *</label>
            <select value={rf.stylistId} onChange={(e) => setRf({ ...rf, stylistId: e.target.value })}>
              <option value="">Choose…</option>
              {stylists.map((s) => <option key={s.id} value={s.id}>{s.displayName}</option>)}
            </select>
            {rErr.stylistId && <p className="error">{rErr.stylistId}</p>}
          </div>
          <div className="field">
            <label>Appointment (optional)</label>
            <select value={rf.appointmentId} onChange={(e) => setRf({ ...rf, appointmentId: e.target.value })}>
              <option value="">Not linked</option>
              {completed.map((a) => <option key={a.id} value={a.id}>{a.service} · {a.date}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Rating *</label>
          <StarInput value={rf.rating} onChange={(v) => setRf({ ...rf, rating: v })} error={rErr.rating} />
        </div>
        <div className="field">
          <label>Review *</label>
          <textarea value={rf.comment} onChange={(e) => setRf({ ...rf, comment: e.target.value })} placeholder="How was your experience?" />
          {rErr.comment && <p className="error">{rErr.comment}</p>}
        </div>
        <div className="field">
          <label>Photo URL (optional)</label>
          <input type="url" value={rf.photo} onChange={(e) => setRf({ ...rf, photo: e.target.value })} placeholder="https://…/result.jpg" />
          {rErr.photo && <p className="error">{rErr.photo}</p>}
        </div>
        <button className="btn" type="submit">Post review</button>
        {rOk && <p className="form-note form-note--ok" style={{ marginTop: '0.6rem' }}>✓ Review posted — it now shows on the stylist's profile.</p>}
      </form>
    </>
  );
}
