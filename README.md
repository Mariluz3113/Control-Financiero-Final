
# 📊 API REST - Control de Gastos y Ganancias

Aplicación web desarrollada en Node.js con Express y SQLite para gestionar los movimientos financieros de un comercio.

Permite registrar ingresos y gastos, realizar operaciones CRUD, consultar el historial de movimientos, filtrar por categoría y calcular automáticamente la ganancia neta. Además, cuenta con una interfaz gráfica moderna y un gráfico circular dinámico para visualizar los resultados financieros.

---

## 🚀 Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express.js (^5.3.0):** desarrollo del servidor y API REST.
- **SQLite (^5.1.1):** gestión de la base de datos.
- **SQLite3 (^6.0.1):** conexión con la base de datos.
- **HTML5:** estructura de la interfaz.
- **CSS3:** diseño y adaptación a diferentes dispositivos.
- **JavaScript:** lógica e interactividad del frontend.
- **Fetch API:** comunicación entre frontend y backend.

---

## ✨ Funcionalidades

- Registro de ingresos y gastos.
- Consulta del historial de movimientos.
- Filtro por categoría.
- Edición del monto de una transacción.
- Eliminación de movimientos con confirmación previa.
- Cálculo automático de ingresos totales.
- Cálculo automático de gastos totales.
- Cálculo de ganancia o pérdida neta.
- Gráfico circular dinámico.
- Actualización automática del balance.
- Validación de campos obligatorios.
- Control de montos negativos o iguales a cero.
- Detección de transacciones duplicadas.
- Mensajes de confirmación y error.
- Formato argentino de moneda y fechas.
- Diseño responsive.

---

## 📁 Estructura del proyecto

```text
Control-Financiero/
│
├── controllers/
│   └── transaccionesCtrl.js
│
├── data/
│   ├── transacciones.js
│   └── finanzas.db
│
├── public/
│   └── index.html
│
├── routes/
│   └── transaccionesRoutes.js
│
├── package.json
├── package-lock.json
├── Postman.md
├── README.md
└── server.js
```

### Descripción de los archivos

| Archivo o carpeta | Función |
|---|---|
| controllers/ | Lógica de negocio, validaciones y consultas SQL |
| data/ | Conexión y almacenamiento de la base de datos |
| public/ | Interfaz gráfica de la aplicación |
| routes/ | Definición de las rutas de la API |
| server.js | Configuración e inicio del servidor |
| package.json | Configuración y dependencias del proyecto |
| Postman.md | Documentación adicional |
| README.md | Documentación general del proyecto |

---

## ⚙️ Instalación y ejecución

### 1. Requisitos previos

- Node.js
- npm

### 2. Descargar el proyecto

Clonar o descargar el repositorio y abrir la carpeta del proyecto en Visual Studio Code.

### 3. Instalar las dependencias

Ejecutar en la terminal:

```bash
npm install
```

### 4. Iniciar el servidor

```bash
npm start
```

También puede iniciarse mediante:

```bash
node server.js
```

### 5. Acceder a la aplicación

Abrir en el navegador:

```text
http://localhost:3000
```

Para acceder directamente a la API:

```text
http://localhost:3000/api/transacciones
```

---

## 🔗 Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/transacciones | Obtener movimientos y balance |
| GET | /api/transacciones?categoria=Ventas | Filtrar por categoría |
| POST | /api/transacciones | Crear una transacción |
| PUT | /api/transacciones/:id | Actualizar una transacción |
| DELETE | /api/transacciones/:id | Eliminar una transacción |

---

## 📥 Crear una transacción (POST)

Endpoint:

```text
POST /api/transacciones
```

Ejemplo de cuerpo JSON:

```json
{
  "tipo": "INGRESO",
  "monto": 5000,
  "categoria": "Ventas",
  "descripcion": "Venta del día",
  "fecha": "2026-12-11"
}
```

Los tipos de movimientos permitidos son:

- INGRESO
- GASTO

---

## 🔍 Obtener movimientos (GET)

Endpoint:

```text
GET /api/transacciones
```

Devuelve el historial de transacciones y el balance financiero.

Ejemplo de respuesta:

```json
{
  "mensaje": "Control de Gastos y Ganancias (SQLite)",
  "Balance": {
    "totalIngresos": 800000,
    "totalGastos": 65000,
    "gananciaNeta": 735000
  },
  "transacciones": [
    {
      "id": 1,
      "tipo": "INGRESO",
      "monto": 800000,
      "categoria": "Ventas",
      "descripcion": "Ventas del lunes",
      "fecha": "2026-12-01"
    },
    {
      "id": 2,
      "tipo": "GASTO",
      "monto": 65000,
      "categoria": "Proveedores",
      "descripcion": "Compra de mercadería",
      "fecha": "2026-12-02"
    }
  ]
}
```

Los datos presentados son ilustrativos.

### Filtrar por categoría

```text
GET /api/transacciones?categoria=Ventas
```

Permite consultar únicamente las transacciones correspondientes a una categoría determinada, sin distinguir mayúsculas y minúsculas en los nombres habituales de categorías.

---

## ✏️ Actualizar una transacción (PUT)

Endpoint:

```text
PUT /api/transacciones/1
```

Ejemplo de modificación del monto:

```json
{
  "monto": 7500
}
```

La API permite actualizar los datos de una transacción existente. Desde la interfaz gráfica se puede modificar su monto.

