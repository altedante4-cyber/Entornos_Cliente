import React from "react";
import { Routes, Route, Link } from 'react-router-dom'
import ListaVideoJuegos from "./Componentes/ListaVideoJuegos"
import FormularioVideoJuego from "./Componentes/FormularioVideoJuego";
import AcercaDeMi from "./Componentes/AcercaDeMi";
export default function App(){
    
  return (
    <>
      <Link to={"/"}>Mostrar Video Juegos</Link>
      <Link to={"/agregar"}>Agregar Video Juego</Link>
      <Link to={"/acerca"}>Acerca de mi </Link>

      <Routes>
          <Route path="/" element={<ListaVideoJuegos></ListaVideoJuegos>}> </Route>
          <Route path="/agregar" element={<FormularioVideoJuego></FormularioVideoJuego>}> </Route>
          <Route path="/acerca" element={<AcercaDeMi></AcercaDeMi>}> </Route>
      </Routes>
    </>
  )

}
