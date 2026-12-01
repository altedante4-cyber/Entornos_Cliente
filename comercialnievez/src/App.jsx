import React from "react";
import Panel  from "./Componentes/Panel";
import {Routes , Route } from "react-router-dom"
import Recepcion from "./Componentes/Recepcion";
import Despacho from "./Componentes/Despacho";
export default function App(){
     
      return (

        <>

          <Panel></Panel>
      
            <Routes>
           {/* <Route path="/inicio" element={<Inicio></Inicio>}></Route> */}
<Route path="/recepcion" element={<Recepcion></Recepcion>}></Route>
<Route path="/despacho" element={<Despacho></Despacho>}></Route> 
{/* <Route path="/comprobantes" element={<Comprobantes></Comprobantes>}></Route> */}

          </Routes>
        </>
      )
}