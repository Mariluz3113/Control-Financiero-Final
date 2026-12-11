import { db } from "../data/transacciones.js";

// VALIDAR DATOS
function validar(tipo, monto, categoria, fecha) {
  if (!["INGRESO", "GASTO"].includes(tipo))
    return "Tipo de movimiento inválido";

  if (!Number.isFinite(monto) || monto <= 0)
    return "El monto debe ser mayor a cero";

  if (!categoria.trim())
    return "La categoría es obligatoria";

  if (!fecha)
    return "La fecha es obligatoria";

  const dia = new Date(fecha + "T00:00:00Z");

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
      isNaN(dia.getTime()) ||
      dia.toISOString().slice(0, 10) !== fecha)
    return "La fecha no es válida";

  return null;
}

// BUSCAR DUPLICADOS
async function buscarDuplicado(tipo, monto, categoria, descripcion, fecha, id = 0) {
  return await db.get(
    `SELECT id FROM transacciones
     WHERE UPPER(TRIM(tipo)) = ?
     AND monto = ?
     AND LOWER(TRIM(categoria)) = LOWER(?)
     AND LOWER(TRIM(COALESCE(descripcion, ''))) = LOWER(?)
     AND fecha = ?
     AND id != ?`,
    [tipo, monto, categoria, descripcion, fecha, id]
  );
}

// 1. OBTENER RESUMEN (GET)
export const obtenerResumen = async (req, res) => {
  const { categoria } = req.query;

  let transacciones;

  if (categoria) {
    transacciones = await db.all(
      "SELECT * FROM transacciones WHERE LOWER(categoria) = LOWER(?)",
      [categoria]
    );
  } else {
    transacciones = await db.all(
      "SELECT * FROM transacciones"
    );
  }

  let totalIngresos = 0;
  let totalGastos = 0;

  for (const t of transacciones) {
    if (t.tipo === "INGRESO")
      totalIngresos += Number(t.monto);

    else if (t.tipo === "GASTO")
      totalGastos += Number(t.monto);
  }

  res.json({
    mensaje: categoria
      ? `Resumen filtrado por categoría: ${categoria}`
      : "Control de Gastos y Ganancias (SQLite)",

    Balance: {
      totalIngresos,
      totalGastos,
      gananciaNeta: totalIngresos - totalGastos
    },

    transacciones
  });
};

// 2. CREAR TRANSACCIÓN (POST)
export const crearTransaccion = async (req, res) => {
  const datos = req.body || {};

  const tipo = String(datos.tipo || "").trim().toUpperCase();
  const monto = Number(datos.monto);
  const categoria = String(datos.categoria || "").trim();
  const descripcion = String(datos.descripcion || "").trim();
  const fecha = datos.fecha;

  // Validar datos
  const error = validar(tipo, monto, categoria, fecha);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  // Validar duplicados
  const duplicado = await buscarDuplicado(
    tipo, monto, categoria, descripcion, fecha
  );

  if (duplicado) {
    return res.status(409).json({
      mensaje: "Transacción duplicada"
    });
  }

  // Guardar movimiento
  const resultado = await db.run(
    `INSERT INTO transacciones
     (tipo, monto, categoria, descripcion, fecha)
     VALUES (?, ?, ?, ?, ?)`,
    [tipo, monto, categoria, descripcion, fecha]
  );

  res.status(201).json({
    id: resultado.lastID,
    tipo,
    monto,
    categoria,
    descripcion,
    fecha
  });
};

// 3. ACTUALIZAR TRANSACCIÓN (PUT)
export const actualizarTransaccion = async (req, res) => {
  const id = Number(req.params.id);

  const actual = await db.get(
    "SELECT * FROM transacciones WHERE id = ?",
    [id]
  );

  if (!actual) {
    return res.status(404).json({
      mensaje: "Transacción no encontrada"
    });
  }

  const datos = { ...actual, ...req.body };

  const tipo = String(datos.tipo || "").trim().toUpperCase();
  const monto = Number(datos.monto);
  const categoria = String(datos.categoria || "").trim();
  const descripcion = String(datos.descripcion || "").trim();
  const fecha = datos.fecha;

  // Validar datos
  const error = validar(tipo, monto, categoria, fecha);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  // Validar duplicados al editar
  const duplicado = await buscarDuplicado(
    tipo, monto, categoria, descripcion, fecha, id
  );

  if (duplicado) {
    return res.status(409).json({
      mensaje: "Transacción duplicada"
    });
  }

  await db.run(
    `UPDATE transacciones
     SET tipo = ?, monto = ?, categoria = ?,
     descripcion = ?, fecha = ?
     WHERE id = ?`,
    [tipo, monto, categoria, descripcion, fecha, id]
  );

  res.json({
    id,
    tipo,
    monto,
    categoria,
    descripcion,
    fecha
  });
};

// 4. ELIMINAR TRANSACCIÓN (DELETE)
export const eliminarTransaccion = async (req, res) => {
  const id = Number(req.params.id);

  const resultado = await db.run(
    "DELETE FROM transacciones WHERE id = ?",
    [id]
  );

  if (resultado.changes === 0) {
    return res.status(404).json({
      mensaje: "Transacción no encontrada"
    });
  }

  res.json({
    mensaje: "Transacción eliminada correctamente"
  });
};