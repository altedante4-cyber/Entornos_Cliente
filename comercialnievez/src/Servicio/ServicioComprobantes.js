import http from "./http-servelet"

class ServicioComprobantes{
     getComprobantes(){return http.get("/comprobantes") ; }
     crearComprobantes(comprobante){return http.post("/comprobantes",comprobante)}
     actualisarCombrobantes(id,comprobante) {return http.patch(`/comprobantes/${id}`,comprobante)}
}

export default new ServicioComprobantes();