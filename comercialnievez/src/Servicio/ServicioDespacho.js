import http from './http-servelet.js'

class ServicioDespacho{
     getAllDespacho() {return http.get("/despacho")}
     crearDespacho(despacho){return http.post("/despacho" , despacho)}
    }

export default new ServicioDespacho();