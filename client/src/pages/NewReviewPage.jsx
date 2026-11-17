import ReviewForm from '../components/ReviewForm.jsx';

export default function NewReviewPage() {
  return (
    <>
      <h1>Leave a Review</h1>
      <p className="muted">
        US-10 — star rating, written review, and optional photos for a completed
        appointment. Placeholder for Prototype 1.
      </p>
      <ReviewForm />
    </>
  );
}
