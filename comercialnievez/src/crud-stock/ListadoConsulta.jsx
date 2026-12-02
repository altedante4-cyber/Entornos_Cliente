import React, { useEffect } from "react";
import Swal from "sweetalert2";

export default function ListadoConsulta({ iddespacho, despacho, onCerrar }) {
  const sacardespacho = despacho.filter((e) => e.id === iddespacho);

  useEffect(() => {
    // Si no hay ID seleccionado, no hacemos nada
    if (!iddespacho) return;

    // Construimos el HTML según si encontró datos o no
    const contenidoHtml =
      sacardespacho.length === 0
        ? `<p>No hay ningún elemento cargado</p>`
        : sacardespacho
            .map(
              (item) => `
              <div>
                <p><strong>Cliente:</strong> ${item.cliente}</p>
                <p><strong>Fecha:</strong> ${item.fecha}</p>
                <p><strong>Marca:</strong> ${item.marca}</p>
              </div>
            `
            )
            .join("");

    // Disparamos la alerta
    Swal.fire({
      title: "Detalle del Despacho",
      html: contenidoHtml,
      icon: "info",
      confirmButtonText: "Cerrar",
    }).then(() => {
      // Importante: avisamos al componente padre que se cerró la alerta
      if (onCerrar) onCerrar();
    });
  }, [iddespacho]); // Se ejecuta cada vez que cambia el iddespacho

  // El componente ya no necesita renderizar nada en pantalla porque Swal se encarga de todo
  return null;
}