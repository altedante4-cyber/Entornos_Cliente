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
          he aprendido a lo largo del curso. Me gusta construir soluciones
          prácticas que faciliten el trabajo diario y seguir aprendiendo cada
          día un poco más sobre React y el desarrollo web.
        </p>
        <p>
          Aquí puedes escribir tu presentación personal: tu nombre, de dónde
          eres, qué estudias, cuáles son tus intereses, tus proyectos o
          cualquier detalle que quieras compartir con quien visite la página.
        </p>

        <ul className="inicio-datos">
          <li>
            <strong>Nombre:</strong> Michael Aguilar
          </li>
          <li>
            <strong>Ubicación:</strong> Bolivia
          </li>
          <li>
            <strong>Área:</strong> Desarrollo web / React
          </li>
          <li>
            <strong>Contacto:</strong> correo@ejemplo.com
          </li>
        </ul>

        <p>
          Texto de ejemplo que puedes reemplazar libremente: me apasiona
          resolver problemas con tecnología, trabajar en equipo y transformar
          ideas en aplicaciones funcionales. Fuera del código disfruto de la
          lectura, la música y aprender cosas nuevas.
        </p>
      </article>
    </section>
  );
}
