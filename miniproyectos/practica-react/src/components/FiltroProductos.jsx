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
