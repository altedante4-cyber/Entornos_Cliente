import React, { useEffect, useState } from "react";
import ServiciosLibros from "../Service/ServiciosLibros";

export default function ListaLibros() {
    const [libros, setLibros] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        ServiciosLibros.getLibros()
            .then((respuesta) => {
                setLibros(respuesta.data);
            })
            .catch((err) => {
                // Guardamos el mensaje de texto, no el objeto completo
                setError(err.message || "Ocurrió un error al cargar los libros");
                console.error("Error al cargar:", err);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p>Cargando...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            {libros.length === 0 ? (
                <p>No hay libros aún</p>
            ) : (
                libros.map((item) => (
                    <div key={item.id}>
                        <h3>{item.titulo}</h3>
                        <p>{item.autor}</p>
                    </div>
                ))
            )}
        </div>
    );
}