import React, { useEffect, useState } from "react";
import ServicioRecepcion from "../../Servicio/ServicioRecepcion";
import Swal from "sweetalert2";
import ListaRecepcionConsulta from "./ListaRecepcionConsulta";
import ListadoRecepcionModificar from "./ListadoRecepcionModificar";
import RecepcionBorrar from "./RecepcionBorrar";
import GenerarPdfElemento from '../../Componentes/GenerarPdfElemento'
import { PDFViewer , PDFDownloadLink} from "@react-pdf/renderer";
import { pdf } from "@react-pdf/renderer";
export default function ListadoRecepcionAdmin({listarecepcion , setlistadorecepcion}){
         
        const [idrecepcion , setidrecepcion] = useState(null)
        const [idmodificar , setidmodificar ] = useState(null);
        function consultarRecepcion(idrecepcion){
                setidrecepcion(idrecepcion)        
        }
        
      

       
        function recepcionBorrar(recepcionborrar){
            RecepcionBorrar(recepcionborrar,listarecepcion,setlistadorecepcion)   
        }

        function consultarRecepcionModificar(idmodificar){
                setidmodificar(idmodificar)

        }
       
  function generarpdf(iditem) {
  pdf(
    <GenerarPdfElemento idelemento={iditem} listaelementos={listarecepcion} />
  )
    .toBlob()
    .then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement("a");
      a.href = url;
      a.download = `boleta-${iditem}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Error al generar el PDF:", error);
    });
}


   
        return (
            <>
              
              {listarecepcion.length === 0 ? (
                        <p>No hay ningun elementos aun</p>
                 ) : (
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>ID</th>
                                                    <th>proveedor</th>
                                                    <th>producto</th>
                                                    <th>recibidopor</th>
                                                    <th>placacamion</th>
                                                    <th>Editar</th>
                                                </tr>
                                            </thead>
                                           
                                           <tbody>
                                                {listarecepcion.map((item) => {
                                                        return (
                                                                <tr key={item.id}>
                                                                    <td>{item.id}</td>
                                                                    <td>{item.proveedor}</td>
                                                                    <td>{item.producto}</td>
                                                                    <td>{item.recibidopor}</td>
                                                                    <td>{item.placacamion}</td>
                                                                    <td>
                                                                        <button onClick={() => consultarRecepcion(item.id)}>Consultar</button>
                                                                        <button onClick={() => consultarRecepcionModificar(item.id)}>Editar</button>
                                                                        <button onClick={() => recepcionBorrar(item.id)}>Eliminar</button>
                                                                        <button onClick={() => generarpdf(item.id) }>Generar PDF</button>
                                                                    </td>
                                                                </tr>
                                                        )
                                                })}
                                           </tbody>


                                        </table>
                 )}
                 {idrecepcion !== null && <ListaRecepcionConsulta idrecepcion={idrecepcion} recepcion={listarecepcion}></ListaRecepcionConsulta>}
                 {idmodificar !== null && <ListadoRecepcionModificar idmodificar={idmodificar} recepcion={listarecepcion} modificadoelementos={setlistadorecepcion} modificarrecepcion={setidmodificar}></ListadoRecepcionModificar>}
          

               
            </>
        )

          
}