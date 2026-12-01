import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import FormularioLibros from './Componentes/FormularioLIbros'
import ListaLibros from './Componentes/ListaLibros'


export default function App(){

return (
   <>
        <Link to="/">Inicio</Link>
        <Link to="/agregar">Agregar Libro</Link>
        <Link to="/acerca">Acerca de </Link>


      <Routes>
        <Route path='/'></Route>
        <Route path="/agregar" element={<FormularioLibros></FormularioLibros>}></Route>
        <Route path="/acerca" element={<ListaLibros></ListaLibros>}></Route>

      </Routes>
   </>
)


}