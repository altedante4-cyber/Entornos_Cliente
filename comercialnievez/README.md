# 📘 Apuntes de examen — React (Comercial Nieves)

> Guía rápida de todo lo que uso en este proyecto: dependencias, cómo se instalan,
> cómo se implementan y qué NO olvidar. Basada en el código real de este repo.

---

## 0. Arrancar el proyecto (orden importante)

```bash
npm install                # instalar dependencias (una vez)
npm run dev                # levantar Vite (normalmente http://localhost:5173)
npm run db                 # levantar json-server en http://localhost:3001
```

- `npm run db` → `json-server --watch public/comercialnievesdb.json --port 3001`
- **Hay que tener las DOS terminales abiertas**: Vite (front) y json-server (API).
- Si el front no carga datos → casi siempre es que **json-server no está corriendo** o la URL/baseURL no coincide.

Scripts disponibles (`package.json`):

| Script | Comando | Para qué |
|---|---|---|
| `npm run dev` | `vite` | desarrollo |
| `npm run build` | `vite build` | build producción (carpeta `dist/`) |
| `npm run preview` | `vite preview` | ver el build |
| `npm run lint` | `oxlint` | revisar errores de código |
| `npm run db` | `json-server --watch public/comercialnievesdb.json --port 3001` | API falsa |

---

## 1. Dependencias instaladas y para qué sirve cada una

| Dependencia | Versión | Uso en el proyecto |
|---|---|---|
| `react` / `react-dom` | ^19.3.1 | Base de React (`createRoot`, JSX, hooks) |
| `react-router-dom` | ^7.18.7 | Rutas SPA (`BrowserRouter`, `Routes`, `Route`, `Link`, `Navigate`) |
| `axios` | ^1.21.1 | Peticiones HTTP a la API |
| `json-server` | 0.17.4 | API REST falsa desde un JSON |
| `sweetalert2` | ^11.26.26 | Alertas, confirmaciones y formularios modales |
| `@react-pdf/renderer` | ^4.9.2 | Generar PDFs (boletas) |
| `vite` + `@vitejs/plugin-react` | — | Bundler / servidor de desarrollo |
| `oxlint` | ^1.94.0 | Linter |

Instalar una dependencia nueva:

```bash
npm install nombre-paquete
npm install -D nombre-paquete   # solo desarrollo
```

---

## 2. Estructura del proyecto (mapa rápido)

```
src/
├── main.jsx                  # entry point: createRoot + <BrowserRouter><App/></BrowserRouter>
├── App.jsx                   # estado global (recepcion, despacho) + <Routes>
├── App.css / index.css       # estilos
├── Componentes/
│   ├── Panel.jsx             # menú con <Link>
│   ├── Inicio.jsx            # página inicio
│   ├── Login.jsx             # (vacío de momento)
│   ├── Recepcion.jsx         # formulario recepción + validación
│   ├── Despacho.jsx          # formulario despacho + subformulario (carrito)
│   ├── Comprobantes.jsx      # formulario comprobantes
│   └── GenerarPdfElemento.jsx # documento PDF de una recepción
├── crud-stock/
│   ├── ListadoRecepcion.jsx  # tabla de recepciones
│   ├── ListadoDespacho.jsx   # tabla de despachos
│   ├── LIstarComprobantes.jsx# tabla comprobantes (carga con useEffect)
│   └── Admin/
│       ├── ListadoRecepcionAdmin.jsx  # tabla + consultar/editar/borrar/PDF
│       ├── ListadoDespachoAdmin.jsx   # tabla + consultar/editar/borrar
│       ├── ListadoRecepcionModificar.jsx  # editar con Swal html + PATCH
│       ├── ListadoDespachoModificar.jsx   # editar con Swal html + PATCH
│       ├── ListaRecepcionConsulta.jsx     # ver detalle con Swal
│       ├── ListadoConsulta.jsx            # ver detalle despacho con Swal
│       ├── RecepcionBorrar.js             # borrar recepción (confirmación)
│       └── DespachoBorrar.js              # borrar despacho (confirmación)
└── Servicio/
    ├── http-servelet.js      # instancia axios con baseURL http://localhost:3001
    ├── ServicioRecepcion.js  # CRUD /recepcion
    ├── ServicioDespacho.js   # CRUD /despacho
    └── ServicioComprobantes.js # GET/POST /comprobantes
public/
└── comercialnievesdb.json    # "base de datos" de json-server (recepcion, despacho, comprobantes)
```

---

## 3. Qué mirar SIEMPRE al recibir el código del profesor

Antes de escribir nada, revisa en este orden:

