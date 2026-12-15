import React, { useState } from "react";
import ServicioDespacho from "../Servicio/ServicioDespacho";
import Swal from "sweetalert2";
export default function Despacho({alGuardar}){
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
const limpiarformulario = {
    nrodedespacho: '',
  fecha: '', // Formato YYYY-MM-DD para input type="date"
  hora: '',       // Formato HH:MM para input type="time"
  cliente: '',
  chofer: '',
  licenciabrevet: '',
  marca: '',
  placa: '',
  forpeso : [] ,
}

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

// ===== Función de Validación =====
const validarFormulario = () => {
  const errores = [];

  // Validaciones del formulario principal (campos requeridos)
  if (!formulario.nrodedespacho || formulario.nrodedespacho.trim() === '') {
    errores.push('El número de despacho es obligatorio');
  }
  if (!formulario.fecha || formulario.fecha.trim() === '') {
    errores.push('La fecha es obligatoria');
  }
  if (!formulario.hora || formulario.hora.trim() === '') {
    errores.push('La hora es obligatoria');
  }
  if (!formulario.cliente || formulario.cliente.trim() === '') {
    errores.push('El cliente es obligatorio');
  }
  if (!formulario.chofer || formulario.chofer.trim() === '') {
    errores.push('El chofer es obligatorio');
  }
  if (!formulario.placa || formulario.placa.trim() === '') {
    errores.push('La placa del vehículo es obligatoria');
  }

  // Validación de placa del vehículo (formato: 3 letras + 1-4 números, o 4 letras + 1-3 números en formato antiguo)
  const placaRegex = /^[A-Za-z]{3}\d{1,4}$|^[A-Za-z]{4}\d{1,3}$/;
  if (!placaRegex.test(formulario.placa)) {
    errores.push('La placa del vehículo debe tener formato válido (ej: ABC1234 o AB12345)');
  }

  // Validaciones del subformulario (campos requeridos)
  if (!subformulario.destino || subformulario.destino.trim() === '') {
    errores.push('El destino es obligatorio');
  }
  if (!subformulario.producto || subformulario.producto.trim() === '') {
    errores.push('El producto es obligatorio');
  }
  if (!subformulario.propietario || subformulario.propietario.trim() === '') {
    errores.push('El propietario es obligatorio');
  }
  if (!subformulario.lote || subformulario.lote.trim() === '') {
    errores.push('El lote es obligatorio');
  }
  if (!subformulario.cantidadquintales || subformulario.cantidadquintales === '') {
    errores.push('La cantidad de quintales es obligatoria');
  } else if (isNaN(parseFloat(subformulario.cantidadquintales)) || parseFloat(subformulario.cantidadquintales) < 0) {
    errores.push('La cantidad de quintales debe ser un valor numérico positivo');
  }

  // Validaciones de pesos (si se ingresan)
  if (subformulario.pesobruto !== '' && subformulario.pesobruto !== null && subformulario.pesobruto !== undefined) {
    if (isNaN(parseFloat(subformulario.pesobruto)) || parseFloat(subformulario.pesobruto) < 0) {
      errores.push('El peso bruto debe ser un valor numérico positivo');
    }
  }
  if (subformulario.pesotara !== '' && subformulario.pesotara !== null && subformulario.pesotara !== undefined) {
    if (isNaN(parseFloat(subformulario.pesotara)) || parseFloat(subformulario.pesotara) < 0) {
      errores.push('El peso tara debe ser un valor numérico positivo');
    }
  }

  return errores;
};
const limpiarsubformulario = {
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
}

const [carritotemp , setcarritotemp ] = useState([])
const handleChangeformulario=(e) => {
        const {name , value  } = e.target ;
        setformulario({
             ...formulario ,
             [name] : value 
        })
    }

    const handleChangesubformulario=(e) => {
        const {name , value  } = e.target;

        // Campos readonly - no se pueden modificar
        if (name === 'pesoneto' || name === 'pesoliquido') {
            return;
        }

        // Calcular peso neto automáticamente (pesobruto - pesotara)
        let nuevoSubformulario = {
             ...subformulario,
             [name] : value
        };

        // Si se cambia el peso bruto o tara, recalcular el peso neto
        if (name === 'pesobruto' || name === 'pesotara') {
             const pesoBruto = parseFloat(nuevoSubformulario.pesobruto) || 0;
             const pesoTara = parseFloat(nuevoSubformulario.pesotara) || 0;
             nuevoSubformulario.pesoneto = parseFloat((pesoBruto - pesoTara).toFixed(2));
        }

        // Calcular peso líquido automáticamente (pesobruto - pesoneto)
        if (name === 'pesobruto' || name === 'pesoneto') {
             const pesoBruto = parseFloat(nuevoSubformulario.pesobruto) || 0;
             const pesoNeto = parseFloat(nuevoSubformulario.pesoneto) || 0;
             nuevoSubformulario.pesoliquido = parseFloat((pesoBruto - pesoNeto).toFixed(2));
        }

        setsubformulario(nuevoSubformulario);
    }

    function agregarsubFormulario(e){
            e.preventDefault();

            // Validar campos del subformulario
            const errores = validarFormulario();

            if (errores.length > 0) {
                Swal.fire({
                    title: 'Errores de Validación',
                    html: errores.map(err => `<div style="text-align: left; margin: 5px 0;">• ${err}</div>`).join(''),
                    icon: 'error',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'Aceptar'
                });
                return;
            }

            setcarritotemp([...carritotemp, subformulario]);
            // Limpiar subformulario después de agregar
            setsubformulario({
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

    }
function agregarformulario(e) {
  e.preventDefault();

  // Validar campos del formulario principal
  const errores = validarFormulario();

  if (errores.length > 0) {
    Swal.fire({
        title: 'Errores de Validación',
        html: errores.map(err => `<div style="text-align: left; margin: 5px 0;">• ${err}</div>`).join(''),
        icon: 'error',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'Aceptar'
    });
    return;
  }

  // Validar que haya al menos un elemento en el carrito
  if (carritotemp.length === 0) {
    Swal.fire({
        title: 'Advertencia',
        text: 'Debe agregar al menos un producto al despacho',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'Aceptar'
    });
    return;
  }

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
    .then(() => {
           Swal.fire({
               title: 'Éxito',
               text: 'se ha modificado correctamente los elementos',
               icon: 'success',
               confirmButtonColor: '#3085d6',
               confirmButtonText: 'Aceptar'
           });
           if(alGuardar) alGuardar()
           setcarritotemp([])
           setformulario(limpiarformulario)
           setsubformulario(limpiarsubformulario)
    })
    .catch((error) => {
        console.error(error);
        Swal.fire({
            title: 'Error',
            text: 'Ocurrió un error al guardar el despacho',
            icon: 'error',
            confirmButtonColor: '#d33',
            confirmButtonText: 'Aceptar'
        });
    });
}

       return (
        <>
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
            step="0.01"
            min="0"
            name="pesobruto"
            value={subformulario.pesobruto}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Tara (KG):</label>
          <input
            type="number"
            step="0.01"
            min="0"
            name="pesotara"
            value={subformulario.pesotara}
            onChange={handleChangesubformulario}
          />
        </div>

        <div>
          <label>Peso Neto (KG):</label>
          <input
            type="number"
            step="0.01"
            min="0"
            name="pesoneto"
            value={subformulario.pesoneto}
            onChange={handleChangesubformulario}
            readonly
          />
        </div>

        <div>
          <label>Peso Líquido (KG):</label>
          <input
            type="number"
            step="0.01"
            min="0"
            name="pesoliquido"
            value={subformulario.pesoliquido}
            onChange={handleChangesubformulario}
            readonly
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
    
    
    {carritotemp.length === 0 ? (
  <p>No hay elementos</p>
) : (
  <table>
    <thead>
      <tr>
        <th>destino</th>
        <th>valordelquintal</th>
        <th>pesobruto</th>
        <th>pesotara</th>
        <th>pesoneto</th>
        <th>pesoliquido</th>
        <th>producto</th>
        <th>propietario</th>
        <th>calidad</th>
        <th>lote</th>
        <th>cantidadquintales</th>
        <th>sumarquintales</th>
      </tr>
    </thead>
    <tbody>
      {carritotemp.map((item, index) => (
        <tr key={index}>
          <td>{item.destino}</td>
          <td>{item.valordelquintal}</td>
          <td>{item.pesobruto}</td>
          <td>{item.pesotara}</td>
          <td>{item.pesoneto}</td>
          <td>{item.pesoliquido}</td>
          <td>{item.producto}</td>
          <td>{item.propietario}</td>
          <td>{item.calidad}</td>
          <td>{item.lote}</td>
          <td>{item.cantidadquintales}</td>
          <td>{item.sumarquintales}</td>
        </tr>
      ))}
    </tbody>
  </table>
)}
          
        </>
       )
      
}