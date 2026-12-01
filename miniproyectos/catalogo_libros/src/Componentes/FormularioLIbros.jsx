import React, { useState }  from "react";
import { useNavigate } from "react-router-dom";
import ServiciosLibros from "../Service/ServiciosLibros";
export default function FormularioLibros(){
    const [formulario , setFormulario ] = useState({
            titulo : "" , autor:"",
    })

    const navigate = useNavigate()


    function agregarelementos(e){
            e.preventDefault()

            if(formulario.titulo === "" || formulario.autor === "" ){
                    alert("agrega datos en los daots campos por favo r")
                    return   
            }
            console.log("antes de servicio")
            ServiciosLibros.crearLibro(formulario)
                .then((respuesta) => {
                        console.log("llego")  
                        navigate("/")
                })
                .catch((error) => {
                        console.error(error)
                })
            }


            return (
                    <>
                            <form onSubmit={agregarelementos}>
                            <label>Titulo: <input type="text" value={formulario.titulo} onChange={(e) => setFormulario({...formulario , titulo: e.target.value})}></input></label>
                            <label>Autor: <input type="text" value={formulario.autor} onChange={(e) => setFormulario({...formulario , autor: e.target.value})}></input></label>
                                <button type="submit">Enviar</button>
                            </form>
                    </>
            )

}