1. **`package.json`** → ¿qué dependencias hay? ¿qué scripts (`dev`, `db`, `build`)?
2. **`main.jsx`** → ¿está envuelto `<App/>` en `<BrowserRouter>`? ¿Cómo se monta (`createRoot`)?
3. **`Servicio/` o `src/api/`** → ¿cuál es la `baseURL`? ¿qué endpoints y métodos usa? (GET/POST/PATCH/PUT/DELETE)
4. **`App.jsx`** → ¿dónde está el estado compartido? ¿cómo se pasan props a las rutas/hijos?
5. **`public/*.json`** → nombres exactos de las colecciones y de los campos (¡mayúsculas y guiones importan!).
6. **Componentes de formulario** → ¿los inputs tienen `name`, `value`, `onChange`? ¿coincide `name` con la clave del estado?
7. **Rutas (`<Route path=...>`) y `<Link to=...>`** → que coincidan exactamente.
8. **Versión de React Router** → en este proyecto es v7, pero la API usada (`BrowserRouter`, `Routes`, `Route`, `Link`, `Navigate`) es igual que v6.
9. Levanta `npm run db` y prueba un endpoint en el navegador: `http://localhost:3001/recepcion`.

---

## 4. Cómo se implementa cada dependencia

### 4.1 React + ReactDOM (`main.jsx`)

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

- `createRoot(document.getElementById('root'))` engancha React al `<div id="root">` de `index.html`.
- `StrictMode` solo avisa de malas prácticas (en dev ejecuta efectos dos veces).
- **`BrowserRouter` va aquí, envolviendo toda la app**, una sola vez.

### 4.2 React Router (`react-router-dom`)

**Definir rutas en `App.jsx`:**

```jsx
import { Routes, Route, Navigate } from "react-router-dom"

<Routes>
  <Route path="/" element={<Navigate to="/inicio" replace />} />
  <Route path="/inicio" element={<Inicio />} />
  <Route path="/recepcion" element={
    <>
      <Recepcion listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion} />
      <ListadoRecepcion listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion} />
    </>
  } />
  <Route path="/despacho" element={
    <>
      <Despacho alGuardar={volveracargardespacho} />
      <ListadoDespacho despacho={despacho} setdespacho={setDespacho} />
    </>
  } />
  <Route path="/comprobantes" element={<><Comprobantes /><ListarComprobantes /></>} />
  <Route path="/admin" element={
    <>
      <ListadoDespachoAdmin despacho={despacho} setdespacho={setDespacho} recargar={volveracargardespacho} />
      <ListadoRecepcionAdmin listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion} />
    </>
  } />
</Routes>
```

**Navegar con enlaces (`Panel.jsx`):**

```jsx
import { Link } from 'react-router-dom'

<Link to="/inicio">Inicio</Link>
<Link to="/recepcion">Recepcion</Link>
```

- `<Link>` = navegación SPA sin recargar (sustituye a `<a>`).
- `<Navigate to="/ruta" replace />` = redirección (p. ej. `/` → `/inicio`).
- **`element`** recibe JSX; para pasar props a una ruta se ponen directamente en el componente.
- La ruta debe empezar por `/` para que sea absoluta.
**Parámetros dinámicos con `useParams` (listo para copiar):**

Ruta con parámetro en `App.jsx`:
```jsx
import { Routes, Route } from "react-router-dom"
import DetalleRecepcion from "./Componentes/DetalleRecepcion"

<Route path="/recepcion/:id" element={<DetalleRecepcion />} />
```

Componente que lee el parámetro:
```jsx
import { useParams } from "react-router-dom"

export default function DetalleRecepcion() {
  const { id } = useParams();          // id llega como STRING
  return <h1>Detalle de la recepción {id}</h1>;
}
```

Enlace que pasa el parámetro:
```jsx
<Link to={`/recepcion/${item.id}`}>Ver detalle</Link>
```
> `useParams()` devuelve strings. Para comparar con ids numéricos usa `String(item.id) === id`.

**Navegar por código con `useNavigate` (listo para copiar):**

```jsx
import { useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate();

  function entrar(e) {
    e.preventDefault();
    // ...validar / login...
    navigate("/inicio");                       // ir a una ruta
    // navigate(-1);                           // volver atrás
    // navigate("/inicio", { replace: true }); // sin dejar historial
  }

  return (
    <form onSubmit={entrar}>
      <button type="submit">Entrar</button>
    </form>
  );
}
```

- `useNavigate()` se usa **dentro** de un componente (no en un servicio).
- `navigate(-1)` = atrás; `navigate("/x", { replace: true })` = reemplaza la entrada del historial.

### 4.3 Axios — configuración e servicios

**Instancia central (`Servicio/http-servelet.js`):**

```js
import axios from 'axios'

const http = axios.create({
  baseURL: "http://localhost:3001"
})

export default http
```

