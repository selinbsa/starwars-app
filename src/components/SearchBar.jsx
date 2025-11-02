import { useState } from "react";

export default function SearchBar({ onSearch, initial = "" }) {
  const [q, setQ] = useState(initial);

  const submit = (e) => {
    e.preventDefault();
    onSearch(q.trim());
  };

  return (
    <form className="toolbar" onSubmit={submit}>
      <label className="kv">Name / Model</label>
      <input
        className="input"
        placeholder="Name / Model"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="btn" type="submit">
        Filter
      </button>
    </form>
  );
}
