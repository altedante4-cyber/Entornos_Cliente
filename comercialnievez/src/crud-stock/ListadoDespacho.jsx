import React, { useState, useEffect } from 'react';


export default function ListadoDespacho({despacho ,setdespacho }) {
 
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

         
        </>
    );
}
