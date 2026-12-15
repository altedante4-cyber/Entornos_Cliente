import http from './http-servlet'

class AgregarProducto {
     listarProducto(){return http.get("/productos")}
      agregarProducto(producto){return http.post("/productos" , producto)}
      eliminarProducto(idelemento){return http.delete(`/productos/${idelemento}`)}
      actualisarproducto(idproducto,campoactualisar){return http.patch(`/productos/${idproducto}`,campoactualisar)}
}

export default new AgregarProducto()