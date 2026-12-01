import http from './http-servelet.js'

class ServicioRecepcion{
        getAll(){return http.get("/recepcion") ;}
        crearRecepcion(recepcion){return http.post("/recepcion",recepcion)}
}

export default new ServicioRecepcion();