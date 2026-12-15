import ServicioDespacho from "../../Servicio/ServicioDespacho";
import Swal from "sweetalert2";

const DespachoBorrar = (iddespacho, despacho, setdespacho, cerrar) => {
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
          const nuevoselementosdespachos = despacho.filter((a) => a.id !== iddespacho);
          setdespacho(nuevoselementosdespachos);

          if (typeof cerrar === "function") {
            cerrar(null);
          }

          Swal.fire(
            "¡Eliminado!",
            "El elemento ha sido eliminado.",
            "success"
          );
        })
        .catch(() => {
          Swal.fire("ERROR, No se ha borrado el despacho");
        });
    }
  });
};

export default DespachoBorrar;