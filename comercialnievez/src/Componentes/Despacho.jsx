import React, { useState } from "react";
import ServicioDespacho from "../Servicio/ServicioDespacho";
export default function Despacho(){
  const [formulario, setformulario] = useState({
  nrodedespacho: '',
  fecha: '', // Formato YYYY-MM-DD para input type="date"
  hora: '',       // Formato HH:MM para input type="time"
  cliente: '',
  chofer: '',
  licenciabrevet: '',
  marca: '',
  placa: '',
  forpeso : [] ,
});

const [subformulario, setsubformulario] = useState({
  destino: '',
  valordelquintal: 46,
  pesobruto: '',
  pesotara: '',
  pesoneto: '',
  pesoliquido: '',
  producto: '',
  propietario: '',
  calidad: 'Primera',
  lote: '',
  cantidadquintales: '',
  sumarquintales: ''
});

const [carritotemp , setcarritotemp ] = useState([])
const handleChangeformulario=(e) => {
        const {name , value  } = e.target ;
        setformulario({
             ...formulario ,
             [name] : value 
        })
    }

    const handleChangesubformulario=(e) => {
        const {name , value  } = e.target ;
        setsubformulario({
             ...subformulario ,
             [name] : value 
        })
    }

    function agregarsubFormulario(e){
            e.preventDefault()
            // no entender la logica aqui
            setcarritotemp({...carritotemp , subformulario });

    }
function agregarformulario(e) {
  e.preventDefault();

  // 1. Armamos el objeto completo al instante (sin esperar a setformulario)
  const datosParaEnviar = {
    ...formulario,
    forpeso: carritotemp // Convierte la lista de productos a texto JSON
    // NOTA: Si tu backend espera el arreglo directo en lugar de texto, usa: forpeso: carritotemp
  };

  // 2. Actualizamos el estado visual
  setformulario(datosParaEnviar);

  // 3. Enviamos el objeto ya actualizado al backend
  ServicioDespacho.crearDespacho(datosParaEnviar)
    .then(() => alert("Se creó correctamente despacho"))
    .catch((error) => alert(error));
}

       return (
      <form onSubmit={agregarformulario}>
        <div>
          <label>Nro. de Despacho:</label>
          <input
            type="text"
            name="nrodedespacho"
            value={formulario.nrodedespacho}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Fecha:</label>
          <input
            type="date"
            name="fecha"
            value={formulario.fecha}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Hora:</label>
          <input
            type="time"
            name="hora"
            value={formulario.hora}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Cliente:</label>
          <input
            type="text"
            name="cliente"
            value={formulario.cliente}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Chofer:</label>
          <input
            type="text"
            name="chofer"
            value={formulario.chofer}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Licencia / Brevet:</label>
          <input
            type="text"
            name="licenciabrevet"
            value={formulario.licenciabrevet}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Marca:</label>
          <input
            type="text"
            name="marca"
            value={formulario.marca}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Placa:</label>
          <input
            type="text"
            name="placa"
            value={formulario.placa}
            onChange={handleChangeformulario}
          />
        </div>

        <div>
          <label>Destino:</label>
          <input
            type="text"
            name="destino"
            value={subformulario.destino}
            onChange={handleChangesubformulario}
          />
        </div>

        <h3>Pesos (Opcional)</h3>
        <div>
          <label>Valor del Quintal (KG):</label>
          <input
            type="number"
            step="any"
            name="valordelquintal"
            value={subformulario.valordelquintal}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Bruto (KG):</label>
          <input
            type="number"
            step="any"
            name="pesobruto"
            value={subformulario.pesobruto}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Tara (KG):</label>
          <input
            type="number"
            step="any"
            name="pesotara"
            value={subformulario.pesotara}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Neto (KG):</label>
          <input
            type="number"
            step="any"
            name="pesoneto"
            value={subformulario.pesoneto}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Líquido (KG):</label>
          <input
            type="number"
            step="any"
            name="pesoliquido"
            value={subformulario.pesoliquido}
            onChange={handleChangesubformulario}
          />
        </div>

        <h3>Agregar Producto al Despacho</h3>
        <div>
          <label>Producto:</label>
          <input
            type="text"
            name="producto"
            value={subformulario.producto}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Propietario:</label>
          <input
            type="text"
            name="propietario"
            value={subformulario.propietario}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Calidad:</label>
          <select
            name="calidad"
            value={subformulario.calidad}
            onChange={handleChangesubformulario}
          >
            <option value="Primera">Primera</option>
            <option value="Segunda">Segunda</option>
            <option value="Tercera">Tercera</option>
          </select>
        </div>

        <div>
          <label>Lote:</label>
          <input
            type="text"
            name="lote"
            value={subformulario.lote}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Cantidad (Quintales):</label>
          <input
            type="number"
            step="any"
            name="cantidadquintales"
            value={subformulario.cantidadquintales}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Sumar Quintales (Opc.):</label>
          <input
            type="text"
            name="sumarquintales"
            value={subformulario.sumarquintales}
            onChange={handleChangesubformulario}
          />
        </div>

        <button type="button" onClick={agregarsubFormulario}>
          + Agregar
        </button>

        <hr />

        <button type="submit">Guardar Despacho</button>
      </form>
    );


}