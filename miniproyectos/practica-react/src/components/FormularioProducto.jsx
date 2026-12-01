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
          onChange={(e) => setNombre(e.target.value)}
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
