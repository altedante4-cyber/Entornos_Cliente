import React, { useEffect, useEffectEvent, useState } from "react";
import Swal from 'sweetalert2'
import ServicioRecepcion from "../../Servicio/ServicioRecepcion";
import RecepcionBorrar from "./RecepcionBorrar";
export default function ListadoRecepcionModificar({idmodificar , recepcion , modificadoelementos , modificarrecepcion}){
      
  
        const buscarelemento = recepcion.filter((p) => p.id  === idmodificar)


        function actualisarcambios(){
                 ServicioRecepcion.getAll()
                        .then((respuesta) =>{
                                modificadoelementos(respuesta.data)
                        })
        }
 const html = buscarelemento.length === 0
  ? `<p>No hay ningún elemento en la base de datos asociado a ese elemento</p>`
  : buscarelemento.map((item) => `
      <form id="swal-form" class="form-item" data-id="${item.id}"
            style="display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;text-align:left;
                   max-height:60vh;overflow-y:auto;padding-right:8px;">

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Fecha
          <input type="date" name="fecha" value="${item.fecha ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Proveedor
          <input type="text" name="proveedor" value="${item.proveedor ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Recibido por
          <input type="text" name="recibidopor" value="${item.recibidopor ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Código boleta
          <input type="text" name="codigoboleta" value="${item.codigoboleta ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;grid-column:1/-1;">
          Producto
          <input type="text" name="producto" value="${item.producto ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Transportista
          <input type="text" name="transportista" value="${item.transportista ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Placa camión
          <input type="text" name="placacamion" value="${item.placacamion ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Teléfono transportista
          <input type="tel" name="telefonotransportista" value="${item.telefonotransportista ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Teléfono proveedor
          <input type="tel" name="telefonoprovedor" value="${item.telefonoprovedor ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Peso bruto (kg)
          <input type="number" step="0.01" name="pesobruto" value="${item.pesobruto ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Peso tara (kg)
          <input type="number" step="0.01" name="pesotara" value="${item.pesotara ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;grid-column:1/-1;">
          Peso neto (kg)
          <input type="number" step="0.01" name="pesoneto" value="${item.pesoneto ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Tipo de actividad
          <input type="text" name="tipodeactividad" value="${item.tipodeactividad ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Nº de trabajadores
          <input type="number" name="numerotrabajadores" value="${item.numerotrabajadores ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;grid-column:1/-1;">
          Nombres de trabajadores
          <textarea name="nombretrabajadores" class="swal2-textarea" style="width:100%;margin:0;min-height:70px;">${item.nombretrabajadores ?? ''}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Pago total por actividad
          <input type="number" step="0.01" name="pagototalporactividad" value="${item.pagototalporactividad ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>

        <label style="display:flex;flex-direction:column;gap:2px;font-size:.8em;color:#666;">
          Pago por trabajador
          <input type="number" step="0.01" name="pagoportrabajador" value="${item.pagoportrabajador ?? ''}" class="swal2-input" style="width:100%;margin:0;">
        </label>
      </form>
    `).join('') ;

        Swal.fire({
                        title:"Modificar",
                        icon:"warning",
                        html ,
                        confirmButtonText:"Si",
                        cancelButtonText:"cancelar",
                        showCancelButton:true ,
                
                preConfirm : () => {
                                const forms = Swal.getPopup().querySelectorAll(".form-item")
                                const datos = {}
                                
                                forms.forEach((form) => {
                                        const id = form.dataset.id 

                                       datos[id] = {
    fecha: form.elements.fecha.value,
    proveedor: form.elements.proveedor.value.trim(),
    recibidopor: form.elements.recibidopor.value.trim(),
    codigoboleta: form.elements.codigoboleta.value.trim(),
    producto: form.elements.producto.value.trim(),
    transportista: form.elements.transportista.value.trim(),
    placacamion: form.elements.placacamion.value.trim(),
    telefonotransportista: form.elements.telefonotransportista.value.trim(),
    telefonoprovedor: form.elements.telefonoprovedor.value.trim(),
    pesobruto: Number(form.elements.pesobruto.value) || 0,
    pesotara: Number(form.elements.pesotara.value) || 0,
    pesoneto: Number(form.elements.pesoneto.value) || 0,
    tipodeactividad: form.elements.tipodeactividad.value.trim(),
    numerotrabajadores: Number(form.elements.numerotrabajadores.value) || 0,
    nombretrabajadores: form.elements.nombretrabajadores.value.trim(),
    pagototalporactividad: Number(form.elements.pagototalporactividad.value) || 0,
    pagoportrabajador: Number(form.elements.pagoportrabajador.value) || 0,
  };
                                })

                                return datos ;

                }
        }).then((respuesta) => {
                        if(!respuesta.isConfirmed) {
                                modificarrecepcion(null)
                                return ;
                        }
                         
                        const modificadoelementos = respuesta.value 

                        Object.entries(modificadoelementos).map(([clave , valor]) => {
                                        ServicioRecepcion.actualisarcampos(clave,valor);
                        })

                        Swal.fire("Guardado","se ha modificado correctamente los elementos ", "success");
                        actualisarcambios()
                        modificarrecepcion(null)

        })

}