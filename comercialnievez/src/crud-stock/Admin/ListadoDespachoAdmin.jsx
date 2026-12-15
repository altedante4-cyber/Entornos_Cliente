import React, { useState, useEffect } from 'react';
import ServicioDespacho from '../../Servicio/ServicioDespacho.js';
import Swal from 'sweetalert2';
import DespachoBorrar from './DespachoBorrar.js'
import ListadoConsulta from './ListadoConsulta.jsx'
import ListadoDespachoModificar from './ListadoDespachoModificar.jsx';

export default function ListadoDespachoAdmin({despacho ,setdespacho  }) {
    // 1. Crea un estado para guardar el ID seleccionado (empieza en null)
    const [idSeleccionado, setIdSeleccionado] = useState(null);
    const [idmodificarelemento , setmodificarelemento ] = useState(null);
   

   function eliminarDespacho(iddespacho) {
  DespachoBorrar(iddespacho, despacho, setdespacho);
}
    function modificarDespacho(idmodificar){
            setmodificarelemento(idmodificar)
    }
    // 2. La función ahora solo guarda el ID en el estado
    function consultarDespacho(iddespacho) {
        setIdSeleccionado(iddespacho);
    }

    return (
        <>
            {despacho.length === 0 ? (
                <p>No hay elementos para editar</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Fecha</th>
                            <th>Hora</th>
                            <th>Marca</th>
                            <th>Editar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {despacho.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.cliente}</td>
                                <td>{item.fecha}</td>
                                <td>{item.hora}</td>
                                <td>{item.marca}</td>
                                <td>
                                    <button onClick={() => consultarDespacho(item.id)}>Consultar</button>
                                    <button onClick={() => modificarDespacho(item.id)}>editar</button>
                                    <button onClick={() => eliminarDespacho(item.id)}>borrar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

           
            {idSeleccionado !== null && (
                <ListadoConsulta iddespacho={idSeleccionado} despacho={despacho} onCerrar={() => setIdSeleccionado(null)} />
            )}
            {idmodificarelemento !== null && (
                <ListadoDespachoModificar idelementomodificar={idmodificarelemento}  listadomodificar={despacho} setlistadomodificar={setdespacho} limpiarsetelemento={setmodificarelemento} ></ListadoDespachoModificar>
            )}
        </>
    );
}
