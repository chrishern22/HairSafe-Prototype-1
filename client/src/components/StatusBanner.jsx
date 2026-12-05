// US-13 — Stylist Rating Monitor indicator.
const COPY = {
  active: '✓ Active — your profile is visible to customers.',
  warned: '⚠ Warned — your average rating dropped below the threshold. Improve reviews or your profile will be locked.',
  locked: '✖ Locked — your profile is hidden from customers. Contact support to appeal.',
};

export default function StatusBanner({ status }) {
  return <div className={`status-banner status--${status}`}>{COPY[status] || COPY.active}</div>;
}
