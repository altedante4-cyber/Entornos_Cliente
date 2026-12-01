import http from '../Servicios/http-axios.js'

class ServiciosFrases {
    getAll(){return http.get("/mensajes")}
    getRutina(){return http.get("/rutinasemanal")}
    crearrutinan(rutina){
            return http.post("/rutinadia",rutina)
    }

    getrutinaSemanal(){return http.get("/plansemanal")}
}

export default new ServiciosFrases();