import { useEffect, useState } from "react";
import { getCars } from "../api";

export default function CarsPage() {
  const [cars, setCars] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCars()
      .then(setCars)
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p className="message-error">{error}</p>;

  return (
    <div className="cars-container">
      {cars.map(car => (
        <div key={car.rendszam} className="car-card">
          <h2>{car.automarka} {car.automodell}</h2>
          <div className="car-info">
            <p><span>Rendszám:</span> {car.rendszam}</p>
            <p><span>Napi díj:</span> {car.napi_dij} Ft</p>
          </div>
          <a href={`/add-rental?auto=${car.rendszam}`}>Kölcsönzés</a>
        </div>
      ))}
    </div>
  );
}