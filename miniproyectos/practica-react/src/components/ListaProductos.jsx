export default function ListaProductos({ productos }) {
  return (
    <div className="tarjeta-seccion">
      <h2>Catálogo ({productos.length})</h2>
      <div className="grid-productos">
        {productos.map((prod) => (
          <div className="card-producto" key={prod.id}>
            <h3>{prod.nombre}</h3>
            <p>${prod.precio}</p>
            <span className="badge">{prod.categoria}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
