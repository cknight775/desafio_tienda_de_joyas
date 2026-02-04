import express from "express";
import cors from "cors";
import { obtenerJoyas, obtenerJoyasPorFiltros } from "./consultas.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`Consulta: ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/joyas", async (req, res) => {
  try {
    const joyas = await obtenerJoyas(req.query);

    const results = joyas.map((j) => ({
      name: j.nombre,
      href: `/joyas/${j.id}`,
    }));

    res.json({ total: joyas.length, results });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/joyas/filtros", async (req, res) => {
  try {
    const joyas = await obtenerJoyasPorFiltros(req.query);

    const results = joyas.map((j) => ({
      name: j.nombre,
      href: `/joyas/${j.id}`,
    }));

    res.json({ total: joyas.length, results });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(3000, () => console.log("SERVIDOR ENCENDIDO"));
