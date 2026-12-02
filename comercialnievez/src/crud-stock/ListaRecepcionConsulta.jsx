import React, { useEffect } from "react";
import Swal from 'sweetalert2'
export default function ListaRecepcionConsulta({idrecepcion , recepcion}){
        const buscarrepcion = recepcion.filter((a) => a.id === idrecepcion )
    useEffect(() => {
            if(!idrecepcion) return null 

        const renderizarhtml = buscarrepcion.length === 0 ? `<p>
            No  Se ha encontrado ningun elemento aun 
        </p>`  : buscarrepcion.map((item) => 
               `
                 <p>Provedor <strong> ${item.proveedor}</strong></p>
                 <p>Producto <strong> ${item.producto}</strong></p>
                 <p>RecibidoPor <strong> ${item.recibidopor}</strong></p>
                 <p>PlacaCamion<strong> ${item.placacamion}</strong></p>
 `
        ).join("")

                Swal.fire({
                        title:"Elemento",
                         html: renderizarhtml ,
                         icon :"info"
                })
        },[idrecepcion]) // solo se ejecuta cada que el usuaro pregunta por idrecepcion


        return null ;

}