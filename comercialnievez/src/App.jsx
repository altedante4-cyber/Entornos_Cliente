import React from "react";
import Panel  from "./Componentes/Panel";
import {Routes , Route ,Navigate } from "react-router-dom"
import Recepcion from "./Componentes/Recepcion";
import Despacho from "./Componentes/Despacho";
import ListadoDespacho from "./crud-stock/ListadoDespacho";
import ListadoRecepcion from "./crud-stock/ListadoRecepcion";
import Comprobantes from "./Componentes/Comprobantes";
import ListarComprobantes from "./crud-stock/LIstarComprobantes";
import { useState , useEffect } from "react";
import ServicioRecepcion from "./Servicio/ServicioRecepcion";
import Swal from "sweetalert2";
import ServicioDespacho from "./Servicio/ServicioDespacho";
import Inicio from './Componentes/Inicio'
import ListadoDespachoAdmin from './crud-stock/Admin/ListadoDespachoAdmin'
import ListadoRecepcionAdmin from './crud-stock/Admin/ListadoRecepcionAdmin'
export default function App(){
       const [listarecepcion , setlistadorecepcion ] = useState([]) 

    const [despacho, setDespacho] = useState([]);
    
    function volveracargardespacho(){
        ServicioDespacho.getAllDespacho()
            .then((respuesta) => {
                setDespacho(respuesta.data);
            })
            
    }
     useEffect(() => {
                    ServicioRecepcion.getAll()
                        .then((respuesta) => {
                                setlistadorecepcion(respuesta.data)
                            
                                Swal.fire({
                                        title:"Los elementos se han cargado correctamente",
                                        icon:"success",
                                })              
                        })
                        .catch(()=>{
                                Swal.fire({
                                        title:"Revisa que tengas conexion a internet no se ha podido cargar los elementos ",
                                        icon:"warning",
                                })
                        })
            },[]) /// con esto le decimos que solo lo ejecute una ves si no ponemos eso se hac unbucle infiino 

             useEffect(() => {
        ServicioDespacho.getAllDespacho()
            .then((respuesta) => {
                setDespacho(respuesta.data);
            })
            .catch(() => {
                Swal.fire({
                    title: "¿Tienes Internet?",
                    text: "No consigo descargar las aficiones :(",
                    icon: "question"
                });
            });
    }, []);
      return (

        <>

          <Panel></Panel>
      
        <Routes>
            <Route path="/" element={<Navigate to="/inicio" replace />}></Route>
           <Route path="/inicio" element={<Inicio></Inicio>}></Route> 
           <Route path="/admin" element={
            <>
                <ListadoDespachoAdmin despacho={despacho} setdespacho={setDespacho} ></ListadoDespachoAdmin>
                <ListadoRecepcionAdmin listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion}></ListadoRecepcionAdmin>
            </>

            }></Route> 

      <Route path="/recepcion" element={

  <>
  <Recepcion listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion} ></Recepcion>
  <ListadoRecepcion listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion}></ListadoRecepcion>
  </>


}></Route>
<Route path="/despacho" element={
  <>
  <Despacho alGuardar={()  => volveracargardespacho()} ></Despacho>

  <ListadoDespacho despacho={despacho} setdespacho={despacho} alGuardar={()  => volveracargardespacho()}></ListadoDespacho>
  </>
  }></Route> 

<Route path="/comprobantes" element={
<>
<Comprobantes></Comprobantes>
<ListarComprobantes></ListarComprobantes>
</>

}></Route> 

          </Routes>
        </>
      )
}
