import { Link } from "react-router-dom";
import shipImg from "../assets/ship.jpg"; // yoksa farklı bir resim linki kullan

export default function StarshipCard({ ship, id }) {
  return (
    <Link to={`/starships/${id}`} className="card">
      <img src={shipImg} alt={ship.name} />
      <h3>{ship.name}</h3>
      <p className="kv">
        <b>Model:</b> {ship.model}
      </p>
      <p className="kv">
        <b>Hyperdrive Rating:</b> {ship.hyperdrive_rating}
      </p>
      <span className="badge">Details →</span>
    </Link>
  );
}
