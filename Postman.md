Get --> http://localhost:3000 = enlace principal (totalIngresos, totalGastos, gananciaNeta) y toda la lista de movimientos


(Nota: Si pones app.use(express.static("public")); y tienes el archivo public/index.html, al entrar a http://localhost:3000 verás la pantalla con botones,
y si entras a http://localhost:3000/api/transacciones verás los datos puros en formato JSON).

---------------- Postman 

--> POST => http://localhost:3000/api/transacciones
{ DATOS
"tipo": "ingreso",
"monto": 25000,
"categoria": "servicios",
"descripcion" : "diseño web"
}

--> Put => http://localhost:3000/api/transacciones/5 (id de la que quieres actualizar)
{ DATOS
"tipo": "ingreso",
"monto": 25000,
"categoria": "ventas",
"descripcion" : "ventas act."
}

--> Delete => http://localhost:3000/api/transacciones/8
body -> none (vacio)

*/
