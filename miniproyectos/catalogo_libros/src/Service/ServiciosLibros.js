import http from './http-axios.js'

class ServiciosLibros{
     getLibros(){return http.get("/libros")}
     crearLibro(libro){return http.post("/libros",libro)}
}

export default new ServiciosLibros();