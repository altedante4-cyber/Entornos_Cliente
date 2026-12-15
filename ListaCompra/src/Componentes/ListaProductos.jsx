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

     

     function cambiarestado(idelemento,actualisar){
          AgregarProducto.actualisarproducto(idelemento,actualisar)
                      .then((respuesta) =>  {
                                   if(onActualisar) onActualisar()
                                   alert("correctamente actualisado")
                      }).catch((error) => {
                                   alert("ha ocurrido un error al actualisar")
                      })
     }
    
   const navigate = useNavigate();

     return (
            <>
            {listaproductos.length === 0 ? <p className="lista-vacia">no hay elementos a un en la lista de productos </p> : 
             <div className="lista-productos">
             {listaproductos.map((item) => 
                 <div className="producto" key={item.id}>
                        <input type="checkbox" onChange={() => cambiarestado(item.id , {estado:"hecho"})}/> 
                        <div className="producto-info">
                            <h3>{item.nombre}</h3>
                        </div>
                        
                        <div className="producto-acciones">
<Link to={`/detalles/${item.id}`}>
  <button className="btn btn-secondary" type="button">Detalles</button>
</Link>
                        <button className="btn btn-danger" onClick={() => eliminarElemento(item.id)}>Borrar </button>
                        </div>

                 </div>
            )}
            </div>
            }
            </>
     )

}