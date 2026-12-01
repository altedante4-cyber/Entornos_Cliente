import React from "react";


export default function PlanSemanal({mostrarelementos}){
    // Lo que estaba pensando es traer todos los datos del json pero en App.jsx y app.jsx se lo inyecta el array a PlanSemanal
    // y este solo se encarga de mostrar los planes semanales de esta semana

    return (
        <>
            <section className="plan-semanal">
                <h2>Plan Semanal</h2>
                <div className="planes-container">
                    {mostrarelementos.length === 0 ? (
                        <p className="sin-datos">No hay planes semanales registrados.</p>
                    ) : (
                        mostrarelementos.map((item) => (
                            <div key={item.id || item.dia} className="plan-dia">
                                <h3>Día {item.dia}: {item.toca}</h3>
                                {item.ejercicios && item.ejercicios.length > 0 ? (
                                    <ul className="ejercicios-lista">
                                        {item.ejercicios.map((ejercicio, indice) => (
                                            <li key={indice} className="ejercicio-item">
                                                <span className="ejercicio-nombre">
                                                    {typeof ejercicio === 'string' ? ejercicio : ejercicio.nombre}
                                                </span>
                                                {typeof ejercicio === 'object' && ejercicio.equipamiento && (
                                                    <span className="equipamiento-badge">
                                                        {ejercicio.equipamiento}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="descanso">Día de descanso</p>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </section>
        </>
    )
}