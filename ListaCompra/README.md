# 📘 Apuntes de examen — Lista de la Compra (React)

> Guía práctica basada en ESTE proyecto (ListaCompra) + todo lo que suele caer:
> rutas, formularios, `useEffect`, CRUD, Axios, y sobre todo **métodos de array**
> (`map`, `filter`, `find`, `reduce`…) y los fallos más comunes.

---

## 0. Arrancar el proyecto

```bash
npm install          # instalar dependencias (una vez)
npm run dev          # Vite (normalmente http://localhost:5173)
```

**API falsa (json-server):** este proyecto **NO tiene script `db`** en `package.json`.
Hay que levantarlo a mano en otra terminal:

```bash
npx json-server public/productos.json --port 3000
```

- `public/productos.json` tiene la colección `productos` con campos:
  `id`, `nombre`, `descripcion`, `cantidad`, `estado` (`"pendiente"` / `"hecho"`).
- La `baseURL` del proyecto es `http://localhost:3000` (`Service/http-servlet.js`),
  por eso el puerto **3000** es obligatorio.
- Endpoints: `GET/POST /productos`, `GET/PATCH/DELETE /productos/:id`.

Scripts (`package.json`):

| Script | Comando | Para qué |
|---|---|---|
| `npm run dev` | `vite` | desarrollo |
| `npm run build` | `vite build` | build producción |
| `npm run preview` | `vite preview` | ver el build |
| `npm run lint` | `oxlint` | detectar errores |

> ⚠️ Si no arrancas json-server o usas otro puerto, `GET /productos` falla y salta
> el `alert("se ha producido un error")`.

---

## 1. Dependencias y estructura

