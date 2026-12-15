import React, { act, useEffect, useState } from "react";
import Swal from "sweetalert2";
import ServicioRecepcion from '../Servicio/ServicioRecepcion.js'

export default function Recepcion({listarecepcion , setlistadorecepcion}) {
      
       
        function actualisar(){
            ServicioRecepcion.getAll()
                  .then((respuesta) => {
                         setlistadorecepcion(respuesta.data)
                  })
        }

        // ===== Función de Validación =====
        function validarCampos() {
            const errores = [];

            // Campos requeridos (required)
            if (!formulario.fecha || formulario.fecha.trim() === '') {
                errores.push('La fecha es obligatoria');
            }
            if (!formulario.proveedor || formulario.proveedor.trim() === '') {
                errores.push('El proveedor es obligatorio');
            }
            if (!formulario.transportista || formulario.transportista.trim() === '') {
                errores.push('El transportista es obligatorio');
            }
            if (!formulario.telefonotransportista || formulario.telefonotransportista.trim() === '') {
                errores.push('El teléfono del transportista es obligatorio');
            }
            if (!formulario.telefonoprovedor || formulario.telefonoprovedor.trim() === '') {
                errores.push('El teléfono del proveedor es obligatorio');
            }
            if (!formulario.recibidopor || formulario.recibidopor.trim() === '') {
                errores.push('El campo "Recibido por" es obligatorio');
            }
            if (!formulario.placacamion || formulario.placacamion.trim() === '') {
                errores.push('La placa del camión es obligatoria');
            }
            if (!formulario.codigoboleta || formulario.codigoboleta.trim() === '') {
                errores.push('El código de boleta es obligatorio');
            }
            if (!formulario.producto || formulario.producto.trim() === '') {
                errores.push('El producto es obligatorio');
            }
            if (!formulario.tipodeactividad || formulario.tipodeactividad.trim() === '') {
                errores.push('El tipo de actividad es obligatorio');
            }
            if (!formulario.nombretrabajadores || formulario.nombretrabajadores.trim() === '') {
                errores.push('El nombre de los trabajadores es obligatorio');
            }

            // Validaciones de número de trabajadores (min="1")
            if (formulario.numerotrabajadores === '' || formulario.numerotrabajadores === null || formulario.numerotrabajadores === undefined) {
                errores.push('El número de trabajadores es obligatorio');
            } else if (isNaN(formulario.numerotrabajadores) || parseInt(formulario.numerotrabajadores) < 1) {
                errores.push('El número de trabajadores debe ser al menos 1');
            }

            // Validaciones de normalización de teléfono
            const telefonoTransportista = formulario.telefonotransportista.replace(/\D/g, '');
            if (telefonoTransportista.length < 8 || telefonoTransportista.length > 15) {
                errores.push('El teléfono del transportista debe tener entre 8 y 15 dígitos');
            }

            const telefonoProveedor = formulario.telefonoprovedor.replace(/\D/g, '');
            if (telefonoProveedor.length < 8 || telefonoProveedor.length > 15) {
                errores.push('El teléfono del proveedor debe tener entre 8 y 15 dígitos');
            }

            // Validación de placa del camión (formato: 3 letras + 1-4 números, o 4 letras + 1-3 números en formato antiguo)
            const placaRegex = /^[A-Za-z]{3}\d{1,4}$|^[A-Za-z]{4}\d{1,3}$/;
            if (!placaRegex.test(formulario.placacamion)) {
                errores.push('La placa del camión debe tener formato válido (ej: ABC1234 o AB12345)');
            }

            // Validaciones de pesos (min="0", step="0.01")
            if (formulario.pesobruto === '' || formulario.pesobruto === null || formulario.pesobruto === undefined) {
                errores.push('El peso bruto es obligatorio');
            } else if (isNaN(parseFloat(formulario.pesobruto)) || parseFloat(formulario.pesobruto) < 0) {
                errores.push('El peso bruto debe ser un valor numérico positivo');
            }

            if (formulario.pesotara === '' || formulario.pesotara === null || formulario.pesotara === undefined) {
                errores.push('El peso tara es obligatorio');
            } else if (isNaN(parseFloat(formulario.pesotara)) || parseFloat(formulario.pesotara) < 0) {
                errores.push('El peso tara debe ser un valor numérico positivo');
            }

            // Validación del peso neto calculado (pesobruto - pesotara)
            const pesoBruto = parseFloat(formulario.pesobruto) || 0;
            const pesoTara = parseFloat(formulario.pesotara) || 0;
            const pesoNeto = pesoBruto - pesoTara;

            if (pesoNeto < 0) {
                errores.push('El peso neto no puede ser negativo (Peso Bruto debe ser mayor que Peso Tara)');
            }

            return errores;
        }

        const [erroresValidacion, setErroresValidacion] = useState([]);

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

             // Validar campos antes de guardar
             const errores = validarCampos();

             if (errores.length > 0) {
                 setErroresValidacion(errores);
                 Swal.fire({
                     title: 'Errores de Validación',
                     html: errores.map(err => `<div style="text-align: left; margin: 5px 0;">• ${err}</div>`).join(''),
                     icon: 'error',
                     confirmButtonColor: '#3085d6',
                     confirmButtonText: 'Aceptar'
                 });
                 return; // No continuar con el guardado
             }

            ServicioRecepcion.crearRecepcion(formulario)
                .then(() => {
                        Swal.fire({
                            title: 'Éxito',
                            text: 'correctamente agregado',
                            icon: 'success',
                            confirmButtonColor: '#3085d6',
                            confirmButtonText: 'Aceptar'
                        });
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
  setErroresValidacion([]);
  actualisar();
                })
                .catch((error) => console.log(error))

         }

         const handleChange = (e) => {
                const {name ,value }= e.target;

                // Campos readonly - no se pueden modificar
                if (name === 'pesoneto') {
                        return;
                }

                // Calcular peso neto automáticamente (pesobruto - pesotara)
                let nuevoFormulario = {
                        ...formulario ,
                        [name] : value ,
                };

                // Si se cambia el peso bruto o tara, recalcular el peso neto
                if (name === 'pesobruto' || name === 'pesotara') {
                        const pesoBruto = parseFloat(nuevoFormulario.pesobruto) || 0;
                        const pesoTara = parseFloat(nuevoFormulario.pesotara) || 0;
                        nuevoFormulario.pesoneto = parseFloat((pesoBruto - pesoTara).toFixed(2));
                }

                setformulario(nuevoFormulario);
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
      list="productos"
      value={formulario.producto}
      onChange={handleChange}
    />
    <datalist id="productos">
      <option value="Nieve"></option>
      <option value="Agua"></option>
      <option value="Bebidas"></option>
    </datalist>
  </div>

  <div>
    <label>Peso Bruto:</label>
    <input
      type="number"
      step="0.01"
      min="0"
      name="pesobruto"
      value={formulario.pesobruto}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Peso Tara:</label>
    <input
      type="number"
      step="0.01"
      min="0"
      name="pesotara"
      value={formulario.pesotara}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Peso Neto:</label>
    <input
      type="number"
      step="0.01"
      min="0"
      name="pesoneto"
      value={formulario.pesoneto}
      onChange={handleChange}
      readonly
    />
  </div>

  <div>
    <label>Tipo de Actividad:</label>
    <input
      type="text"
      name="tipodeactividad"
      list="actividades"
      value={formulario.tipodeactividad}
      onChange={handleChange}
    />
    <datalist id="actividades">
      <option value="Carga"></option>
      <option value="Descarga"></option>
    </datalist>
  </div>

  <div>
    <label>Número de Trabajadores:</label>
    <input
      type="number"
      min="1"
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
      step="0.01"
      min="0"
      name="pagototalporactividad"
      value={formulario.pagototalporactividad}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>Pago por Trabajador:</label>
    <input
      type="number"
      step="0.01"
      min="0"
      name="pagoportrabajador"
      value={formulario.pagoportrabajador}
      onChange={handleChange}
    />
  </div>

  <button type="submit">Guardar</button>
</form>
         )

}