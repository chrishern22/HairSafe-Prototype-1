// US-04 — top-20 hair-care Q&A list.
export default function QnAList({ items }) {
  return (
    <>
      {items.map((q) => (
        <div key={q.question} className="card">
          <strong>{q.question}</strong>
          <p>{q.answer}</p>
        </div>
      ))}
    </>
  );
}
