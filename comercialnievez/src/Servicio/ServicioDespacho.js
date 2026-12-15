import http from './http-servelet.js'

class ServicioDespacho{
     getAllDespacho() {return http.get("/despacho")}
     crearDespacho(despacho){return http.post("/despacho" , despacho)}
     actualizarDespacho(id,despacho){return http.patch(`/despacho/${id}`,despacho)}
     borrarDespacho(id){return http.delete(`/despacho/${id}`)}
    }

export default new ServicioDespacho();