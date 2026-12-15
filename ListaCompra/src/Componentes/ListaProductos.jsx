import React, { useState } from "react";
import AgregarProducto from "./Service/AgregarProducto";
import DetalleProducto from "./DetalleProducto";
import { Link, replace, Route , Routes , Navigate , useNavigate} from "react-router";
export default function ListaProductos({listaproductos , setproductos , onActualisar}){

     function eliminarElemento(idelementoeliminar){
            AgregarProducto.eliminarProducto(idelementoeliminar)       
                                .then((respuesta) => {
                                        if(onActualisar) onActualisar()
                                        alert("se ha eliminado correctamente")
                                }).catch((error) => {
                                        alert("no se ha eliminado elemento fallo")
                                })
     }
    
   const navigate = useNavigate();

     return (
            <>
            {listaproductos.length === 0 ? <p>no hay elementos a un en la lista de productos </p> : 
             listaproductos.map((item) => 
                 <div key={item.id}>
                        <input type="checkbox" /> 
                        <h3>{item.nombre}</h3>
                        
<Link to={`/detalles/${item.id}`}>
  <button type="button">Detalles</button>
</Link>
                        <button onClick={() => eliminarElemento(item.id)}>Borrar </button>

                 </div>
            )
            }
            </>
     )

}