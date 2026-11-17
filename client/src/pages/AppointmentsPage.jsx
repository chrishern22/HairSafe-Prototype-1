import AppointmentCard from '../components/AppointmentCard.jsx';

export default function AppointmentsPage() {
  return (
    <>
      <h1>My Appointments</h1>
      <p className="muted">
        US-06 / US-07 — tracked appointments with Google Calendar export and a
        15-minute reminder. Booking itself happens on the stylist&apos;s site
        (US-05). Placeholder for Prototype 1.
      </p>
      <AppointmentCard />
    </>
  );
}
