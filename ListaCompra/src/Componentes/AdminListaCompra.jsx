import React from "react";

export default function AdminListaCompra({listacompra}){

    return (
            <>
                {listacompra.length === 0 ? `<p>No hay  elementos para listar </p>`
                  :
                            <table>


                        <tbody>
                                {listacompra.map((item) => 
                                <tr key={item.id}>
                                        <td>{item.nombre}</td>
                                        <td>{item.cantidad}</td>

                                 </tr>
                                )}
                                
                        </tbody>

                    </table>
             }
            </>
    )
}