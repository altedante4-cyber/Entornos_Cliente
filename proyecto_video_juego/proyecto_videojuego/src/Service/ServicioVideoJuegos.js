import http from '../Service/http-axios.js';

class ServicioVideoJuegos{
     getVideoJuegos(){return http.get("/videojuegos")}
     crearVideoJuego(nuevoJuego){return http.post("/videojuegos",nuevoJuego)}
}

export default new ServicioVideoJuegos();