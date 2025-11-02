import { Routes, Route, Link } from "react-router-dom";
import StarshipsList from "./pages/StarshipsList.jsx";
import StarshipDetail from "./pages/StarshipDetail.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="container">
        <h1 className="logo">
          <Link to="/">★ STAR WARS</Link>
        </h1>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<StarshipsList />} />
          <Route path="/starships/:id" element={<StarshipDetail />} />
        </Routes>
      </main>
    </div>
  );
}
