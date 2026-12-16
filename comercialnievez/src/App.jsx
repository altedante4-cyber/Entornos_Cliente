import React from "react";
import Panel  from "./Componentes/Panel";
import {Routes , Route ,Navigate } from "react-router-dom"
import Recepcion from "./Componentes/Recepcion";
import Despacho from "./Componentes/Despacho";
import ListadoDespacho from "./crud-stock/ListadoDespacho";
import ListadoRecepcion from "./crud-stock/ListadoRecepcion";
import Comprobantes from "./Componentes/Comprobantes";
import ListarComprobantes from "./crud-stock/LIstarComprobantes";
import { useState , useEffect , useCallback } from "react";
import ServicioRecepcion from "./Servicio/ServicioRecepcion";
import Swal from "sweetalert2";
import ServicioDespacho from "./Servicio/ServicioDespacho";
import Inicio from './Componentes/Inicio'
import ListadoDespachoAdmin from './crud-stock/Admin/ListadoDespachoAdmin'
import ListadoRecepcionAdmin from './crud-stock/Admin/ListadoRecepcionAdmin'
import ServicioComprobantes from "./Servicio/ServicioComprobantes";
import ListarComprobanteAdmin from "./crud-stock/Admin/ListadoComprobanteAdmin";
export default function App(){
       const [listarecepcion , setlistadorecepcion ] = useState([]) 

            const [obtenerdatos , setobtenerdatos ] = useState([])
       
            useEffect(() => {
                   ServicioComprobantes.getComprobantes()
                           .then((respuesta) => {
                                    setobtenerdatos(respuesta.data)
       
                           }).catch((error) => {
                                   console.log(error);
                           })
               }
               ,[]
           )
    const [despacho, setDespacho] = useState([]);

    // useCallback para que la función sea estable y se pueda usar
    // como dependencia en el useEffect de los componentes hijos.
    const volveracargardespacho = useCallback(() => {
        return ServicioDespacho.getAllDespacho()
            .then((respuesta) => {
                setDespacho(Array.isArray(respuesta.data) ? respuesta.data : []);
                return respuesta.data;
            })
            .catch((error) => {
                console.error("Error al cargar los despachos:", error);
                Swal.fire({
                    title: "¿Tienes Internet?",
                    text: "No consigo descargar los despachos :(",
                    icon: "question"
                });
            });
    }, []);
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
        volveracargardespacho();
    }, [volveracargardespacho]);

    function volveracargarcomprobantes(){
         ServicioComprobantes.getComprobantes().then((respuesta) => setobtenerdatos(respuesta.data))
    }
    useEffect(() => {
        volveracargarcomprobantes()
    },[volveracargarcomprobantes])
      return (

        <>

          <Panel></Panel>
      
        <Routes>
            <Route path="/" element={<Navigate to="/inicio" replace />}></Route>
           <Route path="/inicio" element={<Inicio></Inicio>}></Route> 
           <Route path="/admin" element={
            <>
                <><h1>ListadoDespacho</h1></>
                <ListadoDespachoAdmin despacho={despacho} setdespacho={setDespacho} recargar={volveracargardespacho} ></ListadoDespachoAdmin>
                <><h1>ListadoRecepcion</h1></>
             
                <ListadoRecepcionAdmin listarecepcion={listarecepcion} setlistadorecepcion={setlistadorecepcion}></ListadoRecepcionAdmin>
                <h1>Listado Comprobantes</h1>
                <ListarComprobanteAdmin obtenerdatos={obtenerdatos} setobtenerdatos={setobtenerdatos} recargar={volveracargarcomprobantes}></ListarComprobanteAdmin>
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
  <Despacho alGuardar={volveracargardespacho} ></Despacho>

  <ListadoDespacho despacho={despacho} setdespacho={setDespacho}></ListadoDespacho>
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
