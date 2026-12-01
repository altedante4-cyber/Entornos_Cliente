import React, { useState }  from "react";
import ServiciosFrases from "../Servicios/ServiciosFrases";
import { Form } from "react-router-dom";
export default function RegistrarEjercicio({mostrarejercicio,registrarejercicio}){
    const [formulario , setformulario ] = useState({
            nombreejercicio : "",
            serie : "",
            repeticiones : "",
    })

    function escucharEventoAgregar(e){
            const {name , value } = e.target 
          setformulario((prevState) => ({
        ...prevState, // Copia los valores anteriores del objeto
        [name]: value // Actualiza dinámicamente la propiedad según el 'name' del input
    }));
    }

    function agregar(e){
        // esto es vital por que evita que la pagina se recargue
        e.preventDefault()

        if(!formulario.nombreejercicio){
                alert("el nombre del ejercicio es obligatorio")
                return
        }

        //actualisamo el estado local de tu compoennte padr

        registrarejercicio(formulario)

        //3.enviamos al servidor con json-server usando .then()

        ServiciosFrases.crearrutinan(formulario)
            .then((respuesta) => {
                    console.log("Guardando en el servidor ",respuesta.data);
                 // limpiamos el formulario tras guaredar con exito

                 setformulario({
                        nombreejercicio:"",
                        serie:"",
                        repeticiones:"",
                 })
                })
                .catch((error) => {
                        console.error("error al guarar en el servidor",error);
                })
    }
    return ( 

        <>
            <form onSubmit={agregar}>
                    <label>INGRESE EL NOMBRE EJERCICIO <input type="text" name="nombreejercicio" value={formulario.nombreejercicio}  onChange={escucharEventoAgregar} ></input></label>
                    <label>Numero Serie <input type="number" name="serie"value={formulario.serie} onChange={escucharEventoAgregar} ></input></label>
                    <label>Numero Repeticiones <input type="number" name="repeticiones" value={formulario.repeticiones} onChange={escucharEventoAgregar} ></input></label>
                    <button type="submit">Enviar</button>
            </form>
     
  <section>
                <h2>Ejercicios registrados</h2>
                {mostrarejercicio.length === 0 ? (
                    <p>Todavía no hay ejercicios registrados.</p>
                ) : (
                    <ul>
                        {mostrarejercicio.map((item, indice) => (
                            <li key={indice}>
                                {item.nombreejercicio} - Serie: {item.serie} - Reps: {item.repeticiones}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    )
        
}