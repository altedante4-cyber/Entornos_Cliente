#!/bin/bash

set -e

echo "🚀 Creando proyecto de React con Vite (sin preguntas interactivas)..."
npm create vite@latest practica-react -- --template react --no-interactive

echo "📂 Entrando a la carpeta del proyecto..."
cd practica-react

echo "📦 Instalando dependencias..."
npm install
npm install axios json-server

echo "🧹 Limpiando archivos innecesarios de Vite..."
rm -f src/App.css
rm -f src/assets/react.svg
rm -f public/vite.svg

echo "🗄️ Creando db.json..."
cat << 'EOF' > db.json
{
  "productos": [
    { "id": "1", "nombre": "Laptop Gamer", "precio": 1200, "categoria": "Tecnología" },
    { "id": "2", "nombre": "Teclado Mecánico", "precio": 80, "categoria": "Tecnología" },
    { "id": "3", "nombre": "Silla Ergonómica", "precio": 250, "categoria": "Muebles" },
    { "id": "4", "nombre": "Monitor 24\"", "precio": 180, "categoria": "Tecnología" },
    { "id": "5", "nombre": "Escritorio Minimalista", "precio": 150, "categoria": "Muebles" }
  ]
}
EOF

echo "📁 Creando carpetas src/components y src/services..."
mkdir -p src/components
mkdir -p src/services

echo "🔌 Creando el servicio de Axios..."
cat << 'EOF' > src/services/productosService.js
import axios from 'axios';

const API_URL = 'http://localhost:3001/productos';

export const getProductos = () => axios.get(API_URL);
export const crearProducto = (producto) => axios.post(API_URL, producto);
EOF

echo "🎨 Creando estilos en src/index.css..."
cat << 'EOF' > src/index.css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: system-ui, -apple-system, sans-serif;
}

body {
  background-color: #f4f6f8;
  color: #333;
  padding: 2rem;
}

.contenedor {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #1a202c;
}

.tarjeta-seccion {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 1.5rem;
}

h2 {
  margin-bottom: 1rem;
  font-size: 1.25rem;
  border-bottom: 2px solid #edf2f7;
  padding-bottom: 0.5rem;
}

form, .filtros {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

input, select, button {
  padding: 0.6rem;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  font-size: 1rem;
}

input, select {
  flex: 1;
  min-width: 150px;
}

button {
  background-color: #3182ce;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background-color: #2b6cb0;
}

.grid-productos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.card-producto {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 1rem;
  background-color: #fafafa;
}

.card-producto h3 {
  margin-bottom: 0.5rem;
  color: #2d3748;
}

.badge {
  display: inline-block;
  background-color: #ebf8ff;
  color: #2b6cb0;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-top: 0.5rem;
}
EOF

echo "🧩 Creando componentes..."

cat << 'EOF' > src/components/FormularioProducto.jsx
import { useState } from 'react';
import { crearProducto } from '../services/productosService';

export default function FormularioProducto({ alAgregar }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('Tecnología');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !precio) return;

    const nuevo = { nombre, precio: Number(precio), categoria };

    crearProducto(nuevo)
      .then((res) => {
        alAgregar(res.data);
        setNombre('');
        setPrecio('');
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="tarjeta-seccion">
      <h2>Agregar Producto</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre.nombre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="Tecnología">Tecnología</option>
          <option value="Muebles">Muebles</option>
        </select>
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/FiltroProductos.jsx
export default function FiltroProductos({ busqueda, setBusqueda, categoriaFiltro, setCategoriaFiltro }) {
  return (
    <div className="tarjeta-seccion">
      <h2>Filtrar</h2>
      <div className="filtros">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select value={categoriaFiltro} onChange={(e) => setCategoriaFiltro(e.target.value)}>
          <option value="Todas">Todas las categorías</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Muebles">Muebles</option>
        </select>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/ListaProductos.jsx
export default function ListaProductos({ productos }) {
  return (
    <div className="tarjeta-seccion">
      <h2>Catálogo ({productos.length})</h2>
      <div className="grid-productos">
        {productos.map((prod) => {
          <div className="card-producto">
            <h3>{prod.nombre}</h3>
            <p>${prod.precio}</p>
            <span className="badge">{prod.categoria}</span>
          </div>
        })}
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/App.jsx
import { useState, useEffect } from 'react';
import { getProductos } from './services/productosService';
import FormularioProducto from './components/FormularioProducto';
import FiltroProductos from './components/FiltroProductos';
import ListaProductos from './components/ListaProductos';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');

  useEffect(() => {
    getProductos()
      .then((res) => setProductos(res.data))
      .catch((err) => console.error(err));
  }, []);

  const agregarALista = (nuevoProducto) => {
    // TODO: Actualizar el estado 'productos' agregando el nuevoProducto
  };

  // TODO: Aplicar el filtro por 'busqueda' y 'categoriaFiltro' antes de pasarlo a ListaProductos
  const productosFiltrados = productos;

  return (
    <div className="contenedor">
      <h1>Gestión de Inventario</h1>
      <FormularioProducto alAgregar={agregarALista} />
      <FiltroProductos
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        categoriaFiltro={categoriaFiltro}
        setCategoriaFiltro={setCategoriaFiltro}
      />
      <ListaProductos productos={productosFiltrados} />
    </div>
  );
}
EOF

echo "✅ ¡Todo listo y configurado!"
echo "--------------------------------------------------"
echo "1. Entra a la carpeta: cd practica-react"
echo "2. Terminal 1 (API): npx json-server --watch db.json -p 3001"
echo "3. Terminal 2 (App): npm run dev"
echo "--------------------------------------------------"
