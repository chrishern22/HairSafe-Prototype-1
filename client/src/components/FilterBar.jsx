// US-03 — filters applied on top of Top 3 and All views: price, location/distance, availability.
export default function FilterBar({ filters, onChange }) {
  const set = (k) => (e) => onChange({ ...filters, [k]: e.target.value });
  return (
    <div className="card">
      <div className="grid-3">
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="f-price">Price</label>
          <select id="f-price" value={filters.price} onChange={set('price')}>
            <option value="any">Any price</option>
            <option value="lt50">Under $50</option>
            <option value="50-100">$50 – $100</option>
            <option value="gt100">Over $100</option>
          </select>
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="f-loc">Distance</label>
          <select id="f-loc" value={filters.distance} onChange={set('distance')}>
            <option value="75">Within 75 miles</option>
            <option value="25">Within 25 miles</option>
            <option value="10">Within 10 miles</option>
            <option value="5">Within 5 miles</option>
          </select>
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="f-avail">Availability</label>
          <select id="f-avail" value={filters.day} onChange={set('day')}>
            <option value="any">Any day</option>
            <option value="1">Monday</option>
            <option value="2">Tuesday</option>
            <option value="3">Wednesday</option>
            <option value="4">Thursday</option>
            <option value="5">Friday</option>
            <option value="6">Saturday</option>
            <option value="0">Sunday</option>
          </select>
        </div>
      </div>
    </div>
  );
}
