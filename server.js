// API DE CONTROL DE GASTOS Y GANANCIAS

import express from "express";
import transaccionesRoutes from "./routes/transaccionesRoutes.js";

const app = express(); 

app.use(express.json()); // 1° PRIMERO va el traductor de JSON:
app.use(express.static("public"));

// Conectamos todas las rutas
app.use("/", transaccionesRoutes);

// 6. Encender el servidor
app.listen(3000, () => {
  console.log("Servidor listo en http://localhost:3000");
});


