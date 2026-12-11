import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Abrimos (o creamos) el archivo de base de datos en la carpeta data
export const db = await open({ // puede ejecutar consultas (db.all, db.run, db.get)
  filename: "./data/finanzas.db",
  driver: sqlite3.Database,
});

// Creamos la tabla si todavía no existe. Garantiza que el servidor nunca falle si borras el archivo finanzas.db para reiniciar tus datos desde cero.
await db.exec(` 
  CREATE TABLE IF NOT EXISTS transacciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL,
    monto REAL NOT NULL,
    categoria TEXT NOT NULL,
    descripcion TEXT,
    fecha TEXT NOT NULL
  )
`); 

// Si la tabla está vacía, agregamos los 2 datos de ejemplo iniciales
const conteo = await db.get("SELECT COUNT(*) as total FROM transacciones");
if (conteo.total === 0) {
  await db.run(
    "INSERT INTO transacciones (tipo, monto, categoria, descripcion, fecha) VALUES (?, ?, ?, ?, ?)",
    ["INGRESO", 50000, "Ventas", "Ventas lunes", "2026-12-01"],
  );
  await db.run(
    "INSERT INTO transacciones (tipo, monto, categoria, descripcion, fecha) VALUES (?, ?, ?, ?, ?)",
    ["GASTO", 15000, "Proveedores", "Compra de mercadería", "2026-12-02"],
  );
}