**Servicio con clase y métodos (`Servicio/ServicioRecepcion.js`):**

```js
import http from './http-servelet.js'

class ServicioRecepcion {
  getAll() { return http.get("/recepcion") }
  crearRecepcion(recepcion) { return http.post("/recepcion", recepcion) }
  eliminarRecepcion(recepcion) { return http.delete(`/recepcion/${recepcion}`) }
  actualisarcampos(id, recepcion) { return http.patch(`/recepcion/${id}`, recepcion) }
}

export default new ServicioRecepcion()
```

**Despacho (usa `patch` para actualizar):**

```js
import http from './http-servelet.js'

class ServicioDespacho {
  getAllDespacho() { return http.get("/despacho") }
  crearDespacho(despacho) { return http.post("/despacho", despacho) }
  actualizarDespacho(id, despacho) { return http.patch(`/despacho/${id}`, despacho) }
  borrarDespacho(id) { return http.delete(`/despacho/${id}`) }
}

export default new ServicioDespacho()
```

**Comprobantes:**

```js
import http from "./http-servelet"

class ServicioComprobantes {
  getComprobantes() { return http.get("/comprobantes") }
  crearComprobantes(comprobante) { return http.post("/comprobantes", comprobante) }
}

export default new ServicioComprobantes()
```

> ⚠️ Ojo: el archivo se llama `http-servelet.js` (con esa ortografía). Si importas mal, falla.

**Reglas clave de Axios:**
- `http.get/post/put/patch/delete` devuelven una **Promise**. Los datos de la respuesta van en **`respuesta.data`**.
- Comprobar siempre la ruta del endpoint con `public/comercialnievesdb.json` (`/recepcion`, `/despacho`, `/comprobantes`).
- `baseURL` (`http://localhost:3001`) debe coincidir con el puerto de `npm run db`.
- `get(id)` → `/recurso/123`; `delete(id)` → `/recurso/123`; `patch(id, datos)` → `/recurso/123`.
- `post` **no** lleva id (json-server lo genera); `patch/put/delete` **sí** llevan id en la URL.

### 4.4 json-server (API falsa)

- Archivo: `public/comercialnievesdb.json`, con colecciones: `recepcion`, `despacho`, `comprobantes`.
- Al arrancar `npm run db` expone automáticamente:
  - `GET /recepcion`, `GET /recepcion/1`, `POST /recepcion`, `PATCH /recepcion/1`, `PUT /recepcion/1`, `DELETE /recepcion/1`
  - Igual para `/despacho` y `/comprobantes`.
- Los campos deben llamarse **exactamente** igual que en el JSON (p. ej. `telefonoprovedor`, sin la segunda `e`).
- `id` lo genera solo; no hace falta enviarlo al crear.

### 4.5 SweetAlert2 (`sweetalert2`)

**Import:**

```js
import Swal from "sweetalert2";
```

**Alerta simple de éxito / aviso:**

```js
Swal.fire({
  title: "Éxito",
  text: "correctamente agregado",
  icon: "success",           // success | error | warning | info | question
  confirmButtonColor: '#3085d6',
  confirmButtonText: 'Aceptar'
});
```

**Lista de errores de validación (HTML):**

```js
Swal.fire({
  title: 'Errores de Validación',
  html: errores.map(err => `<div>• ${err}</div>`).join(''),
  icon: 'error'
});
```

**Confirmación antes de borrar:**

```js
Swal.fire({
  title: "¿Estás seguro?",
  text: "No podrás revertir esta acción",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#d33",
  cancelButtonColor: "#3085d6",
  confirmButtonText: "Sí, eliminar",
  cancelButtonText: "Cancelar",
}).then((result) => {
  if (result.isConfirmed) {
    // aquí el DELETE
  }
});
```

**Formulario modal para editar (`ListadoRecepcionModificar.jsx` / `ListadoDespachoModificar.jsx`):**
- Se construye un string `html` con `<form class="form-item" data-id="${item.id}">` e inputs con `name=...`.
- `preConfirm` lee los valores con `Swal.getPopup().querySelector(...)` o `form.elements.campo.value`.
- Devuelve los datos; caen en `.then((respuesta) => { respuesta.isConfirmed, respuesta.value })`.

```js
Swal.fire({
  title: "Modificar",
  html,
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Confirmar",
  preConfirm: () => {
    const form = Swal.getPopup().querySelector(".form-item");
    return { id: form.dataset.id, cliente: form.querySelector('[name="cliente"]').value };
  }
}).then((result) => {
  if (!result.isConfirmed || !result.value) return;
  ServicioDespacho.actualizarDespacho(idelementomodificar, result.value)
    .then(() => { /* actualizar estado + Swal success */ });
});
```

