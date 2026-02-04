import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "(Cknight)755",
  database: "joyas",
  port: 5432,
  allowExitOnIdle: true,
});

export const obtenerJoyas = async ({ limits = 10, page = 1, order_by = "id_ASC" }) => {
  const limitNum = Number(limits) || 10;
  const pageNum = Number(page) || 1;
  const offset = (pageNum - 1) * limitNum;

  const [campoRaw, dirRaw] = String(order_by).split("_");
  const campo = (campoRaw || "id").toLowerCase();
  const dir = (dirRaw || "ASC").toUpperCase();

  const camposPermitidos = ["id", "nombre", "categoria", "metal", "precio", "stock"];
  const dirPermitida = ["ASC", "DESC"];

  const campoFinal = camposPermitidos.includes(campo) ? campo : "id";
  const dirFinal = dirPermitida.includes(dir) ? dir : "ASC";

  const query = `SELECT * FROM inventario ORDER BY ${campoFinal} ${dirFinal} LIMIT $1 OFFSET $2`;
  const values = [limitNum, offset];

  const { rows } = await pool.query(query, values);
  return rows;
};

export const obtenerJoyasPorFiltros = async ({ precio_max, precio_min, categoria, metal }) => {
  let filtros = [];
  const values = [];

  const agregarFiltro = (campo, comparador, valor) => {
    values.push(valor);
    filtros.push(`${campo} ${comparador} $${values.length}`);
  };

  if (precio_max) agregarFiltro("precio", "<=", Number(precio_max));
  if (precio_min) agregarFiltro("precio", ">=", Number(precio_min));
  if (categoria) agregarFiltro("categoria", "=", categoria);
  if (metal) agregarFiltro("metal", "=", metal);

  let query = "SELECT * FROM inventario";
  if (filtros.length > 0) query += ` WHERE ${filtros.join(" AND ")}`;

  const { rows } = await pool.query(query, values);
  return rows;
};