---

## 🗑️ Eliminar una transacción (DELETE)

Endpoint:

```text
DELETE /api/transacciones/1
```

La interfaz solicita una confirmación antes de eliminar definitivamente el movimiento.

Si la transacción no existe, la API devuelve un error 404.

---

## 🛡️ Validaciones de datos

El sistema incorpora validaciones en el frontend y en el backend para evitar el registro de información incorrecta.

### Validaciones implementadas

- El tipo debe ser INGRESO o GASTO.
- El monto debe ser numérico y finito.
- El monto debe ser mayor a cero.
- La categoría es obligatoria.
- La categoría no puede contener únicamente espacios.
- La fecha es obligatoria.
- La fecha debe ser válida.
- La descripción es opcional.
- No se permiten transacciones completamente duplicadas.

Las validaciones del backend se aplican tanto al crear como al actualizar una transacción.

### Control de duplicados

Una transacción se considera duplicada cuando coinciden los siguientes campos:

1. Tipo.
2. Monto.
3. Categoría.
4. Descripción.
5. Fecha.

El sistema permite registrar movimientos con el mismo importe cuando los demás datos son diferentes.

Cuando se detecta una transacción duplicada, la API devuelve:

```json
{
  "mensaje": "Transacción duplicada"
}
```

Código de respuesta: **409 Conflict**.

---

## ⚠️ Códigos de respuesta HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación realizada correctamente |
| 201 | Created | Transacción creada correctamente |
| 400 | Bad Request | Datos inválidos o incompletos |
| 404 | Not Found | Transacción no encontrada |
| 409 | Conflict | Transacción duplicada |

---

## 🎨 Interfaz gráfica

La aplicación cuenta con una interfaz moderna, intuitiva y adaptable a diferentes tamaños de pantalla.

Sus principales componentes son:

- Encabezado del sistema.
- Tarjetas de resumen financiero.
- Formulario de registro de movimientos.
- Buscador por categoría.
- Historial de transacciones.
- Botones de edición y eliminación.
- Gráfico circular de ingresos y gastos.

### Diseño visual

- Azul oscuro para encabezados y botones.
- Azul grisáceo para el fondo.
- Verde para representar ingresos.
- Rojo para representar gastos.
- Tarjetas blancas con bordes redondeados.
- Importes y fechas con formato argentino.

---

## 📈 Resumen financiero

El sistema calcula automáticamente los siguientes indicadores:

### Ingresos totales

Suma de los movimientos registrados como INGRESO.

### Gastos totales

Suma de los movimientos registrados como GASTO.

### Ganancia neta

Diferencia entre los ingresos y los gastos registrados.

```text
Ganancia neta = Ingresos totales - Gastos totales
```

Cuando los gastos superan a los ingresos, el resultado representa una pérdida neta.

### Gráfico circular

El gráfico circular tipo dona permite visualizar la distribución porcentual de los movimientos financieros.

- Verde: porcentaje de ingresos.
- Rojo: porcentaje de gastos.
- Centro del gráfico: ganancia o pérdida neta.

Los porcentajes se calculan sobre la suma de los ingresos y gastos.

El gráfico y el balance se actualizan automáticamente al crear, editar, eliminar o filtrar transacciones.

---

## 💾 Base de datos

El proyecto utiliza SQLite como sistema de almacenamiento persistente.

La tabla de transacciones contiene los siguientes campos:

| Campo | Descripción |
|---|---|
| id | Identificador de la transacción |
| tipo | Ingreso o gasto |
| monto | Importe de la operación |
| categoria | Clasificación del movimiento |
| descripcion | Información adicional |
| fecha | Fecha de la operación |

Las consultas SQL utilizan parámetros para evitar la concatenación directa de los datos ingresados por el usuario.

---

## 🎯 Objetivo del proyecto

Desarrollar una herramienta digital que facilite la administración y el seguimiento de los movimientos financieros de pequeños comercios.

El proyecto permite aplicar conocimientos de:

- Desarrollo frontend y backend.
- Diseño de APIs REST.
- Bases de datos relacionales.
- Consultas SQL.
- Operaciones CRUD.
- Validación de datos.
- Manejo de errores.
- Visualización de información financiera.
- Diseño de interfaces gráficas.

---

## 📌 Información del proyecto

- **Versión:** 1.0.0
- **Puerto:** 3000
- **Sistema de módulos:** ES Modules
- **Licencia declarada:** ISC
- **Estado:** Versión funcional


1) server.js1. : Recibe la llamada y la pasa a las rutas.
2) Pasa por routes/transaccionesRoutes.js: Aquí es donde están escritos literalmente los links (/ y /api/transacciones). Esta carpeta lee qué link pediste y decide a qué función llamar.
3) Se procesa en controllers/transaccionesCtrl.js: Ejecuta la acción correspondiente a ese link (filtrar, sumar, crear, editar o borrar).
4) Toca data/transacciones.js y data/finanzas.db: Guarda o lee los datos reales en la base de datos SQLite y devuelve el resultado.

GET             router.get                                 obtenerResumen
POST            router.post ("/api/transacciones", ...)    crearTransaccion     
PUT           	router.put("/api/transacciones/:id", ...)	actualizarTransaccion
DELETE 	        router.delete("/api/transacciones/:id", ...)	eliminarTransaccion