**Detalle / consultar (`ListaRecepcionConsulta.jsx`, `ListadoConsulta.jsx`):**
- Se dispara un `Swal.fire({ html: ... })` dentro de un `useEffect` cuando cambia el id seleccionado.
- El componente devuelve `null` (la alerta la pinta SweetAlert, no React).

### 4.6 @react-pdf/renderer

**Componentes del documento (`GenerarPdfElemento.jsx`):**

```jsx
import { Document, View, Page, Text, Image, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { paddingTop: 30, paddingHorizontal: 38, fontSize: 8 },
});

export default function GenerarPdfElemento({ idelemento, listaelementos, logo, qr }) {
  const e = listaelementos?.find((p) => p.id === idelemento);
  if (!e) return null;
  return (
    <Document title={`Boleta`}>
      <Page size="A4" style={styles.page}>
        <View><Text>{e.proveedor}</Text></View>
      </Page>
    </Document>
  );
}
```

**Descargar el PDF (`ListadoRecepcionAdmin.jsx`):**

```jsx
import { pdf } from "@react-pdf/renderer";

function generarpdf(iditem) {
  pdf(<GenerarPdfElemento idelemento={iditem} listaelementos={listarecepcion} />)
    .toBlob()
    .then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement("a");
      a.href = url;
      a.download = `boleta-${iditem}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    })
    .catch((error) => console.error("Error al generar el PDF:", error));
}
```

- Solo se usan etiquetas de PDF (`View`, `Text`, `Page`, `Image`), **no** HTML.
- Existen también `PDFViewer` y `PDFDownloadLink` (importados), pero aquí la descarga se hace con `pdf(...).toBlob()`.

---

## 5. Patrones y recetas (lo que más cae en examen)

### 5.1 Componente funcional + export

```jsx
import React, { useState, useEffect } from "react";

export default function MiComponente() {
  return <h1>Hola</h1>;
}
```
Opcional: `export function MiComponente() {}` (con nombre). Para importar: `import MiComponente from "./MiComponente"`.

### 5.2 `useState` — estado simple y estado objeto

```jsx
const [listarecepcion, setlistadorecepcion] = useState([]);   // array
const [formulario, setformulario] = useState({ nombre: "", fecha: "" }); // objeto
```

**Actualizar un objeto sin perder campos (spread + clave dinámica):**

```jsx
const handleChange = (e) => {
  const { name, value } = e.target;
  setformulario({
    ...formulario,        // copia todo lo anterior
    [name]: value,        // sobreescribe solo el campo que cambió
  });
};
```

- El **`name` del `<input>` tiene que ser igual a la clave del estado**.
- `...formulario` (spread) es imprescindible, si no se borran los demás campos.
- Estado de array: `setlista([...lista, nuevo])` (añadir), `setlista(lista.filter(x => x.id !== id))` (quitar), `setlista(lista.map(x => x.id===id ? {...x, ...cambios} : x))` (modificar).

### 5.3 Formularios controlados

Cada input:

```jsx
<input
  type="text"
  name="proveedor"
  value={formulario.proveedor}
  onChange={handleChange}
/>
```

- `value` (lo que se ve) + `onChange` (actualiza estado) = **formulario controlado**.
- `type="date"`, `type="number"`, `type="time"`, `type="tel"`, `<select>`, `<textarea>` funcionan igual (con `value` + `onChange`).
- `datalist` para sugerencias (productos/actividades en `Recepcion.jsx`).
- Campos calculados/readonly: `readOnly` y en el handler `if (name === 'pesoneto') return;`.

### 5.4 Envío del formulario + validación

```jsx
function guardardatos(e) {
  e.preventDefault();               // ⚠️ evita que recargue la página
  const errores = validarCampos();
  if (errores.length > 0) {
    setErroresValidacion(errores);
    Swal.fire({ title: 'Errores', html: errores.join("<br/>"), icon: 'error' });
    return;                         // no continúa
  }
  ServicioRecepcion.crearRecepcion(formulario)
    .then(() => {
      setformulario({ ...vacio });  // limpiar
      actualisar();                 // recargar lista
      Swal.fire({ title: 'Éxito', icon: 'success' });
    })
    .catch((error) => console.log(error));
}

<form onSubmit={guardardatos}>
  ...
  <button type="submit">Guardar</button>
