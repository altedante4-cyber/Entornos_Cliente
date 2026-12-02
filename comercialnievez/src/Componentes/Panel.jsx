import React from 'react'
import {Link} from 'react-router-dom'
export default function Panel(){
     return (
            <> 
                <div>
                        <button><Link to="/inicio">Inicio</Link></button>
                        <button><Link to="/recepcion">Recepcion</Link></button>
                        <button><Link to="despacho">Despacho</Link></button>
                        <button><Link to="comprobantes">Comprobantes</Link></button>
                        <button><Link to="/admin">Admin</Link></button>
                        <button><Link to="/listarecepcion">ListaRecepcion</Link></button>

                </div>
            
            </>
     )
    
}