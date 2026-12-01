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
    setProductos((prod) => [...prod, nuevoProducto]);
  };

  const productosFiltrados = productos.filter((p) => {
    const coincideNombre = p.nombre.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase());
    const coincideCategoria = categoriaFiltro === 'Todas' || p.categoria === categoriaFiltro;
    return coincideNombre && coincideCategoria;
  });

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
