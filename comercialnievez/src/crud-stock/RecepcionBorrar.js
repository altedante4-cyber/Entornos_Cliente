import Swal from "sweetalert2";
import Recepcion from "../Componentes/Recepcion";
import { useEffectEvent } from "react";
import ServicioRecepcion from "../Servicio/ServicioRecepcion";

const RecepcionBorrar = (idrecepcion , recepcion , setrecepcion ) => {
        Swal.fire({
                title:"Estas seguro que quieres elemeinar este elemtno  ",
                text : "No pordras volver a  reinitar",
                icon: "warning",
                confirmButtonColor :"red",
                cancelButtonColor:"red",
                confirmButtonText:"Confimar",
                cancelButtonText :"Cancelar",
        }).then((resultado) => {
                if(resultado.isConfirmed){
                    ServicioRecepcion.eliminarRecepcion(idrecepcion)
                            .then(() => {
                                    Swal.fire("Eliminado correctamente")
                                    const nuevoselementosarenderizar = recepcion.filter((p) =>p.id !== idrecepcion )
                                    setrecepcion(nuevoselementosarenderizar);
                            })
                            .catch(()=>{
                                    Swal.fire("No se puedo elimanr corracttmente el elmeto ")
                            })
                }
        })


}

export default RecepcionBorrar