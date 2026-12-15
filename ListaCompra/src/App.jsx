import React, { act, useEffect, useState } from "react";
import "./App.css";
import FormularioProducto from "./Componentes/FormularioProducto";
import AgregarProducto from "./Componentes/Service/AgregarProducto";
import ListaProductos from "./Componentes/ListaProductos";
import { Route ,Routes } from "react-router";
import DetalleProducto from "./Componentes/DetalleProducto";
import ItemProducto from "./Componentes/ItemProducto";
export default function App(){
    
  const   [listaproductos , setlistaproductos  ] = useState([])

  
  function actulisarListarCompra(){
       AgregarProducto.listarProducto()
                .then((respuesta) => {
                      setlistaproductos(respuesta.data)
                }).catch((error) => {
                    alert("se ha productido un error ")
                })
  }
  useEffect(() => {
       AgregarProducto.listarProducto()
                .then((respuesta) => {
                      setlistaproductos(respuesta.data)
                }).catch((error) => {
                    alert("se ha productido un error ")
                })
  },[])


  return (
<>
  <div className="app">
  <ItemProducto listaproductositem={listaproductos}></ItemProducto>

    <Routes>
    
        <Route path="/" element={ <FormularioProducto onActualisar={actulisarListarCompra}></FormularioProducto>}></Route>
        <Route path="/listarelementos" element ={
          <ListaProductos listaproductos={listaproductos} setproductos={setlistaproductos} onActualisar={actulisarListarCompra}></ListaProductos>

        }></Route>
        <Route path="/detalles/:id" element={<DetalleProducto listaproductos={listaproductos}  ></DetalleProducto>}></Route>

    </Routes>
  </div>
</>

  )
}