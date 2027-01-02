import React, { useState } from "react";

const DEMO = { correo: "analista@mercadosur.cl", clave: "mercado2026" };

export default function PantallaLogin({ onEntrar }) {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [verClave, setVerClave] = useState(false);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const enviar = (evento) => {
    evento.preventDefault();
    if (!correo.trim() || !clave) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }
    if (correo.trim().toLowerCase() !== DEMO.correo || clave !== DEMO.clave) {
      setError("Credenciales incorrectas. Usa la cuenta demo sugerida.");
      return;
    }
    setError(null);
    setCargando(true);
    setTimeout(() => onEntrar(correo.trim().toLowerCase()), 900);
  };

  return (
    <div className="login-pantalla">
      <aside className="login-marca">
        <div className="login-marca-contenido">
          <img className="login-logo-img" src="/logo.svg" alt="Logo de Mercado Sur" />
          <h1>Mercado Sur</h1>
          <p className="login-tagline">Plataforma de Seguimiento de Ventas</p>
          <ul className="login-datos">
            <li><strong>2</strong> tiendas · Norte y Sur</li>
            <li><strong>31.367</strong> líneas de venta limpias</li>
            <li><strong>8</strong> endpoints en la API FastAPI</li>
          </ul>
        </div>
      </aside>

      <main className="login-formulario-zona">
        <form className="login-tarjeta" onSubmit={enviar} noValidate>
          <h2>Iniciar sesión</h2>
          <p className="login-subtitulo">Accede al tablero de ventas con tu cuenta institucional.</p>

          <label className="campo">
            <span>Correo institucional</span>
            <input type="email" value={correo} autoComplete="username"
              placeholder="nombre@mercadosur.cl"
              onChange={(e) => { setCorreo(e.target.value); setError(null); }} />
          </label>

          <label className="campo">
            <span>Contraseña</span>
            <span className="campo-clave">
              <input type={verClave ? "text" : "password"} value={clave} autoComplete="current-password"
                placeholder="••••••••••"
                onChange={(e) => { setClave(e.target.value); setError(null); }} />
              <button type="button" className="campo-ojo" onClick={() => setVerClave(!verClave)}
                aria-label={verClave ? "Ocultar contraseña" : "Mostrar contraseña"}>
                {verClave ? "🙈" : "👁"}
              </button>
            </span>
          </label>

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="login-boton" disabled={cargando}>
            {cargando ? <><span className="pulso" /> Verificando…</> : "Entrar al tablero"}
          </button>

          <div className="login-demo">
            <p>Cuenta de demostración<br /><code>{DEMO.correo}</code> · <code>{DEMO.clave}</code></p>
            <button type="button" onClick={() => { setCorreo(DEMO.correo); setClave(DEMO.clave); setError(null); }}>
              Rellenar automáticamente
            </button>
          </div>

          <p className="login-nota">Simulación académica: las credenciales no se envían a ningún servidor.</p>
        </form>
      </main>
    </div>
  );
}