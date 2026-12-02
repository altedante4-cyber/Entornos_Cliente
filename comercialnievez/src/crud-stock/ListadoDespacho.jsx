import React, { useState, useEffect } from 'react';
import ServicioDespacho from '../Servicio/ServicioDespacho';
import Swal from 'sweetalert2';
import DespachoBorrar from '../crud-stock/DespachoBorrar.js';
import ListadoConsulta from './ListadoConsulta.jsx';

export default function ListadoDespacho() {
    const [despacho, setDespacho] = useState([]);
    // 1. Crea un estado para guardar el ID seleccionado (empieza en null)
    const [idSeleccionado, setIdSeleccionado] = useState(null);

    useEffect(() => {
        ServicioDespacho.getAllDespacho()
            .then((respuesta) => {
                setDespacho(respuesta.data);
            })
            .catch(() => {
                Swal.fire({
                    title: "¿Tienes Internet?",
                    text: "No consigo descargar las aficiones :(",
                    icon: "question"
                });
            });
    }, []);

    function eliminarDespacho(iddespacho) {
        DespachoBorrar(iddespacho, despacho, setDespacho);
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
                                    <button>editar</button>
                                    <button onClick={() => eliminarDespacho(item.id)}>borrar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

           
            {idSeleccionado !== null && (
                <ListadoConsulta iddespacho={idSeleccionado} despacho={despacho} />
            )}
        </>
    );
}
