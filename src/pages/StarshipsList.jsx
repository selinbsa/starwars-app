import { useEffect, useState } from "react";
import { fetchStarships, idFromUrl } from "../api/swapi";
import SearchBar from "../components/SearchBar";
import StarshipCard from "../components/StarshipCard";

export default function StarshipsList() {
  const [items, setItems] = useState([]); // biriken gemiler
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = async ({
    reset = false,
    page: p = page,
    search: s = search,
  } = {}) => {
    try {
      setLoading(true);
      setErr("");
      const data = await fetchStarships({ page: p, search: s });
      setNext(data.next);
      setPage(p);
      setSearch(s);
      setItems((prev) => (reset ? data.results : [...prev, ...data.results]));
    } catch (e) {
      setErr(String(e.message || e));
    } finally {
      setLoading(false);
    }
  };

  // ilk yükleme
  useEffect(() => {
    load({ reset: true, page: 1, search: "" });
  }, []);

  const onSearch = (q) => load({ reset: true, page: 1, search: q });

  return (
    <>
      <SearchBar onSearch={onSearch} initial={search} />
      {err && <p style={{ color: "#f87171" }}>Error: {err}</p>}

      <div className="grid">
        {items.map((s) => (
          <StarshipCard key={s.url} ship={s} id={idFromUrl(s.url)} />
        ))}
      </div>

      <div className="toolbar">
        <button
          className="btn"
          disabled={!next || loading}
          onClick={() => load({ page: page + 1 })}
        >
          {loading ? "Loading..." : next ? "Load More" : "No More"}
        </button>
      </div>
    </>
  );
}
