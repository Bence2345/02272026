import { useEffect, useState } from "react";
import { getRentals, getRentalsByCustomer } from "../api";

export default function RentalsPage() {
  const [rentals, setRentals] = useState([]);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getRentals().then(setRentals).catch(console.error);
  }, []);

  const handleFilter = async () => {
    try {
      if (!filter) {
        const data = await getRentals();
        setRentals(data);
      } else {
        const data = await getRentalsByCustomer(filter);
        setRentals(data);
      }
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
        <input type="text" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Ügyfél neve" />
        <button onClick={handleFilter}>Szűrés</button>
      </div>
      {error && <p className="message-error">{error}</p>}
      <div className="cars-container">
        {rentals.map(r => (
          <div key={r.kolcsonzes_szama} className="car-card">
            <p><span>Ügyfél:</span> {r.ugyfel}</p>
            <p><span>Autó:</span> {r.automarka} {r.automodell}</p>
            <p><span>Rendszám:</span> {r.rendszam}</p>
            <p><span>Időtartam:</span> {r.mettol} - {r.meddig}</p>
            <p><span>Díj:</span> {(new Date(r.meddig) - new Date(r.mettol)) / (1000*60*60*24) * r.napi_dij} Ft</p>
          </div>
        ))}
      </div>
    </div>
  );
}