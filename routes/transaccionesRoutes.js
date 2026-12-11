import express from "express";
import {
  obtenerResumen,
  crearTransaccion,
  actualizarTransaccion,
  eliminarTransaccion,
} from "../controllers/transaccionesCtrl.js";

const router = express.Router();

// Rutas GET (Funcionan en Chrome y Postman)
router.get("/", obtenerResumen);
router.get("/api/transacciones", obtenerResumen);
router.get("/api/resumen", obtenerResumen);

// Rutas POST, PUT y DELETE (Funcionan en Postman y PowerShell)
router.post("/api/transacciones", crearTransaccion);
router.put("/api/transacciones/:id", actualizarTransaccion);
router.delete("/api/transacciones/:id", eliminarTransaccion);

export default router;
