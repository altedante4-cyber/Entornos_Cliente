import React, { useEffect, useState } from "react";

export default function ListadoRecepcion({listarecepcion , setlistadorecepcion}){
         
      


   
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
                                                                </tr>
                                                        )
                                                })}
                                           </tbody>


                                        </table>
                 )}
                

               
            </>
        )

          
}