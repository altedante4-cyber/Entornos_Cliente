import React, { useState  } from "react";
import { useNavigate } from "react-router";
import AgregarProducto from "./Service/AgregarProducto";

export default function FormularioProducto({onActualisar}){
    const navigate = useNavigate();
    const  [formulario , setformulario  ] = useState({
            nombre: '',
            descripcion : '',
            cantidad : '',
            estado : 'pendiente',

    })

    function agregarproductoFormulario(e){


            const {name , value } = e.target 

            setformulario({
                    ...formulario ,
                    [name] : value  
            })
    }

    function guardarFormulario(e){
            e.preventDefault()
            AgregarProducto.agregarProducto(formulario)
                        .then((respuesta) => {
                                if(onActualisar) onActualisar()
                                navigate("/listarelementos")
                                alert("se ha agregado correctamente")
                        }).catch((errorr) => {
                                alert("no se ha podido agregar correctamente ")
                        })
            
    }

    return (

        <>
            <form className="card form-producto" onSubmit={guardarFormulario}>
                <label>Nombre del Producto <input type="text" name="nombre"  value={formulario.nombre} onChange={agregarproductoFormulario}  /> </label>
                <label>Descripcion <input type="text" name="descripcion"  value={formulario.descripcion} onChange={agregarproductoFormulario} /></label>
                <label>Cantidad <input type="text" name="cantidad"  value={formulario.cantidad} onChange={agregarproductoFormulario} /> </label>
                
                <button className="btn btn-primary"> Enviar </button>
                </form>    
            
            </>
    )

}