import React, { useEffect, useEffectEvent, useState } from "react";
import httpdatos from '../../Servicio/http-servelet'
import Swal from "sweetalert2";
import ServicioComprobantes from "../../Servicio/ServicioComprobantes";
export default function ListarComprobanteAdmin({obtenerdatos , setobtenerdatos ,recargar}){

    useEffect(()  => {
        recargar()
    }, [recargar])
    function detallasElementos(idelemento) {
        const elementoconsultar = obtenerdatos?.find((b) => b.id === idelemento);

   const html = `
  <div style="text-align: left; font-family: system-ui, -apple-system, sans-serif; font-size: 14px; color: #1f2937;">
    <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; margin-bottom: 14px; border-bottom: 2px solid #e5e7eb;">
      <h3 style="margin: 0; font-size: 18px; color: #111827;">
        Comprobante N° ${elementoconsultar.numero_comprobante ?? "—"}
      </h3>
      <span style="background: #f3f4f6; color: #374151; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;">
        ${elementoconsultar.fecha ?? "Sin fecha"}
      </span>
    </div>

    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Pagado a</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.pagado_a ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">CI Pagado a</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.ci_pagado_a ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Responsable de pago</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.responsable_de_pago ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">CI Responsable</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.ci_responsable ?? "—"}</div>
      </div>

      <div style="grid-column: span 2; background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Concepto</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.concepto ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Método de pago</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.metodo_pago ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">N° Documento</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.numero_documento ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Moneda</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.moneda ?? "—"}</div>
      </div>

      <div style="background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Tipo de cambio</div>
        <div style="margin-top: 2px; font-weight: 500;">${elementoconsultar.tipo_cambio ?? "—"}</div>
      </div>

      <div style="background: #ecfdf5; padding: 10px 12px; border-radius: 8px; border: 1px solid #a7f3d0;">
        <div style="font-size: 11px; text-transform: uppercase; color: #047857; font-weight: 700;">Valor total</div>
        <div style="margin-top: 2px; font-size: 16px; font-weight: 700; color: #065f46;">
          ${elementoconsultar.valor_total ?? "—"} ${elementoconsultar.moneda ?? ""}
        </div>
      </div>

      <div style="background: #fefce8; padding: 10px 12px; border-radius: 8px; border: 1px solid #fde047;">
        <div style="font-size: 11px; text-transform: uppercase; color: #a16207; font-weight: 700;">Saldos</div>
        <div style="margin-top: 2px; font-size: 16px; font-weight: 700; color: #854d0e;">
          ${elementoconsultar.saldos ?? "—"}
        </div>
      </div>

      <div style="grid-column: span 2; background: #f9fafb; padding: 8px 12px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 11px; text-transform: uppercase; color: #6b7280; font-weight: 600;">Suma en letra</div>
        <div style="margin-top: 2px; font-style: italic; color: #374151;">${elementoconsultar.suma_en_letra ?? "—"}</div>
      </div>
    </div>
  </div>
`;

        Swal.fire({
                title:"Detalles Comprobantes",
                 icon :"warning",
                 html ,

        })
        
    }
    function actualisarElemento(idelemento){
            const elementopartes = obtenerdatos.find((p) => p.id === idelemento );

            const html = `<form class="form-item"  data-id=${elementopartes.id}>
                        <label>Pagado_A<input name="pagado_a" value=${elementopartes.pagado_a}/></label>
                        <label>Responsable_de_pago<input name="responsable_de_pago" value=${elementopartes.responsable_de_pago} /> </label>
                        <label>CI_Responsable<input name="ci_responsable" value=${elementopartes.ci_responsable} /></label>
                        <label>Metodo de pago <input name="metodo_pago" value=${elementopartes.metodo_pago} /></label>
            </form>
            `
        
            Swal.fire({
                    title : "Modificar",
                    icon:"warning",
                    html ,
                    showCancelButton:true , 
                    confirmButtonText :"Confirmar",
                    cancelButtonText :"Cancelar",

                    preConfirm  :() =>  {

                         const forms =Swal.getPopup().querySelectorAll('.form-item');
                         
                         const datos = {}

                         forms.forEach((form) => {
                                const id = form.dataset.id 
                                datos[id] = {
                                       pagado_a : form.elements.pagado_a.value , 
                                        responsable_de_pago : form.elements.responsable_de_pago.value ,
                                        ci_responsable : form.elements.ci_responsable.value ,
                                        metodo_pago : form.elements.metodo_pago.value 
                                }
                         })
                         return datos ; 
                    }

            }).then((respuesta) => {
                    if(!respuesta.isConfirmed) return ;

                    const elementosmodificados = respuesta.value ;
                    
                    Object.entries(elementosmodificados).map(([clave , valor ]) => {
                           ServicioComprobantes.actualisarCombrobantes(clave , valor);  
                    })
                        Swal.fire("Guardado","se ha modificado correctamente los elementos ", "success");
                        if(recargar) recargar()

            })
    }
    function eliminarobjeto(idelemento){
            const respuesta = httpdatos.delete(`/comprobantes/${idelemento}`)
            setobtenerdatos(obtenerdatos.filter((p) => p.id !== idelemento))
    }
   return (
    <>
      {obtenerdatos.length === 0 ? (
        <p>No hay elementos aún</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>N° Comprobante</th>
              <th>Fecha</th>
              <th>Pagado a</th>
              <th>CI Pagado a</th>
              <th>Concepto</th>
              <th>Responsable de pago</th>
              
            </tr>
          </thead>

          <tbody>
            {obtenerdatos.map((item) => (
              <tr key={item.id}>
                <td>{item.numero_comprobante}</td>
                <td>{item.fecha}</td>
                <td>{item.pagado_a}</td>
                <td>{item.ci_pagado_a}</td>
                <td>{item.concepto}</td>
                <td>{item.responsable_de_pago}</td>
               
                <td>
                    <button onClick={() => detallasElementos(item.id)}>Consultar</button>
                </td>
                  <td>
                    <button onClick={() => actualisarElemento(item.id)}>Editar</button>
                </td>
                  <td>
                    <button onClick={() => eliminarobjeto(item.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
    
