import Swal from "sweetalert2";
import Recepcion from "../../Componentes/Recepcion";
import { useEffectEvent } from "react";
import ServicioRecepcion from "../../Servicio/ServicioRecepcion";

const RecepcionBorrar = (idrecepcionborrar , recepcion , setrecepcion  ) => {
        Swal.fire({
                title:"Estas seguro que quieres elemeinar este elemtno  ",
                text : "No pordras volver a  reinitar",
                icon: "warning",
                confirmButtonColor :"red",
                showCancelButton:true ,
                cancelButtonColor:"red",
                confirmButtonText:"Confimar",
                cancelButtonText :"Cancelar",
        }).then((resultado) => {
                        if(!resultado.isConfirmed) return ;


                        ServicioRecepcion.eliminarRecepcion(idrecepcionborrar)
                            .then(() => {
                                    Swal.fire("Eliminado correctamente")
                                    const nuevoselementosarenderizar = recepcion.filter((p) =>p.id !== idrecepcionborrar )
                                    setrecepcion(nuevoselementosarenderizar);
                            })
                            .catch(()=>{
                                    Swal.fire("No se puedo elimanr corracttmente el elmeto ")
                            })
        })


}

export default RecepcionBorrar