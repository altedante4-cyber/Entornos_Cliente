import React, { useEffect, useState } from "react";
import ServicioRecepcion from "../Servicio/ServicioRecepcion";
import Swal from "sweetalert2";
import ListaRecepcionConsulta from "./ListaRecepcionConsulta";
export default function ListadoRecepcion(){
        const [listarecepcion , setlistadorecepcion ] = useState([])    
        const [idrecepcion , setidrecepcion] = useState(null)
        function consultarRecepcion(idrecepcion){
                setidrecepcion(idrecepcion)
        }
    useEffect(() => {
                ServicioRecepcion.getAll()
                    .then((respuesta) => {
                            setlistadorecepcion(respuesta.data)
                            Swal.fire({
                                    title:"Los elementos se han cargado correctamente",
                                    icon:"success",
                            })              
                    })
                    .catch(()=>{
                            Swal.fire({
                                    title:"Revisa que tengas conexion a internet no se ha podido cargar los elementos ",
                                    icon:"warning",
                            })
                    })
        },[]) /// con esto le decimos que solo lo ejecute una ves si no ponemos eso se hac unbucle infiino 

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
                                                                        <button>Editar</button>
                                                                        <button>Eliminar</button>

                                                                    </td>
                                                                </tr>
                                                        )
                                                })}
                                           </tbody>


                                        </table>
                 )}
                 {idrecepcion !== null && <ListaRecepcionConsulta idrecepcion={idrecepcion} recepcion={listarecepcion}></ListaRecepcionConsulta>}
            </>
        )

          
}