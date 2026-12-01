import React, { useState } from "react";
import ServicioRecepcion from '../Servicio/ServicioRecepcion.js'

export default function Recepcion() {

         const [formulario , setformulario ] = useState({
                fecha :'',
                proveedor :'',
                transportista : '',
                telefonotransportista : '',
                telefonoprovedor : '',
                recibidopor : '',
                placacamion : '',
                codigoboleta : '',
                producto :'',
                pesobruto:'',
                pesotara : '',
                pesoneto:'',
                tipodeactividad :'',
                numerotrabajadores :'',
                nombretrabajadores :'',
                pagototalporactividad :'',
                pagoportrabajador:''

         })

         function guardardatos(e){
             e.preventDefault();
            ServicioRecepcion.crearRecepcion(formulario)
                .then(() => {
                        alert("correctamnete agregado")
                        setformulario({
        fecha: '',
        proveedor: '',
        transportista: '',
        telefonotransportista: '',
        telefonoprovedor: '',
        recibidopor: '',
        placacamion: '',
        codigoboleta: '',
        producto: '',
        pesobruto: '',
        pesotara: '',
        pesoneto: '',
        tipodeactividad: '',
        numerotrabajadores: '',
        nombretrabajadores: '',
        pagototalporactividad: '',
        pagoportrabajador: ''
      });
                })
                .catch((error) => console.log(error))

         }

         const handleChange = (e) => {
                const {name ,value }= e.target 
                setformulario({
                        ...formulario ,
                        [name] : value ,
                });
         }

         return (
                <form onSubmit={guardardatos}>
  <div>
    <label>Fecha:</label>
    <input
      type="date"
      name="fecha"
      value={formulario.fecha}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Proveedor:</label>
    <input
      type="text"
      name="proveedor"
      value={formulario.proveedor}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Transportista:</label>
    <input
      type="text"
      name="transportista"
      value={formulario.transportista}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Teléfono Transportista:</label>
    <input
      type="tel"
      name="telefonotransportista"
      value={formulario.telefonotransportista}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Teléfono Proveedor:</label>
    <input
      type="tel"
      name="telefonoprovedor"
      value={formulario.telefonoprovedor}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Recibido por:</label>
    <input
      type="text"
      name="recibidopor"
      value={formulario.recibidopor}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Placa Camión:</label>
    <input
      type="text"
      name="placacamion"
      value={formulario.placacamion}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Código Boleta:</label>
    <input
      type="text"
      name="codigoboleta"
      value={formulario.codigoboleta}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Producto:</label>
    <input
      type="text"
      name="producto"
      value={formulario.producto}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Peso Bruto:</label>
    <input
      type="number"
      step="any"
      name="pesobruto"
      value={formulario.pesobruto}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Peso Tara:</label>
    <input
      type="number"
      step="any"
      name="pesotara"
      value={formulario.pesotara}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Peso Neto:</label>
    <input
      type="number"
      step="any"
      name="pesoneto"
      value={formulario.pesoneto}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Tipo de Actividad:</label>
    <input
      type="text"
      name="tipodeactividad"
      value={formulario.tipodeactividad}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Número de Trabajadores:</label>
    <input
      type="number"
      name="numerotrabajadores"
      value={formulario.numerotrabajadores}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Nombre Trabajadores:</label>
    <input
      type="text"
      name="nombretrabajadores"
      value={formulario.nombretrabajadores}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Pago Total por Actividad:</label>
    <input
      type="number"
      step="any"
      name="pagototalporactividad"
      value={formulario.pagototalporactividad}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Pago por Trabajador:</label>
    <input
      type="number"
      step="any"
      name="pagoportrabajador"
      value={formulario.pagoportrabajador}
      onChange={handleChange}
    />
  </div>

  <button type="submit">Guardar</button>
</form>
         )

}