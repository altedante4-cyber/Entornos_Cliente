import React from "react";

export default function Inicio() {
  return (
    <section className="inicio">
      <div className="inicio-hero">
        <h1>Comercial Nieves</h1>
        <p>
          Gestión de recepción, despacho y comprobantes de nuestra empresa. Un
          espacio pensado para organizar el día a día de forma simple y clara.
        </p>
      </div>

      <article className="inicio-autor">
        <h2>Sobre mí</h2>
        <p>
          Hola, soy Michael Aguilar. Este proyecto nace como parte de mi
          formación en desarrollo de aplicaciones y reúne las herramientas que
          he aprendido a lo largo del curso.
        </p>
        

        <ul className="inicio-datos">
          <li>
            <strong>Nombre:</strong> Michael Aguilar
          </li>
          
          <li>
            <strong>Área:</strong> Desarrollo web / React
          </li>
         
        </ul>
      </article>
    </section>
  );
}
