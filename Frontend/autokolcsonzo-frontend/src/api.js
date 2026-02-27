const API_BASE = "http://localhost:3000";

export const getCars = async () => {
  const res = await fetch(`${API_BASE}/autok`);
  if (!res.ok) throw new Error("Nem sikerült betölteni az autókat");
  return res.json();
};

export const getRentals = async () => {
  const res = await fetch(`${API_BASE}/kolcsonzesek`);
  if (!res.ok) throw new Error("Nem sikerült betölteni a kölcsönzéseket");
  return res.json();
};

export const getRentalsByCustomer = async (nev) => {
  const res = await fetch(`${API_BASE}/kolcsonzesek/ugyfel/${nev}`);
  if (!res.ok) throw new Error("Nincs kölcsönzés ehhez az ügyfélhez");
  return res.json();
};

export const addRental = async (data) => {
  const res = await fetch(`${API_BASE}/kolcsonzesek`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Hiba történt a kölcsönzés létrehozásakor");
  }
  return res.json();
};