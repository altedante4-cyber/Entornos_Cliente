import React, { useEffect, useState } from "react";
import ServicioVideoJuegos from "../Service/ServicioVideoJuegos";
export default function ListaVideoJuegos(){
        const [listaVideojuegos, setListaVideojuegos] = useState([])
        const [cargando, setCargando] = useState(true)
        const [error, setError] = useState("")

        useEffect(()=> {
                ServicioVideoJuegos.getVideoJuegos()
                        .then((respuesta) => {
                                setListaVideojuegos(respuesta.data);
                        }).catch((err) => {
                                setError("No se pudieron cargar los videojuegos")
                                console.error("Hubo un error al cargar los datos o en la conexión", err)
                        }).finally(() => {
                                setCargando(false)
                        })
        },[])

        if(cargando){
                return <p>Cargando videojuegos...</p>
        }

        if(error){
                return <p>{error}</p>
        }

        return (
            <>
                    {listaVideojuegos.length === 0 ? (
                        <p>No hay elementos en la lista de video juegos aun </p>
                ) : (
                        listaVideojuegos.map((item)=> (
                                <div key={item.id}>
                                        <h3>{item.titulo}</h3>
                                        <p>{item.genero}</p>
                                </div>
                        ))
                )}
            
            </>
        )
}