</form>
```

- `e.preventDefault()` **siempre** en `onSubmit`.
- `type="submit"` envía el form (dispara `onSubmit`). Un botón que solo añade a un carrito usa `type="button"` con `onClick` (ver `Despacho.jsx`, botón "+ Agregar").
- Validación típica: campos obligatorios, longitudes, regex (placa), números (`isNaN`, `parseFloat`), mínimo 1.
- Errores en array `const errores = []` + `.push(...)`.

### 5.5 Cargar datos con `useEffect` + Axios

```jsx
useEffect(() => {
  ServicioRecepcion.getAll()
    .then((respuesta) => {
      setlistadorecepcion(respuesta.data);
    })
    .catch(() => {
      Swal.fire({ title: "Revisa la conexión a internet", icon: "warning" });
    });
}, []);   // [] = se ejecuta UNA vez al montar
```

- **Dependencia vacía `[]`** → se ejecuta una sola vez. Si la quitas, se ejecuta en cada render → **bucle infinito**.
- Los datos siempre en **`respuesta.data`**.
- Para que un array nunca rompa `.map`/`.length`: inicializar en `[]`; y opcionalmente validar `Array.isArray(respuesta.data) ? respuesta.data : []`.

**Actualizar tras crear/borrar/modificar:** volver a llamar al servicio GET y actualizar el estado (función `actualisar()` / `recargar` / `alGuardar`).

**Función estable con `useCallback` (evita bucles al pasarla como prop/efecto):**

```jsx
const volveracargardespacho = useCallback(() => {
  return ServicioDespacho.getAllDespacho()
    .then((respuesta) => {
      setDespacho(Array.isArray(respuesta.data) ? respuesta.data : []);
      return respuesta.data;
    })
    .catch((error) => { console.error(error); });
}, []);

useEffect(() => {
  volveracargardespacho();
}, [volveracargardespacho]);
```

- **Nunca llamar a un `setState`/`recargar()` directamente en el cuerpo del render** → bucle infinito. Hazlo dentro de `useEffect` o de un evento (`onClick`, `onSubmit`).

#### `useEffect` a fondo (lo que más se pregunta)

**Sintaxis:**

```jsx
useEffect(() => {
  // 1) efecto: aquí va el código
  return () => {
    // 2) limpieza (opcional): al desmontar o antes de repetir el efecto
  };
}, [/* 3) dependencias */]);
```

**Cuándo se ejecuta según el array de dependencias:**

| Dependencias | Cuándo se ejecuta |
|---|---|
| `[]` (vacío) | **Una sola vez**, al montar el componente |
| `[variable]` | Al montar **y cada vez que cambia** `variable` |
| Sin array | En **cada render** (casi siempre es error / bucle) |

**Patrón async (NO pasar `async` directo al useEffect):**

```jsx
useEffect(() => {
  let activo = true;                 // evita setState tras desmontar
  const cargar = async () => {
    try {
      const res = await ServicioRecepcion.getAll();
      if (activo) setlistadorecepcion(res.data);
    } catch (e) {
      console.error(e);
    }
  };
  cargar();
  return () => { activo = false; };  // limpieza
}, []);
```

> `useEffect(async () => {...})` está **MAL**: un efecto no puede devolver una Promise.
> Define una función `async` dentro y llámala.

**Cargar datos cuando cambia un id (dependencia `[id]`):**

```jsx
useEffect(() => {
  if (!id) return;                   // evita petición con id vacío
  ServicioRecepcion.getAll()
    .then((res) => {
      const elemento = res.data.find((x) => String(x.id) === String(id));
      setElemento(elemento);
    })
    .catch((e) => console.error(e));
}, [id]);                            // se repite cada vez que cambia id
```

**Limpiar intervalos / timeouts / eventos (cleanup):**

```jsx
useEffect(() => {
  const timer = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(timer); // se limpia al desmontar
}, []);
```

**Reglas de oro de `useEffect`:**

- Todo lo externo que uses dentro (funciones, estados, props) debe estar en el array de dependencias.
- Si usas una función propia, envuélvela en `useCallback` o defínela dentro del efecto para no recrearla en cada render.
- **Nunca** hagas `setState` directamente en el cuerpo del componente; solo dentro del efecto o de eventos.
- En desarrollo `StrictMode` ejecuta el efecto **dos veces** (es normal, no es bug). En producción una sola.
- `useEffect` con `[]` + `setState` dentro → se ejecuta una vez; **sin `[]` → bucle infinito**.
- Para lógica que responde a un clic/envío NO uses `useEffect`: va en el `onClick`/`onSubmit`.

### 5.6 Renderizar listas con condicional (tabla o "no hay elementos")

```jsx
{lista.length === 0 ? (
  <p>No hay elementos aún</p>
) : (
  <table>
    <thead>
      <tr><th>ID</th><th>Cliente</th><th>Fecha</th></tr>
    </thead>
    <tbody>
      {lista.map((item) => (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>{item.cliente}</td>
          <td>{item.fecha}</td>
        </tr>
      ))}
    </tbody>
  </table>
)}
```

- **`key={item.id}`** obligatoria en listas (si no hay id, `key={index}`).
- Expresiones JS en JSX siempre entre `{ }`.
- `&&` para mostrar algo solo si se cumple (`{errores.nombre && <p>{errores.nombre}</p>}`).
- `array.find(x => x.id === id)` para obtener un elemento; `array.filter(...)` devuelve array.

### 5.7 Subir estado a `App` y pasarlo por props (lifting state up)

En este proyecto **`App.jsx` tiene el estado compartido** (`listarecepcion`, `despacho`) y se lo pasa a las rutas/hijos:

```jsx
// App.jsx
const [listarecepcion, setlistadorecepcion] = useState([]);
<Route path="/recepcion" element={
  <Recepcion listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion} />
} />

