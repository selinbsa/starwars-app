const BASE = "https://swapi.dev/api";

/** page: 1..N  | search: string (isteğe bağlı) */
export async function fetchStarships({ page = 1, search = "" } = {}) {
  const url = new URL(`${BASE}/starships/`);
  if (page) url.searchParams.set("page", String(page));
  if (search) url.searchParams.set("search", search);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch starships");
  return res.json(); // { count, next, previous, results }
}

/** id: "9" gibi  */
export async function fetchStarship(id) {
  const res = await fetch(`${BASE}/starships/${id}/`);
  if (!res.ok) throw new Error("Starship not found");
  return res.json();
}

/** SWAPI'nin döndürdüğü item.url'den id'yi çıkar */
export function idFromUrl(url) {
  // ör: https://swapi.dev/api/starships/9/  -> "9"
  const m = url.match(/starships\/(\d+)\/?$/);
  return m ? m[1] : "";
}
