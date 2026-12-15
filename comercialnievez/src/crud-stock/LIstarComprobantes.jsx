import React, { useEffect, useEffectEvent, useState } from "react";
import ServicioComprobantes from "../Servicio/ServicioComprobantes";
export default function ListarComprobantes(){
     const [obtenerdatos , setobtenerdatos ] = useState([])

     useEffect(() => {
            ServicioComprobantes.getComprobantes()
                    .then((respuesta) => {
                             setobtenerdatos(respuesta.data)

                    }).catch((error) => {
                            console.log(error);
                    })
        }
        ,[]
    )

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
              <th>CI Responsable</th>
              <th>Valor total</th>
              <th>Moneda</th>
              <th>Tipo cambio</th>
              <th>Suma en letra</th>
              <th>Método de pago</th>
              <th>N° Documento</th>
              <th>Saldos</th>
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
                <td>{item.ci_responsable}</td>
                <td>{item.valor_total}</td>
                <td>{item.moneda}</td>
                <td>{item.tipo_cambio}</td>
                <td>{item.suma_en_letra}</td>
                <td>{item.metodo_pago}</td>
                <td>{item.numero_documento}</td>
                <td>{item.saldos}</td>
                <td>
                    <button>Consultar</button>
                </td>
                  <td>
                    <button>Editar</button>
                </td>
                  <td>
                    <button>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
    