// Recepcion.jsx  → recibe por props
export default function Recepcion({ listarecepcion, setlistadorecepcion }) { ... }
```

- Ventaja: al crear/borrar/modificar en un hijo, se actualiza la tabla hermana sin recargar la página.
- También se pasan **callbacks** como props (`alGuardar={volveracargardespacho}`, `recargar={...}`, `onCerrar={...}`).
- Comprobar siempre que el nombre de la prop coincide con la desestructuración del hijo.

### 5.8 CRUD completo (patrón del proyecto)

| Operación | Servicio | Estado | Confirmación/aviso |
|---|---|---|---|
| **Listar** | `getAll()` / `getAllDespacho()` | `setLista(respuesta.data)` | — |
| **Crear** | `crearX(datos)` (`POST`) | limpiar form + recargar lista | `Swal.fire('Éxito')` |
| **Modificar** | `actualizarX(id, datos)` (`PATCH`) | actualizar lista (`map` o recargar) | `Swal.fire` con `html` form + `preConfirm` |
| **Borrar** | `eliminarX(id)` (`DELETE`) | `setLista(lista.filter(...))` | `Swal.fire` confirmación `showCancelButton` |

**Borrar (patrón):**

```js
function borrar(id) {
  Swal.fire({
    title: "¿Estás seguro?", icon: "warning", showCancelButton: true, confirmButtonText: "Sí"
  }).then((result) => {
    if (result.isConfirmed) {
      ServicioDespacho.borrarDespacho(id)
        .then(() => {
          setdespacho(despacho.filter((a) => a.id !== id));
          Swal.fire("Eliminado", "El elemento ha sido eliminado.", "success");
        })
        .catch(() => Swal.fire("ERROR", "No se ha podido borrar", "error"));
    }
  });
}
```

**Los 4 verbos HTTP y cuándo usar cada uno:**

| Operación | Verbo | Método del servicio | URL | Body |
|---|---|---|---|---|
| Leer todo | GET | `getAll()` | `/recepcion` | — |
| Leer uno | GET | `getById(id)` | `/recepcion/1` | — |
| Crear | POST | `crearX(datos)` | `/recepcion` | objeto completo (sin id) |
| Actualizar (parcial) | PATCH | `actualizarX(id, datos)` | `/recepcion/1` | solo campos cambiados |
| Actualizar (completo) | PUT | `reemplazarX(id, datos)` | `/recepcion/1` | objeto completo |
| Borrar | DELETE | `borrarX(id)` | `/recepcion/1` | — |

> En este proyecto se usa **PATCH** para modificar (actualización parcial). `POST` no lleva id; `PATCH`/`PUT`/`DELETE` sí llevan el id en la URL.

**CRUD completo de ejemplo (un solo componente, listo para adaptar):**

```jsx
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ServicioRecepcion from "../Servicio/ServicioRecepcion";

const VACIO = { fecha: "", proveedor: "", producto: "" };

