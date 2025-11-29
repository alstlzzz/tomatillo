import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { db } from "./db/connection.js";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Archivos estáticos (html, css, js)
app.use(express.static(path.join(__dirname, "public")));

// API de equipos
app.get("/api/equipos", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM equipos ORDER BY pos ASC");
  res.json(rows);
});

// API: obtener un solo equipo
app.get("/api/equipo/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM equipos WHERE id = ?", [
      req.params.id
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Equipo no encontrado" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al consultar equipo" });
  }
});
// API: alineación del equipo
app.get("/api/alineacion/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM alineaciones WHERE equipo_id = ?", [
      req.params.id
    ]);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener alineación" });
  }
});

// 🔥 Ruta para cargar equipo.html SIN afectar equipo.js
app.get("/equipo/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "equipo.html"));
});

app.listen(PORT, () => {
  console.log("Servidor en http://localhost:" + PORT);
});
