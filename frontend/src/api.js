
const numero = new Intl.NumberFormat("es-CL");

export const formatearNumero = (valor) =>
  numero.format(valor ?? 0);

export const formatearPorcentaje = (valor) =>
  valor === null || valor === undefined
    ? "s/d"
    : `${valor}%`;

export const formatearFecha = (valor) => {
  if (!valor) return "Sin fecha";
  return valor;
};

async function pedir(ruta) {
  const respuesta = await fetch(ruta);

  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status} en ${ruta}`);
  }

  return respuesta.json();
}

export const cargarSalud = () =>
  pedir("/api/salud");

export async function cargarTablero() {
  const [kpis, prevision, comuna, serie, limitaciones] =
    await Promise.all([
      pedir("/api/kpis"),
      pedir("/api/inasistencias/prevision"),
      pedir("/api/inasistencias/comuna"),
      pedir("/api/serie"),
      pedir("/api/limitaciones"),
    ]);

  return {
    kpis,
    prevision: prevision.resultados,
    comuna: comuna.resultados,
    serie: serie.series,
    limitaciones,
  };
}