| Dependencia | Versión | Uso aquí |
|---|---|---|
| `react` / `react-dom` | ^19.3.1 | base (`createRoot`, JSX, hooks) |
| `react-router` + `react-router-dom` | ^8 / ^7 | rutas (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`) |
| `axios` | ^1.22.0 | peticiones HTTP |
| `json-server` | 1.0.0-beta.15 | API REST desde JSON |
| `vite` | ^8.4.3 | dev server / build |
| `oxlint` | ^1.97.0 | linter |

> **OJO con los imports en este proyecto:** los componentes importan de **`"react-router"`**
> (no `"react-router-dom"`): `import { useParams, Link } from "react-router"`.
> En el código del profesor, fíjate de qué paquete importa y usa el mismo.

```
src/
├── main.jsx                          # createRoot + <BrowserRouter><App/></BrowserRouter>
├── App.jsx                           # estado global + <Routes>
├── Componentes/
│   ├── ItemProducto.jsx              # cabecera: total y pendientes (derivados)
│   ├── FormularioProducto.jsx        # form controlado + POST + navigate
│   ├── ListaProductos.jsx            # lista + checkbox (PATCH) + borrar (DELETE) + Link
│   ├── DetalleProducto.jsx           # useParams + find + Link volver
│   ├── AdminListaCompra.jsx          # tabla simple (NO se usa en App, está sin conectar)
│   └── Service/
│       ├── http-servlet.js           # axios.create({ baseURL: "http://localhost:3000" })
│       └── AgregarProducto.js        # listarProducto / agregarProducto / eliminarProducto / actualisarproducto
public/
└── productos.json                    # { "productos": [ ... ] }
```

> ⚠️ El archivo es `http-servlet.js` y el servicio `AgregarProducto.js`. Respeta las rutas
> exactas (mayúsculas, guiones, carpeta `Service/`).

---

## 2. Qué mirar SIEMPRE al recibir el código del profesor

1. `package.json` → dependencias y scripts (¿hay script `db`? ¿qué puerto?).
2. `main.jsx` → `<BrowserRouter>` envolviendo `<App/>` y de qué paquete se importa.
3. `Service/http-*.js` → **puerto/baseURL**.
4. `Service/*.js` → métodos y **endpoints** (`/productos`).
5. `public/*.json` → nombre de la colección y de los campos exactos.
6. `App.jsx` → estado compartido, rutas y props que se pasan.
7. Formularios → `name` del input = clave del estado (`nombre`, `descripcion`, `cantidad`).
8. `<Route path>` = `<Link to>` = `navigate("...")`.

---

## 3. Particularidades de este proyecto

- **Estado global en `App.jsx`**: `const [listaproductos, setlistaproductos] = useState([])`.
- Se carga una vez con `useEffect(() => { AgregarProducto.listarProducto()... }, [])`.
- Se pasa a los hijos por props:
  - `<ItemProducto listaproductositem={listaproductos} />`
  - `<ListaProductos listaproductos={...} setproductos={...} onActualisar={actulisarListarCompra} />`
  - `<DetalleProducto listaproductos={listaproductos} />`
- **Valores derivados** en `ItemProducto.jsx` (no son estado, se calculan en cada render):

```jsx
const totalproducto = listaproductositem.length;
const totalpendientes = listaproductositem.filter((item) => item.estado === "pendiente");
// se muestran: totalproducto y totalpendientes.length
```

- El servicio usa **PATCH** para cambiar el estado:

```js
actualisarproducto(idproducto, campoactualisar) {
  return http.patch(`/productos/${idproducto}`, campoactualisar);
}
// se llama: AgregarProducto.actualisarproducto(item.id, { estado: "hecho" })
```

- Los componentes usan **`alert(...)`** (no SweetAlert2 en este proyecto).
- `AdminListaCompra.jsx` existe pero **no está importado** en `App.jsx`.

---

## 4. Implementación de cada dependencia (con código de este proyecto)

### 4.1 React + ReactDOM (`main.jsx`)

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

### 4.2 React Router

**Rutas (`App.jsx`):**

```jsx
import { Route, Routes } from "react-router";
import FormularioProducto from "./Componentes/FormularioProducto";
import ListaProductos from "./Componentes/ListaProductos";
import DetalleProducto from "./Componentes/DetalleProducto";

<Routes>
  <Route path="/" element={<FormularioProducto onActualisar={actulisarListarCompra} />} />
  <Route path="/listarelementos" element={
    <ListaProductos
      listaproductos={listaproductos}
      setproductos={setlistaproductos}
      onActualisar={actulisarListarCompra}
    />
  } />
  <Route path="/detalles/:id" element={<DetalleProducto listaproductos={listaproductos} />} />
</Routes>
```

**`useNavigate` (`FormularioProducto.jsx`):**

```jsx
import { useNavigate } from "react-router";

const navigate = useNavigate();

AgregarProducto.agregarProducto(formulario)
  .then(() => {
    if (onActualisar) onActualisar();   // recargar lista
    navigate("/listarelementos");       // navegar por código
    alert("se ha agregado correctamente");
  })
  .catch(() => alert("no se ha podido agregar correctamente"));
```

**`useParams` + `find` (`DetalleProducto.jsx`):**

```jsx
import { useParams, Link } from "react-router";

export default function DetalleProducto({ listaproductos }) {
  const { id } = useParams();                                   // string
  const elemento = listaproductos.find((p) => String(p.id) === id);

  return (
    <>
      {elemento ? (
        <div>
          <h3>{elemento.nombre}</h3>
          <p>{elemento.descripcion}</p>
          <p>{elemento.cantidad}</p>
          <p>{elemento.estado}</p>
        </div>
      ) : (
        <p>No hay detalles sobre ese elemento</p>
      )}
      <Link to="/">Cerrar</Link>
    </>
  );
}
```

**`Link` (`ListaProductos.jsx`):**

```jsx
<Link to={`/detalles/${item.id}`}>
  <button type="button">Detalles</button>
</Link>
```

- `<Link>` navega sin recargar; **`errores de id`**: `useParams` da string → compara con `String(p.id) === id`.
- `<Navigate to="/x" replace />` para redirección (no está usado aquí, pero puede caer).
- `navigate(-1)` vuelve atrás; `navigate("/x", { replace: true })` no deja historial.

### 4.3 Axios + servicios

`Service/http-servlet.js`:

```js
import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:3000"
});

export default http;
```

`Service/AgregarProducto.js`:

```js
import http from './http-servlet'

class AgregarProducto {
  listarProducto() { return http.get("/productos") }
  agregarProducto(producto) { return http.post("/productos", producto) }
  eliminarProducto(idelemento) { return http.delete(`/productos/${idelemento}`) }
  actualisarproducto(idproducto, campoactualisar) {
    return http.patch(`/productos/${idproducto}`, campoactualisar);
  }
}

export default new AgregarProducto()
```

Reglas clave:
- `get/post/put/patch/delete` devuelven **Promise**; los datos están en **`respuesta.data`**.
- `POST` sin id; `PATCH/PUT/DELETE` con id en la URL.
- `patch(id, { estado:"hecho" })` actualiza **solo** ese campo.
- `baseURL` = puerto de json-server (`3000` aquí; `3001` en el otro proyecto).

### 4.4 json-server

```bash
npx json-server public/productos.json --port 3000
```

Con `public/productos.json`:

```json
{
  "productos": [
    { "id": 1, "nombre": "chia", "descripcion": "muy buen", "cantidad": "20", "estado": "pendiente" }
  ]
}
```

- Rutas automáticas: `GET /productos`, `GET /productos/1`, `POST /productos`,
  `PATCH /productos/1`, `PUT /productos/1`, `DELETE /productos/1`.
- `id` lo genera solo json-server.
- Los nombres de campos deben coincidir exactamente con los del JSON.

---

## 5. Patrones React (recetas)

### 5.1 Estado + `useEffect`

```jsx
const [listaproductos, setlistaproductos] = useState([]);

function actulisarListarCompra() {
  AgregarProducto.listarProducto()
    .then((respuesta) => setlistaproductos(respuesta.data))
    .catch(() => alert("se ha producido un error"));
}

useEffect(() => {
  AgregarProducto.listarProducto()
    .then((respuesta) => setlistaproductos(respuesta.data))
    .catch(() => alert("se ha producido un error"));
}, []);   // [] => solo al montar
```

- **`[]`** → una vez al montar. Sin `[]` → en cada render → **bucle infinito**.
- **No** hagas `setState` en el cuerpo del render; solo en `useEffect` o eventos.
- `StrictMode` ejecuta el efecto 2 veces en desarrollo (normal).
- Patrón async seguro (no `useEffect(async ...)`):

```jsx
useEffect(() => {
  const cargar = async () => {
    try {
      const res = await AgregarProducto.listarProducto();
      setlistaproductos(res.data);
    } catch (e) { console.error(e); }
  };
  cargar();
}, []);
```

- Cuando cambia un id → dependencia `[id]`:

```jsx
useEffect(() => {
  if (!id) return;
  // ...cargar usando id...
}, [id]);
```

### 5.2 Formulario controlado

```jsx
const [formulario, setformulario] = useState({ nombre: '', descripcion: '', cantidad: '' });

function agregarproductoFormulario(e) {
  const { name, value } = e.target;
  setformulario({ ...formulario, [name]: value });   // spread + clave dinámica
}

function guardarFormulario(e) {
  e.preventDefault();                                // ⚠️ siempre
  AgregarProducto.agregarProducto(formulario)
    .then(() => {
      if (onActualisar) onActualisar();
      navigate("/listarelementos");
      alert("se ha agregado correctamente");
    })
    .catch(() => alert("no se ha podido agregar correctamente"));
}

<form onSubmit={guardarFormulario}>
  <input name="nombre" value={formulario.nombre} onChange={agregarproductoFormulario} />
  <button type="submit">Enviar</button>
</form>
```

- `name` del input = clave del estado; `value` + `onChange` = controlado.
- Sin `e.preventDefault()` la página se recarga y "parece" que no guarda.
- Sin spread `...formulario` se borran los demás campos.
- Para limpiar: `setformulario({ nombre:"", descripcion:"", cantidad:"" })`.
- Validación: array de errores + `if (...) return`.

### 5.3 Listas, checkbox y borrar (`ListaProductos.jsx`)

```jsx
{listaproductos.length === 0 ? (
  <p className="lista-vacia">no hay elementos aún en la lista de productos</p>
) : (
  <div className="lista-productos">
    {listaproductos.map((item) => (
      <div className="producto" key={item.id}>
        <input
          type="checkbox"
          onChange={() => cambiarestado(item.id, { estado: "hecho" })}
        />
        <h3>{item.nombre}</h3>
        <Link to={`/detalles/${item.id}`}>Detalles</Link>
        <button type="button" onClick={() => eliminarElemento(item.id)}>Borrar</button>
      </div>
    ))}
  </div>
)}
```

```jsx
function eliminarElemento(id) {
  AgregarProducto.eliminarProducto(id)
    .then(() => { if (onActualisar) onActualisar(); alert("se ha eliminado correctamente"); })
    .catch(() => alert("no se ha eliminado elemento fallo"));
}

function cambiarestado(id, cambios) {
  AgregarProducto.actualisarproducto(id, cambios)
    .then(() => { if (onActualisar) onActualisar(); alert("correctamente actualizado"); })
    .catch(() => alert("ha ocurrido un error al actualizar"));
}
```

- `key={item.id}` obligatoria en `.map`.
- Tras POST/PATCH/DELETE se llama `onActualisar()` para refrescar desde la API.
- Alternativa sin recargar: actualizar estado local:
  - borrar: `setproductos(productos.filter((p) => p.id !== id))`
  - editar: `setproductos(productos.map((p) => p.id === id ? { ...p, ...cambios } : p))`
  - crear: `setproductos([...productos, res.data])`

### 5.4 CRUD completo (mapeo HTTP)

| Operación | Verbo | Método servicio aquí | URL | Body |
|---|---|---|---|---|
| Listar | GET | `listarProducto()` | `/productos` | — |
| Crear | POST | `agregarProducto(datos)` | `/productos` | objeto (sin id) |
| Actualizar parcial | PATCH | `actualisarproducto(id, campos)` | `/productos/:id` | solo lo que cambia |
| Actualizar completo | PUT | — | `/productos/:id` | objeto entero |
| Borrar | DELETE | `eliminarProducto(id)` | `/productos/:id` | — |

---

## 6. ⭐ Métodos de array — `map` y `reduce` (donde más falla la gente)

### 6.1 `map` — transformar / pintar listas

`map` recorre el array y **devuelve un array nuevo** de la misma longitud.

```js
const nombres = productos.map((p) => p.nombre);              // ['chia', ...]
const tarjetas = productos.map((p) => <li key={p.id}>{p.nombre}</li>);
```

**Fallos más comunes con `map` (memorizar):**

| Error | Qué pasa | Correcto |
|---|---|---|
| `lista.map(x => { x.nombre })` | Devuelve `[undefined, ...]` | `lista.map(x => x.nombre)` o `x => { return x.nombre }` |
| Olvidar `return` con llaves `{}` | Array de `undefined` | Usa paréntesis `(` o `return` |
| No poner `key` en JSX | Aviso y re-renders raros | `key={item.id}` (o `key={index}` si no hay id) |
| Esperar que `map` modifique el original | El array original no cambia | `const nuevo = lista.map(...)` |
| Usar `forEach` creyendo que devuelve array | `forEach` devuelve `undefined` | Para pintar/transformar usa `map` |
| `lista.map` cuando `lista` es `undefined` | `Cannot read properties of undefined` | `useState([])` y `(lista || []).map(...)` |
| Multiplicar con `return` en una línea y `{}` | Sintaxis rara | flecha sin llaves: `x => x * 2` |
| Pintar un objeto directo `{item}` | Error "Objects are not valid as React child" | `{item.nombre}`, `{JSON.stringify(item)}` |
| `cond && <X/>` con número `0` | Pinta `0` | `cond ? <X/> : null` |
| Usar `index` como `key` al borrar/reordenar | Bugs visuales | usa `item.id` |

**`map` con índice:**

```js
productos.map((item, index) => <tr key={item.id}><td>{index + 1}</td><td>{item.nombre}</td></tr>)
```

**`map` + `filter` (SIEMPRE filtra antes de mapear si aplica):**

```js
const pendientes = productos.filter((p) => p.estado === "pendiente");
const nombresPendientes = pendientes.map((p) => p.nombre);
```

**`map` anidado (sub-arrays):**

```jsx
{pedidos.map((pedido) => (
  <div key={pedido.id}>
    <h3>{pedido.cliente}</h3>
    {pedido.productos.map((p) => <p key={p.id}>{p.nombre}</p>)}
  </div>
))}
```

**Devolver JSX desde `map` con llaves (necesita `return`):**

```jsx
{lista.map((item) => {
  return <li key={item.id}>{item.nombre}</li>;
})}
```

### 6.2 `reduce` — reducir todo el array a UN valor

Sintaxis:

```js
array.reduce((acumulador, elemento, indice, array) => {
  return nuevoAcumulador;
}, valorInicial);
```

**Siempre pasa `valorInicial`** (0, "", [], {}, etc.). Si no lo pasas, el primer elemento se usa como acumulador y falla en arrays vacíos o cuando esperas un tipo concreto.

**Ejemplos imprescindibles:**

```js
// 1) Sumar números
[1, 2, 3, 4].reduce((acc, n) => acc + n, 0);                 // 10

// 2) Sumar una propiedad (cantidades)
productos.reduce((acc, p) => acc + Number(p.cantidad), 0);    // Number() por si son strings

// 3) Contar cuántos cumplen una condición (pendientes)
productos.reduce((acc, p) => p.estado === "pendiente" ? acc + 1 : acc, 0);

// 4) Sumar solo los que cumplen (equivale a filter + sum)
productos.reduce((acc, p) => p.estado === "pendiente" ? acc + Number(p.cantidad) : acc, 0);

// 5) Agrupar por una propiedad → objeto { pendiente: [...], hecho: [...] }
productos.reduce((acc, p) => {
  (acc[p.estado] = acc[p.estado] || []).push(p);
  return acc;
}, {});

// 6) Convertir array en objeto indexado por id → { 1: {...}, 2: {...} }
productos.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

// 7) Máximo / mínimo
[3, 9, 2].reduce((max, n) => (n > max ? n : max), -Infinity); // 9
[3, 9, 2].reduce((min, n) => (n < min ? n : min), Infinity);  // 2

// 8) Aplanar / unir textos
["a", "b", "c"].reduce((acc, s) => acc + s, "");              // "abc"

// 9) Total de un carrito (precio * cantidad)
carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
```

> **`filter` + `reduce`** es el combo más útil:
> `productos.filter(p => p.estado === "pendiente").reduce((acc, p) => acc + Number(p.cantidad), 0)`

**Fallos comunes con `reduce`:**

| Error | Qué pasa | Solución |
|---|---|---|
| No devolver el acumulador | Da `undefined` | `return acc;` en cada vuelta |
| No poner valor inicial | Rompe en vacío / tipos raros | Pasa `0`, `[]`, `{}` según toque |
| Mutar `acc` y no devolverlo | Se pierde | `return acc` siempre |
| `acc.push(item)` esperando array | `push` devuelve el largo | `return [...acc, item]` o `acc.push(item); return acc;` |
| Sumar strings con números | Concatenación `"0" + 1 = "01"` | `Number(x)` / `parseFloat(x)` |
| Usar `reduce` para algo que es `map`/`filter` | Código ilegible | Si solo transformas → `map`; si filtras → `filter` |

### 6.3 `filter`, `find`, `some`, `every`, `includes`

```js
// filter → array con los que cumplen
const pendientes = productos.filter((p) => p.estado === "pendiente");
const baratos = productos.filter((p) => Number(p.precio) < 10);

// find → primer elemento que cumple (o undefined)
const uno = productos.find((p) => p.id === id);
const unoStr = productos.find((p) => String(p.id) === id);   // si id llega como string (useParams)

// some → true si AL MENOS UNO cumple
const hayPendientes = productos.some((p) => p.estado === "pendiente");

// every → true si TODOS cumplen
const todosHechos = productos.every((p) => p.estado === "hecho");

// includes → true si el array contiene ese valor (valores simples)
[1, 2, 3].includes(2);            // true
"hola mundo".includes("mundo");   // true
```

| Método | Devuelve | Para qué |
|---|---|---|
| `map` | array nuevo (misma longitud) | transformar / pintar |
| `filter` | array nuevo (más corto) | quedarse con los que cumplen |
| `find` | el elemento o `undefined` | buscar UNO |
| `reduce` | un único valor (número, objeto, array…) | sumar, contar, agrupar |
| `forEach` | `undefined` | solo ejecutar algo por cada uno (no devuelve array) |
| `some` / `every` | boolean | comprobaciones |
| `sort` | **muta** el array | ordenar (copia antes: `[...lista].sort(...)`) |

> **OJO con `sort`**: modifica el array original y ordena como texto por defecto.
> Para números: `[...lista].sort((a, b) => a - b)`.

### 6.4 Inmutabilidad y spread (lo que más se olvida)

```js
// Añadir a un array
setLista([...lista, nuevo]);

// Quitar (filter)
setLista(lista.filter((x) => x.id !== id));

// Modificar un elemento (map + spread)
setLista(lista.map((x) => x.id === id ? { ...x, estado: "hecho" } : x));

// Actualizar un objeto de estado (spread + clave dinámica)
setForm({ ...form, [name]: value });
```

- **Nunca** hagas `lista.push(x)` sobre estado (no re-renderiza).
- **Nunca** hagas `form.nombre = value` (muta; React no se entera).

### 6.5 Otros métodos útiles de array/string/número

```js
// Array
array.length
array.join(" / ")                       // unir a texto
array.flat()                            // aplanar 1 nivel
array.reverse()                         // muta
const copia = [...array]                // copia superficial
Object.keys(obj) / Object.values(obj) / Object.entries(obj)
```

```js
// String
texto.trim()                            // quitar espacios (validaciones)
texto.toLowerCase() / toUpperCase()
texto.split("+")                        // a array
texto.replace(/\D/g, "")                // quitar no dígitos
texto.startsWith("a") / endsWith("z")
`Hola ${nombre}`                        // template literal
```

```js
// Número
Number("20") / parseFloat("20.5") / parseInt("20")
Number.isNaN(n) / isNaN(n)
n.toFixed(2)                            // 2 decimales (string)
Number(x) || 0                          // evitar NaN
```

```js
// Varios
const { nombre, cantidad } = item;      // destructuring objeto
const { name, value } = e.target;       // destructuring evento
const [a, b] = [1, 2];                  // destructuring array
objeto?.propiedad                       // optional chaining (no rompe si null)
dato ?? "por defecto"                   // nullish (solo null/undefined)
dato || "por defecto"                   // también "" y 0
cond ? "si" : "no"                      // ternario
```

---

## 7. Cosas que NO olvidar (checklist)

- [ ] Importar hooks que uses: `import { useState, useEffect } from "react"`.
- [ ] Importar de `"react-router"` como en este proyecto (o del paquete que use el profe).
- [ ] `e.preventDefault()` en todo `onSubmit`.
- [ ] `name` del input = clave del estado; `value` + `onChange` (controlado).
- [ ] Spread al actualizar estado (`...formulario`, `[...lista]`).
- [ ] `respuesta.data` al leer Axios.
- [ ] `useEffect` con `[]` para cargar una sola vez (sin `[]` = bucle).
- [ ] No `setState` en el render.
- [ ] `key` en cada `.map`.
- [ ] Array inicializado en `[]` (y `Array.isArray` si puede fallar).
- [ ] `useParams` devuelve string → `String(id)` al comparar.
- [ ] `useNavigate` dentro del componente; `navigate("/ruta")`.
- [ ] `baseURL` (`3000`) = puerto de json-server.
- [ ] Endpoints = colección del JSON (`/productos`).
- [ ] Refrescar lista tras crear/editar/borrar (`onActualisar()` o `setLista`).
- [ ] `<button type="button">` si no es submit; `type="submit"` para guardar.
- [ ] `map` con llaves necesita `return`.
- [ ] `reduce` siempre con valor inicial y `return acc`.
- [ ] Comparar ids con `String(a) === String(b)`.
- [ ] Probar `npm run lint` al final.

---

## 8. Errores comunes y cómo resolverlos

| Síntoma | Causa probable | Solución |
|---|---|---|
| "no hay elementos aun" siempre | json-server apagado / puerto mal | `npx json-server public/productos.json --port 3000`, revisar baseURL |
| `Cannot read properties of undefined (reading 'map'/'length')` | estado no inicializado | `useState([])` |
| Bucle infinito de peticiones | `useEffect` sin `[]` | añadir `[]` |
| La página se recarga al enviar | falta `e.preventDefault()` | añadirlo en `onSubmit` |
| El form no deja escribir | `value` sin `onChange` | añadir `onChange` |
| Al editar un campo se borran los otros | falta spread | `{ ...form, [name]: value }` |
| `map` pinta `undefined` | `{}` sin `return` | quitar llaves o poner `return` |
| `reduce` da `undefined` | no devuelve `acc` | `return acc` |
| `reduce` concatena en vez de sumar | hay strings | `Number(...)` |
| `useParams` no encuentra el elemento | compara número con string | `String(p.id) === id` |
| Checkbox no refleja estado | falta `checked` | `checked={item.estado === "hecho"}` |
| `Link` no navega / ruta vacía | `to` distinto al `path` | igualar rutas |
| `Cannot find module './http-servlet'` | nombre/ carpeta mal | respetar `Service/http-servlet.js` |
| `AdminListaCompra` devuelve `<p>` como texto | ternario devuelve string | usar JSX `<p>` sin comillas/backticks |

---

## 9. Recetas rápidas "me piden X → hago Y"

- **Listar desde API:** `useState([])` + `useEffect` GET `[]` + `length===0 ? <p>` : `.map(key)`.
- **Crear:** form controlado + `preventDefault` + POST + limpiar + `navigate` + refrescar.
- **Editar campo (checkbox):** `PATCH /productos/:id` con `{ estado:"hecho" }` + refrescar.
- **Borrar:** `DELETE /productos/:id` + refrescar (o `filter` en estado).
- **Detalle por id:** ruta `/detalles/:id` + `useParams` + `find` + `<Link to="/">`.
- **Contadores derivados:** `.length` y `.filter(...).length` (no estado).
- **Total/suma:** `reduce((acc, x) => acc + Number(x.campo), 0)`.
- **Agrupar:** `reduce` a objeto `{ [clave]: [...] }`.
- **Arreglo nuevo sin mutar:** `map`, `filter`, spread `[...]`.
- **Ruta nueva:** `<Route path="/x" element={<Comp/>} />` + `<Link to="/x">` o `navigate("/x")`.

---

## 10. Chuleta de JSX / React

```jsx
// Expresiones
<h1>{nombre}</h1>
<p>{lista.length}</p>
<p>{Number(precio).toFixed(2)}</p>

// Condicional
{cond ? <A /> : <B />}
{cond && <A />}
{cond ? <A /> : null}

// Lista
{lista.map((item) => <li key={item.id}>{item.nombre}</li>)}

// Props + children
function Card({ titulo, children }) { return <div><h2>{titulo}</h2>{children}</div>; }

// Eventos
<button onClick={() => borrar(item.id)}>Borrar</button>
<input onChange={handleChange} />
<form onSubmit={guardar}>...</form>

// Estado
const [valor, setValor] = useState(0);          // número
const [lista, setLista] = useState([]);         // array
const [form, setForm] = useState({ nombre: "" });// objeto

// Efecto
useEffect(() => { /* ... */ }, []);

// Async/await
async function cargar() {
  try {
    const res = await AgregarProducto.listarProducto();
    setLista(res.data);
  } catch (e) { console.error(e); }
}
```

> **Regla de oro:** el código del profesor manda. Copia su estructura, respeta
> nombres exactos de campos/endpoints/paquetes y aplica estos patrones.
