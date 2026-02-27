require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'autokocsonzes',
    port: 3307,
}).promise();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/autok', async (req, res) => {
    const [rows] = await db.query(`SELECT rendszam, automarka, automodell, napi_dij FROM Auto`);
    res.json(rows);
});

app.get('/autok/:rendszam', async (req, res) => {
    const { rendszam } = req.params;
    const [rows] = await db.query(`SELECT rendszam, automarka, automodell, napi_dij FROM Auto WHERE rendszam = ?`, [rendszam]);
    if (rows.length === 0) return res.status(404).json({ error: "Autó nem található" });
    res.json(rows[0]);
});

app.get('/ugyfelek', async (req, res) => {
    const [rows] = await db.query(`SELECT nev, email FROM Ugyfel`);
    res.json(rows);
});

app.get('/ugyfelek/:nev', async (req, res) => {
    const { nev } = req.params;
    const [rows] = await db.query(`SELECT nev, email FROM Ugyfel WHERE nev = ?`, [nev]);
    if (rows.length === 0) return res.status(404).json({ error: "Ügyfél nem található" });
    res.json(rows[0]);
});

app.get('/kolcsonzohelyek', async (req, res) => {
    const [rows] = await db.query(`SELECT id, nev, cim FROM Kolcsonzo`);
    res.json(rows);
});

app.get('/kolcsonzohelyek/:id', async (req, res) => {
    const { id } = req.params;
    const [rows] = await db.query(`SELECT id, nev, cim FROM Kolcsonzo WHERE id = ?`, [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Telephely nem található" });
    res.json(rows[0]);
});

app.get('/kolcsonzesek', async (req, res) => {
    const [rows] = await db.query(`
        SELECT k.id AS kolcsonzes_szama, u.nev AS ugyfel, a.rendszam, a.automarka, a.automodell, a.napi_dij, k.mettol, k.meddig
        FROM Kolcsonzes k
        JOIN Auto a ON k.auto_id = a.id
        JOIN Ugyfel u ON k.ugyfel_id = u.id
    `);
    res.json(rows);
});

app.get('/kolcsonzesek/:id', async (req, res) => {
    const { id } = req.params;
    const [rows] = await db.query(`
        SELECT k.id AS kolcsonzes_szama, u.nev AS ugyfel, a.rendszam, a.automarka, a.automodell, a.napi_dij, k.mettol, k.meddig
        FROM Kolcsonzes k
        JOIN Auto a ON k.auto_id = a.id
        JOIN Ugyfel u ON k.ugyfel_id = u.id
        WHERE k.id = ?
    `, [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Kölcsönzés nem található" });
    res.json(rows[0]);
});

app.get('/kolcsonzesek/ugyfel/:nev', async (req, res) => {
    const { nev } = req.params;
    const [rows] = await db.query(`
        SELECT k.id AS kolcsonzes_szama, u.nev AS ugyfel, a.rendszam, a.automarka, a.automodell, a.napi_dij, k.mettol, k.meddig
        FROM Kolcsonzes k
        JOIN Auto a ON k.auto_id = a.id
        JOIN Ugyfel u ON k.ugyfel_id = u.id
        WHERE u.nev = ?
    `, [nev]);
    if (rows.length === 0) return res.status(404).json({ error: "Nincs kölcsönzés ehhez az ügyfélhez" });
    res.json(rows);
});

app.post('/kolcsonzesek', async (req, res) => {
    const { auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig } = req.body;
    if (!auto_id || !kolcsonzo_id || !ugyfel_id || !mettol || !meddig) return res.status(400).json({ error: "Hiányzó adatok" });
    if (new Date(mettol) >= new Date(meddig)) return res.status(400).json({ error: "Hibás dátumtartomány" });

    const [auto] = await db.query("SELECT id FROM Auto WHERE id = ?", [auto_id]);
    const [ugyfel] = await db.query("SELECT id FROM Ugyfel WHERE id = ?", [ugyfel_id]);
    const [kolcsonzo] = await db.query("SELECT id FROM Kolcsonzo WHERE id = ?", [kolcsonzo_id]);
    if (auto.length === 0 || ugyfel.length === 0 || kolcsonzo.length === 0) return res.status(404).json({ error: "Nem létező hivatkozás" });

    await db.query("INSERT INTO Kolcsonzes (auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig) VALUES (?, ?, ?, ?, ?)", [auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig]);
    res.status(201).json({ message: "Kölcsönzés sikeresen létrehozva" });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Szerver hiba" });
});

app.listen(3000, () => {
    console.log("Szerver fut a 3000-es porton");
});