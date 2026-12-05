import { useState } from 'react';

export function Accordion({ items, showSource = true }) {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {items.map((item, i) => (
        <div className="accordion" key={item.q}>
          <button className="accordion__q" onClick={() => setOpen(open === i ? null : i)}>
            <span>{item.q}</span><span>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && (
            <div className="accordion__a">
              <p>{item.a}</p>
              {showSource && (
                <span className="src muted">
                  Source: <a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.sourceName}</a>
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
