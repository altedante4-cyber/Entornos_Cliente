import React from "react";
import { useParams, Link } from "react-router";

export default function DetalleProducto({ listaproductos }) {
  const { id } = useParams();

  const elemento = listaproductos.find((p) => String(p.id) === id);

  return (
    <>
      {elemento ? (
        <div className="card detalle">
          <h3>{elemento.nombre}</h3>
          <div className="fila"><span>ID</span><span>{elemento.id}</span></div>
          <div className="fila"><span>Descripcion</span><span>{elemento.descripcion}</span></div>
          <div className="fila"><span>Cantidad</span><span>{elemento.cantidad}</span></div>
          <div className="fila"><span>Estado</span><span>{elemento.estado}</span></div>

        </div>
      ) : (
        <p className="lista-vacia">No hay detalles sobre ese elemento</p>
      )}

      <Link className="cerrar" to="/">Cerrar</Link>
    </>
  );
}
