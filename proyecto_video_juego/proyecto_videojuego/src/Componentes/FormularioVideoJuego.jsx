import React, { useState } from "react";
import ServicioVideoJuegos from "../Service/ServicioVideoJuegos";
import { useNavigate } from "react-router-dom";
export default function FormularioVideoJuego(){

    const navigate = useNavigate()

    const [formulario, setFormulario] = useState({
            titulo: "",
            genero: "",
    })
    const [enviando, setEnviando] = useState(false)
    const [error, setError] = useState("")

    function handleSubmit(e){
            e.preventDefault()

            if(!formulario.titulo.trim() || !formulario.genero.trim()){
                    setError("Debes rellenar el título y el género")
                    return
            }

            setError("")
            setEnviando(true)

            ServicioVideoJuegos.crearVideoJuego({
                    titulo: formulario.titulo.trim(),
                    genero: formulario.genero.trim(),
                })
                .then(() => {
                        setFormulario({ titulo: "", genero: "" })
                        navigate("/");
                    }).catch((err) => {
                        setError("No se pudo crear el videojuego")
                        console.error("Hubo un error al crear el videojuego", err)
                    }).finally(() => {
                        setEnviando(false)
                    })
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>Agregar el título <input type="text" value={formulario.titulo} onChange={(e) => setFormulario({...formulario, titulo: e.target.value})} ></input></label>
                <label>Agregar el género <input type="text" value={formulario.genero} onChange={(e) => setFormulario({...formulario, genero: e.target.value})} ></input></label>
                <button type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Enviar"}</button>
            </form>
            {error && <p>{error}</p>}
        </>
    )
}
