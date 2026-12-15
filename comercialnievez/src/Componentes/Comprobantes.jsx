import React, { useState } from "react";
import ServicioComprobantes from "../Servicio/ServicioComprobantes";
export default function Comprobantes() {
  const [formulario, setformulario] = useState({
    numero_comprobante: "",
    fecha: "",
    pagado_a: "",
    ci_pagado_a: "",
    concepto: "",
    responsable_de_pago: "",
    ci_responsable: "",
    valor_total: "",
    moneda: "",
    tipo_cambio: "",
    suma_en_letra: "",
    metodo_pago: "",
    numero_documento: "",
    saldos: "",
  });
  
const FORMULARIO_VACIO = {
  numero_comprobante: "",
  fecha: "",
  pagado_a: "",
  ci_pagado_a: "",
  concepto: "",
  responsable_de_pago: "",
  ci_responsable: "",
  valor_total: "",
  moneda: "",
  tipo_cambio: "",
  suma_en_letra: "",
  metodo_pago: "",
  numero_documento: "",
  saldos: "",
};
  function changeformulario(e) {
    const { name, value } = e.target;
    setformulario({
      ...formulario,
      [name]: value,
    });
  }

  function guardar(e){
        e.preventDefault()
        ServicioComprobantes.crearComprobantes(formulario)
                .then((respuesta) => {
                        setformulario(FORMULARIO_VACIO);
                }).catch((error) => {
                        console.log(error);
                })

  }
  return (
    <form onSubmit={guardar}>
      <div>
        <label>NRO. DE COMPROBANTE</label>
        <input
          type="text"
          name="numero_comprobante"
          value={formulario.numero_comprobante}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Fecha</label>
        <input
          type="date"
          name="fecha"
          value={formulario.fecha}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Pagado a</label>
        <input
          type="text"
          name="pagado_a"
          value={formulario.pagado_a}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>CI Pagado a</label>
        <input
          type="text"
          name="ci_pagado_a"
          value={formulario.ci_pagado_a}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Concepto</label>
        <input
          type="text"
          name="concepto"
          value={formulario.concepto}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Responsable de pago</label>
        <input
          type="text"
          name="responsable_de_pago"
          value={formulario.responsable_de_pago}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>CI Responsable</label>
        <input
          type="text"
          name="ci_responsable"
          value={formulario.ci_responsable}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Valor total</label>
        <input
          type="number"
          step="any"
          name="valor_total"
          value={formulario.valor_total}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Moneda</label>
        <input
          type="text"
          name="moneda"
          value={formulario.moneda}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Tipo de cambio</label>
        <input
          type="number"
          step="any"
          name="tipo_cambio"
          value={formulario.tipo_cambio}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Suma en letra</label>
        <input
          type="text"
          name="suma_en_letra"
          value={formulario.suma_en_letra}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Método de pago</label>
        <input
          type="text"
          name="metodo_pago"
          value={formulario.metodo_pago}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Número de documento</label>
        <input
          type="text"
          name="numero_documento"
          value={formulario.numero_documento}
          onChange={changeformulario}
        />
      </div>

      <div>
        <label>Saldos</label>
        <input
          type="number"
          step="any"
          name="saldos"
          value={formulario.saldos}
          onChange={changeformulario}
        />
      </div>

      <button type="submit">Guardar</button>
    </form>
  );
}