export default function CrudRecepcion() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null);

  // READ (listar)
  const cargar = () => {
    ServicioRecepcion.getAll()
      .then((res) => setLista(Array.isArray(res.data) ? res.data : []))
      .catch((e) => console.error(e));
  };

  useEffect(() => { cargar(); }, []); // una sola vez

  // onChange controlado
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // CREATE o UPDATE según editandoId
  const guardar = (e) => {
    e.preventDefault();
    if (!form.proveedor.trim()) {
      Swal.fire("Falta el proveedor", "", "warning");
      return;
    }

    const peticion = editandoId
      ? ServicioRecepcion.actualisarcampos(editandoId, form) // PATCH
      : ServicioRecepcion.crearRecepcion(form);              // POST

    peticion
      .then(() => {
        Swal.fire("Guardado", "", "success");
        setForm(VACIO);
        setEditandoId(null);
        cargar();                       // recargar lista desde la API
      })
      .catch((err) => Swal.fire("Error", String(err), "error"));
  };

  // Pasar a modo edición
  const editar = (item) => {
    setForm(item);                      // o solo los campos que editas
    setEditandoId(item.id);
  };

  // DELETE
  const borrar = (id) => {
    Swal.fire({
      title: "¿Estás seguro?", icon: "warning",
      showCancelButton: true, confirmButtonText: "Sí, borrar",
    }).then((r) => {
      if (!r.isConfirmed) return;
      ServicioRecepcion.eliminarRecepcion(id)
        .then(() => {
          setLista((prev) => prev.filter((x) => x.id !== id)); // quitar del estado
          Swal.fire("Eliminado", "", "success");
        })
        .catch(() => Swal.fire("Error", "No se pudo borrar", "error"));
    });
  };

  return (
    <>
      <form onSubmit={guardar}>
        <input name="fecha" type="date" value={form.fecha} onChange={handleChange} />
        <input name="proveedor" type="text" value={form.proveedor} onChange={handleChange} />
        <input name="producto" type="text" value={form.producto} onChange={handleChange} />
        <button type="submit">{editandoId ? "Actualizar" : "Crear"}</button>
        {editandoId && (
          <button type="button" onClick={() => { setForm(VACIO); setEditandoId(null); }}>
            Cancelar
          </button>
        )}
      </form>

      {lista.length === 0 ? (
        <p>No hay elementos aún</p>
      ) : (
        <table>
          <thead>
            <tr><th>ID</th><th>Proveedor</th><th>Producto</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {lista.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.proveedor}</td>
                <td>{item.producto}</td>
                <td>
                  <button onClick={() => editar(item)}>Editar</button>
                  <button onClick={() => borrar(item.id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
```

**Dos formas de actualizar la lista tras un cambio (elige una):**

1. **Recargar desde la API** (`cargar()`): más simple y siempre sincronizado. Es la que usa `App.jsx` (`volveracargardespacho`).
2. **Actualizar el estado local** con `setLista`:
   - Crear: `setLista([...lista, res.data])`
   - Editar: `setLista(lista.map((x) => x.id === id ? { ...x, ...datos } : x))`
   - Borrar: `setLista(lista.filter((x) => x.id !== id))`

   > Si el backend devuelve el objeto creado/actualizado en `res.data`, puedes usar el estado local; si no, recarga.

**Errores típicos en CRUD:**

- `PATCH` sin id → 404. El id va en la URL: `/recepcion/1`.
- `POST` con id incluido → json-server puede sobrescribir; mejor no enviar `id` al crear.
- Comparar ids con `===` cuando uno es string y otro número → usa `String(a) === String(b)`.
- No refrescar la lista tras crear/borrar → parece que "no funciona".
- `editandoId` que no se limpia → se sigue actualizando en vez de crear.

### 5.9 Subformulario / carrito temporal (`Despacho.jsx`)

- `carritotemp` es un array en estado (`useState([])`).
- Añadir con spread: `setcarritotemp([...carritotemp, subformulario])`.
- Al guardar el principal, se mete el carrito dentro del objeto: `{ ...formulario, forpeso: carritotemp }`.
- Vaciar: `setcarritotemp([])`.
- Validar antes de añadir y antes de guardar (`carritotemp.length === 0` → aviso).
- Cálculos automáticos en `onChange`:
  - `pesoneto = pesobruto - pesotara` (con `parseFloat` y `toFixed(2)` / `|| 0`).
  - `pesoliquido = pesobruto - pesoneto`.
  - Sumar con `"+"`: `sumarquintales.split("+")` y acumular con `parseFloat`.
- Renderizar carrito con `.map((item, index) => <tr key={index}>...)`.

### 5.10 Generar PDF (resumen)

1. `ListadoRecepcionAdmin` pasa `iditem` y `listarecepcion` a `GenerarPdfElemento`.
2. `GenerarPdfElemento` busca el elemento (`find`) y devuelve `<Document><Page>...`.
3. `pdf(<Componente .../>).toBlob().then(blob => { crear <a> con URL y click; revocar URL })`.

---

## 6. Cosas que NO olvidar (checklist de examen)

- [ ] Importar React/hooks que use: `import { useState, useEffect } from "react"`.
- [ ] Importar `Swal from "sweetalert2"`, `axios`, `Link/Navigate`, etc. **Arriba del archivo**.
- [ ] `e.preventDefault()` en todo `onSubmit`.
- [ ] `name` del input = clave del estado; usar `value` + `onChange` (controlado).
- [ ] Al actualizar estado objeto: **usar spread `...formulario`** y `[name]: value`.
- [ ] `respuesta.data` para leer la respuesta de Axios.
- [ ] `useEffect` con `[]` si quieres que cargue una sola vez (si no, bucle infinito).
- [ ] No llamar a `setState`/función de recarga en el render (solo en `useEffect` o eventos).
- [ ] `key` única en cada `.map`.
- [ ] Inicializar arrays en `[]` y validar `Array.isArray` si puede fallar.
- [ ] Condicional con ternario (`cond ? <A/> : <B/>`) o `&&`.
- [ ] `<button type="button">` si NO es submit (p. ej. añadir al carrito); `<button type="submit">` para guardar form.
- [ ] Rutas `<Route path="/x">` iguales a `<Link to="/x">`.
- [ ] `baseURL` y endpoints igual a `npm run db` y al JSON.
- [ ] `BrowserRouter` en `main.jsx` envolviendo `<App/>`.
- [ ] Al crear/borrar/modificar: refrescar la lista (recargar estado) para que se vea el cambio.
- [ ] `export default` del componente coincide al importar.
- [ ] Revisar `npm run lint` antes de entregar (errores de variables sin usar, imports, etc.).
- [ ] En `package.json` de json-server: script `db` con `--watch public/comercialnievesdb.json --port 3001`.
- [ ] Comprobar que el puerto del front y del db no chocan.

---

## 7. Errores comunes y cómo resolverlos

| Síntoma | Causa probable | Solución |
|---|---|---|
| Tabla vacía / "No hay elementos" | json-server apagado o URL mal | Ejecutar `npm run db`, revisar `baseURL` y endpoint |
| Error `Cannot read properties of undefined (reading 'map')` | Estado no inicializado o respuesta no es array | `useState([])` y `Array.isArray(respuesta.data)` |
| Bucle infinito de peticiones | `useEffect` sin `[]` o `setState` en render | Añadir `[]` / usar `useCallback` |
| La página se recarga al guardar | Falta `e.preventDefault()` | Añadirlo al inicio del `onSubmit` |
| Datos no se actuan al editar | `PATCH` sin id o id como texto/número | `String(item.id) === String(id)`, revisar URL |
| `404` en el POST/PATCH | Endpoint no existe en el JSON | Nombre exacto (`/recepcion`, `/despacho`, `/comprobantes`) |
| Swal aparece dos veces | `StrictMode` en desarrollo / `useEffect` doble | Normal en dev por StrictMode; revisar deps del efecto |
| El form no deja escribir | Input con `value` pero sin `onChange` | Añadir `onChange` |
| Cambio un campo y desaparecen los demás | No se usó spread | `setForm({ ...form, [name]: value })` |
| Error de rutas (`No routes matched`) | `<Link to>` distinto a `<Route path>` | Igualar exactamente |
| Al importar servicio falla | Nombre mal escrito (`http-servelet.js`) | Revisar mayúsculas/guiones del archivo |
| PDF no descarga | No se revocó o `pdf` falla | Revisar `GenerarPdfElemento` y `.catch` |

---

## 8. Receta rápida: "me piden implementar X, hago Y"

- **Nuevo listado:** estado `useState([])` + `useEffect` GET `[]` + `lista.length===0 ? <p>` : `<table map key>`.
- **Nuevo formulario:** estado objeto + `handleChange` spread/`[name]` + `onSubmit` con `preventDefault` + servicio POST + limpiar + recargar.
- **Nueva ruta:** `<Route path="/x" element={<Comp/>} />` en `App.jsx` + `<Link to="/x">` en `Panel.jsx`.
- **Nuevo servicio:** clase con métodos `get/post/patch/delete` usando `http` + `export default new ServicioX()`.
- **Nuevo campo en el form:** añadirlo al estado inicial, al `<input name="...">`, y al objeto que se envía.
- **Editar un elemento:** `Swal.fire({ html, preConfirm })` → `ServicioX.actualizarX(id, datos)` → actualizar estado (map o recargar).
- **Borrar un elemento:** `Swal.fire` confirm → `ServicioX.borrarX(id)` → `setLista(lista.filter(x => x.id !== id))`.
- **Nuevo endpoint:** añadir colección al `public/comercialnievesdb.json` y crear su servicio.

---

## 9. Chuleta de sintaxis React

```jsx
// Variables/expresiones en JSX
<h1>{nombre}</h1>
<p>{lista.length}</p>
<p>{precio.toFixed(2)}</p>

// Condicional
{cond ? <A /> : <B />}
{cond && <A />}

// Lista
{lista.map((item, index) => <li key={item.id}>{item.nombre}</li>)}

// Props
function Card({ titulo, children }) { return <div>{titulo}{children}</div>; }

// Evento
<button onClick={() => borrar(item.id)}>Borrar</button>
<input onChange={handleChange} />

// Async/await
async function cargar() {
  try {
    const res = await ServicioRecepcion.getAll();
    setlistadorecepcion(res.data);
  } catch (e) {
    console.error(e);
  }
}
```

> **Regla de oro:** el código del profesor es la base; lo único que cambia suelen ser
> nombres de campos, endpoints y componentes. Copia su estructura, respeta los nombres
> exactos y usa los patrones de arriba.
