import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchStarship } from "../api/swapi";
import shipImg from "../assets/ship.jpg";

export default function StarshipDetail() {
  const { id } = useParams();
  const [ship, setShip] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const data = await fetchStarship(id);
        setShip(data);
      } catch (e) {
        setErr(String(e.message || e));
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <p>Loading…</p>;
  if (err) return <p style={{ color: "#f87171" }}>Error: {err}</p>;
  if (!ship) return null;

  return (
    <div className="panel">
      <p>
        <Link className="back" to="..">
          ← Back
        </Link>
      </p>

      <h2 style={{ textAlign: "center", marginTop: 0 }}>{ship.name}</h2>
      <img
        src={shipImg}
        alt={ship.name}
        style={{
          display: "block",
          margin: "12px auto 18px",
          width: "520px",
          maxWidth: "100%",
          borderRadius: "22px",
          boxShadow: "0 15px 30px rgba(0,0,0,.35)",
        }}
      />

      <p className="kv">
        <b>Model:</b> {ship.model}
      </p>
      <p className="kv">
        <b>Hyperdrive Rating:</b> {ship.hyperdrive_rating}
      </p>
      <p className="kv">
        <b>Passengers:</b> {ship.passengers}
      </p>
      <p className="kv">
        <b>Max Atmosphering Speed:</b> {ship.max_atmosphering_speed}
      </p>
      <p className="kv">
        <b>Manufacturer:</b> {ship.manufacturer}
      </p>
      <p className="kv">
        <b>Crew:</b> {ship.crew}
      </p>
      <p className="kv">
        <b>Cargo Capacity:</b> {ship.cargo_capacity}
      </p>
    </div>
  );
}
