import React from "react";
import { useParams, Link } from "react-router";

export default function DetalleProducto({ listaproductos }) {
  const { id } = useParams();

  const elemento = listaproductos.find((p) => String(p.id) === id);

  return (
    <>
      {elemento ? (
        <div>
          <h3>{elemento.nombre}</h3>
        </div>
      ) : (
        <p>No hay detalles sobre ese elemento</p>
      )}

      <Link to="/">Volver</Link>
    </>
  );
}
