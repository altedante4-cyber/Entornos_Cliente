// es js por que no hay mostrar nada  pero si deseamos editar pues tendremos que mostrar un html y necesitaria se un jsx

import ServicioDespacho from "../Servicio/ServicioDespacho";
import Swal from "sweetalert2";

const DespachoBorrar = (iddespacho, despacho, setdespacho) => {
 
Swal.fire({
    title: "¿Estás seguro?",
    text: "No podrás revertir esta acción",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
        ServicioDespacho.borrarDespacho(iddespacho)
        .then(() => {
          Swal.fire("Despacho borrado correctamente");
          console.log(iddespacho)
          const nuevoselementosdespachos = despacho.filter((a) => a.id !== iddespacho);
          setdespacho(nuevoselementosdespachos);
          Swal.fire(
            "¡Eliminado!",
            "El elemento ha sido eliminado.",
            "success"
          );
        })
        .catch(() => {
          Swal.fire("ERROR, No se ha borrado la afición");
        });           
    }
  });
};

export default DespachoBorrar;

