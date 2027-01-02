
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  cargarSalud,
  cargarTablero,
  formatearNumero,
  formatearPorcentaje,
} from "./api.js";

function Tarjeta({ titulo, valor, detalle }) {
  return (
    <article className="kpi">
      <p className="kpi-titulo">{titulo}</p>
      <strong className="kpi-valor">{valor}</strong>
      {detalle && <p className="kpi-pie">{detalle}</p>}
    </article>
  );
}

function GraficoBarras({ titulo, descripcion, datos, nombre }) {
  return (
    <section className="panel">
      <div className="panel-cabecera">
        <div>
          <h2>{titulo}</h2>
          <p>{descripcion}</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={datos}
          margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={nombre} interval={0} angle={-25} textAnchor="end" height={65} tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={(valor) => `${valor}%`} domain={[0, "auto"]} />
          <Tooltip formatter={(valor) => [`${valor}%`, "Inasistencia"]} />
          <Bar dataKey="porcentaje" fill="#2563eb" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}


export default function App() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    Promise.all([cargarSalud(), cargarTablero()])
      .then(([salud, tablero]) => {
        setDatos({ salud, ...tablero });
        setError(null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) {
    return <p className="aviso">Conectando con Clínica Aleph...</p>;
  }

  if (error) {
    return (
      <p className="aviso error">
        No se pudo cargar la información: {error}.
        Comprueba que la API esté funcionando.
      </p>
    );
  }

  const { kpis, prevision, comuna, serie, limitaciones, salud } = datos;

  return (
    <div className="app">
      <header className="topbar">
        <div className="marca">
          <div>
            <p className="marca-nombre">CLÍNICA ALEPH</p>
            <p className="marca-tag">
              Panel de análisis de inasistencias
            </p>
          </div>
        </div>
        <span className="vivo">
          <span className="pulso" /> API conectada
        </span>
      </header>

      <main className="contenido">
        <section className="kpis">
          <Tarjeta
            titulo="Total de atenciones"
            valor={formatearNumero(kpis.total_atenciones)}
          />
          <Tarjeta
            titulo="Inasistencias"
            valor={formatearNumero(kpis.inasistencias)}
          />
          <Tarjeta
            titulo="Porcentaje de inasistencia"
            valor={formatearPorcentaje(kpis.porcentaje_inasistencia)}
            detalle="Sobre el total de atenciones"
          />
          <Tarjeta
            titulo="Atenciones realizadas"
            valor={formatearNumero(kpis.atendidas)}
          />
        </section>

        <div className="rejilla rejilla-principal">
          <GraficoBarras
            titulo="Inasistencia según previsión"
            descripcion="Porcentaje de inasistencia por tipo de previsión"
            datos={prevision}
            nombre="prevision"
          />

          <GraficoBarras
            titulo="Inasistencia según comuna"
            descripcion="Porcentaje de inasistencia por comuna"
            datos={comuna}
            nombre="comuna"
          />
        </div>

        <section className="panel panel-ancha">
          <div className="panel-cabecera">
            <div>
              <h2>Evolución semanal de inasistencias</h2>
              <p>Cantidad de inasistencias por semana de reserva</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={serie}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="semana" tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="inasistencias"
                name="Inasistencias"
                fill="#0e7490"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </section>

                <section className="panel panel-ancha">
          <div className="panel-cabecera">
            <div>
              <h2>Hallazgos principales</h2>
              <p>Resultados del análisis de inasistencias</p>
            </div>
          </div>

          <div className="hallazgo">
            <h3>Según previsión</h3>
            <p>
              Isapre presenta la mayor tasa de inasistencia, con un 12,04%,
              seguida de Particular (11,57%) y Fonasa (10,86%).
            </p>
          </div>

          <div className="hallazgo">
            <h3>Según comuna</h3>
            <p>
              Ñuñoa registra la mayor tasa de inasistencia (14,38%),
              mientras que San Joaquín presenta la menor (8,91%).
            </p>
          </div>

          <div className="hallazgo">
            <h3>Sobre la anticipación</h3>
            <p>
              No fue posible evaluar si la anticipación influye en las
              inasistencias, porque los datos no identifican una fecha
              de cita programada.
            </p>
          </div>
        </section>
        <section className="panel panel-ancha">
          <div className="panel-cabecera">
            <div>
              <h2>Limitaciones del análisis</h2>
              <p>Información importante para interpretar los resultados</p>
            </div>
          </div>
          <p>
            <strong>Anticipación de la cita:</strong>{" "}
            {limitaciones.anticipacion}
          </p>
          <p>
            <strong>Denominador:</strong>{" "}
            {kpis.denominador}.
          </p>
          <p>
            <strong>Base de datos:</strong>{" "}
            {salud.base} · {formatearNumero(salud.total_atenciones)} registros.
          </p>
        </section>
      </main>

      <footer className="pie">
        Fuente: Base de datos SQLite · API FastAPI · Clínica Aleph
      </footer>
    </div>
  );
}

