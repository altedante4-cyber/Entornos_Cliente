import React from "react";

export default function ItemProducto({listaproductositem }){
        const totalproducto = listaproductositem.length ;
        const totalpendientes = listaproductositem.filter((item) => item.estado === "pendiente");

        return (
            <header className="app-header">
                <h1>Mi Lista de la Compra <span className="badge">{totalproducto} | {totalpendientes.length}</span> </h1>
            </header>
        )
}