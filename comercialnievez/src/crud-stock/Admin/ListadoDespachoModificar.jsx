import React, { useEffect } from "react";
import Swal from "sweetalert2";
import ServicioDespacho from "../../Servicio/ServicioDespacho";

function normalizarForpeso(forpeso) {
  if (!forpeso) return [];
  try {
    const data = typeof forpeso === "string" ? JSON.parse(forpeso) : forpeso;
    if (Array.isArray(data)) return data.filter((v) => v && typeof v === "object");
    if (typeof data === "object") return Object.values(data).filter((v) => v && typeof v === "object");
    return [];
  } catch {
    return [];
  }
}

export default function ListadoDespachoModificar({
  idelementomodificar,
  listadomodificar,
  setlistadomodificar,
  limpiarsetelemento 
}) {
    if (idelementomodificar === null || idelementomodificar === undefined) return;

    const buscarelemento = (listadomodificar || []).filter(
      (p) => p.id === idelementomodificar
    );

    const html =
      buscarelemento.length === 0
        ? `<p>Elemento no encontrado</p>`
        : buscarelemento
            .map(
              (item) => `
      <form class="form-item" data-id="${item.id}">
        <div>
          <label>Nro. de Despacho:</label>
          <input type="text" name="nrodedespacho" value="${item.nrodedespacho || ""}" />
        </div>

        <div>
          <label>Fecha:</label>
          <input type="date" name="fecha" value="${item.fecha || ""}" />
        </div>

        <div>
          <label>Hora:</label>
          <input type="time" name="hora" value="${item.hora || ""}" />
        </div>

        <div>
          <label>Cliente:</label>
          <input type="text" name="cliente" value="${item.cliente || ""}" />
        </div>

        <div>
          <label>Chofer:</label>
          <input type="text" name="chofer" value="${item.chofer || ""}" />
        </div>

        <div>
          <label>Licencia / Brevet:</label>
          <input type="text" name="licenciabrevet" value="${item.licenciabrevet || ""}" />
        </div>

        <div>
          <label>Marca:</label>
          <input type="text" name="marca" value="${item.marca || ""}" />
        </div>

        <div>
          <label>Placa:</label>
          <input type="text" name="placa" value="${item.placa || ""}" />
        </div>

        ${
          normalizarForpeso(item.forpeso).length === 0
            ? `<p> no hay elementos </p>`
            : normalizarForpeso(item.forpeso)
                .map(
                  (sub) => `
          <div class="sub-item">
            <div>
              <label>Destino:</label>
              <input type="text" name="destino" value="${sub.destino || ""}" />
            </div>

            <h3>Pesos (Opcional)</h3>
            <div>
              <label>Valor del Quintal (KG):</label>
              <input type="number" step="any" name="valordelquintal" value="${sub.valordelquintal || ""}" />
            </div>

            <div>
              <label>Peso Bruto (KG):</label>
              <input type="number" step="any" name="pesobruto" value="${sub.pesobruto || ""}" />
            </div>

            <div>
              <label>Peso Tara (KG):</label>
              <input type="number" step="any" name="pesotara" value="${sub.pesotara || ""}" />
            </div>

            <div>
              <label>Peso Neto (KG):</label>
              <input type="number" step="any" name="pesoneto" value="${sub.pesoneto || ""}" />
            </div>

            <div>
              <label>Peso Líquido (KG):</label>
              <input type="number" step="any" name="pesoliquido" value="${sub.pesoliquido || ""}" />
            </div>

            <h3>Agregar Producto al Despacho</h3>
            <div>
              <label>Producto:</label>
              <input type="text" name="producto" value="${sub.producto || ""}" />
            </div>

            <div>
              <label>Propietario:</label>
              <input type="text" name="propietario" value="${sub.propietario || ""}" />
            </div>

            <div>
              <label>Calidad:</label>
              <select name="calidad">
                <option value="Primera" ${sub.calidad === "Primera" ? "selected" : ""}>Primera</option>
                <option value="Segunda" ${sub.calidad === "Segunda" ? "selected" : ""}>Segunda</option>
                <option value="Tercera" ${sub.calidad === "Tercera" ? "selected" : ""}>Tercera</option>
              </select>
            </div>

            <div>
              <label>Lote:</label>
              <input type="text" name="lote" value="${sub.lote || ""}" />
            </div>

            <div>
              <label>Cantidad (Quintales):</label>
              <input type="number" step="any" name="cantidadquintales" value="${sub.cantidadquintales || ""}" />
            </div>

            <div>
              <label>Sumar Quintales (Opc.):</label>
              <input type="text" name="sumarquintales" value="${sub.sumarquintales || ""}" />
            </div>
          </div>
        `
                )
                .join("")
        }
      </form>
    `
            )
            .join("");

    Swal.fire({
      title: "Modificar",
      icon: "warning",
      html,
      showCancelButton: true,
      cancelButtonText: "cancelar",
      confirmButtonText: "Confirmar",
      preConfirm: () => {
        const form = Swal.getPopup().querySelector(".form-item");
        if (!form) return null;

        const id = form.dataset.id;
        const subItems = [...form.querySelectorAll(".sub-item")].map((subEl) => ({
          destino: subEl.querySelector('[name="destino"]')?.value || "",
          valordelquintal: subEl.querySelector('[name="valordelquintal"]')?.value || "",
          pesobruto: subEl.querySelector('[name="pesobruto"]')?.value || "",
          pesotara: subEl.querySelector('[name="pesotara"]')?.value || "",
          pesoneto: subEl.querySelector('[name="pesoneto"]')?.value || "",
          pesoliquido: subEl.querySelector('[name="pesoliquido"]')?.value || "",
          producto: subEl.querySelector('[name="producto"]')?.value || "",
          propietario: subEl.querySelector('[name="propietario"]')?.value || "",
          calidad: subEl.querySelector('[name="calidad"]')?.value || "",
          lote: subEl.querySelector('[name="lote"]')?.value || "",
          cantidadquintales: subEl.querySelector('[name="cantidadquintales"]')?.value || "",
          sumarquintales: subEl.querySelector('[name="sumarquintales"]')?.value || "",
        }));

        return {
          id,
          nrodedespacho: form.querySelector('[name="nrodedespacho"]')?.value || "",
          fecha: form.querySelector('[name="fecha"]')?.value || "",
          hora: form.querySelector('[name="hora"]')?.value || "",
          cliente: form.querySelector('[name="cliente"]')?.value || "",
          chofer: form.querySelector('[name="chofer"]')?.value || "",
          licenciabrevet: form.querySelector('[name="licenciabrevet"]')?.value || "",
          marca: form.querySelector('[name="marca"]')?.value || "",
          placa: form.querySelector('[name="placa"]')?.value || "",
          forpeso: subItems,
        };
      },
    }).then((result) => {
      if (!result.isConfirmed || !result.value) return;

      ServicioDespacho.actualizarDespacho(idelementomodificar, result.value)
        .then(() => {
          if (setlistadomodificar) {
            setlistadomodificar((prev) =>
              (prev || []).map((item) =>
                String(item.id) === String(idelementomodificar) ? result.value : item
              )
            );
          }
          limpiarsetelemento(null)
          Swal.fire("Actualizado", "El despacho se modificó correctamente", "success");
        })
        .catch((error) => {
          Swal.fire("Error", String(error), "error");
        });
    });

  return null;
}