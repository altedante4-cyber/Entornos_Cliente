import Header from "./Componentes/Header"
import {Routes , Route} from 'react-router-dom'
import Inicio from './Componentes/Inicio'
import { useState, useEffect } from "react"
import RegistrarEjercicio from "./Componentes/RegistrarEjercicio"
import Footer from './Componentes/Footer'
import ServiciosFrases from "./Servicios/ServiciosFrases"
import PlanSemanal from "./Componentes/PlanSemanal"
export default function App(){
        const [registrarejercicio , setejercicios ] = useState([])
        const [cargardatosrutinadiaria , setcargardatosrutinadiaria ] = useState([])
        function agregarEjercicio(nuevoEjercicio){
            setejercicios((anteriores) => [...anteriores, nuevoEjercicio])
        }

        useEffect(() => {
                // Cargar datos del plan semanal al iniciar
                ServiciosFrases.getrutinaSemanal()
                    .then((respuesta) => {
                            setcargardatosrutinadiaria(respuesta.data)
                    })
                    .catch((error) => {
                            console.error("Error al cargar el plan semanal:", error);
                    })
            }, [])
        return(
            <>
                <Header></Header>

                <Routes>
                    <Route path="/inicio" element={<Inicio></Inicio>}></Route>
                    <Route path="/RegistrarEjercicio"  element={<RegistrarEjercicio mostrarejercicio={registrarejercicio} registrarejercicio={agregarEjercicio}></RegistrarEjercicio>}></Route>
                    <Route path="/PlanSemanal" element={<PlanSemanal mostrarelementos={cargardatosrutinadiaria}></PlanSemanal>}></Route>
                </Routes>

                <Footer></Footer>
            </>
        )

}