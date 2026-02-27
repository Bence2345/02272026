import { useState, useEffect } from "react";
import { getCars, addRental } from "../api";

export default function AddRentalPage() {
  const [cars, setCars] = useState([]);
  const [ugyfel, setUgyfel] = useState("");
  const [autoId, setAutoId] = useState("");
  const [kolcsonzoId] = useState(1);
  const [mettol, setMettol] = useState("");
  const [meddig, setMeddig] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getCars().then(setCars).catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addRental({ auto_id: autoId, kolcsonzo_id: kolcsonzoId, ugyfel_id: 1, mettol, meddig });
      setMessage("Kölcsönzés sikeresen létrehozva!");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Ügyfél neve:
        <input type="text" value={ugyfel} onChange={e => setUgyfel(e.target.value)} required />
      </label>
      <label>Autó kiválasztása:
        <select value={autoId} onChange={e => setAutoId(e.target.value)} required>
          <option value="">--Válassz autót--</option>
          {cars.map(car => (
            <option key={car.rendszam} value={car.id}>{car.automarka} {car.automodell}</option>
          ))}
        </select>
      </label>
      <label>Kölcsönzés kezdete:
        <input type="date" value={mettol} onChange={e => setMettol(e.target.value)} required />
      </label>
      <label>Kölcsönzés vége:
        <input type="date" value={meddig} onChange={e => setMeddig(e.target.value)} required />
      </label>
      <button type="submit">Kölcsönzés létrehozása</button>
      {message && <p className={message.includes("sikeresen") ? "message-success" : "message-error"}>{message}</p>}
    </form>
  );
}