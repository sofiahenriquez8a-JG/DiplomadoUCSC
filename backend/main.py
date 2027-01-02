import logging
import sqlite3
from contextlib import closing
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse

CARPETA = Path(__file__).resolve().parent
BASE = CARPETA / "datos" / "clinica_aleph.sqlite"

logger = logging.getLogger("uvicorn.error")

app = FastAPI(
    title="Clínica Aleph - API de inasistencias",
    version="1.0.0"
)
@app.get("/", include_in_schema=False)
def inicio():
    return RedirectResponse(url="/docs")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


def _consultar(sql: str, parametros=None) -> list[dict]:
    """Ejecuta consultas de solo lectura en SQLite."""
    try:
        with closing(
            sqlite3.connect(BASE.as_uri() + "?mode=ro", uri=True)
        ) as conexion:
            conexion.row_factory = sqlite3.Row
            return [
                dict(fila)
                for fila in conexion.execute(
                    sql, parametros or {}
                ).fetchall()
            ]

    except sqlite3.Error as error:
        logger.exception("Error consultando la base de datos")
        raise HTTPException(
            status_code=503,
            detail="La base de datos de Clínica Aleph no está disponible."
        ) from error


@app.get("/api/salud")
def salud():
    filas = _consultar(
        "SELECT COUNT(*) AS total FROM atenciones"
    )
    return {
        "estado": "ok",
        "base": BASE.name,
        "total_atenciones": filas[0]["total"]
    }


@app.get("/api/kpis")
def kpis():
    filas = _consultar("""
        SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN estado = 'No asistió' THEN 1 ELSE 0 END)
                AS inasistencias,
            SUM(CASE WHEN estado = 'Atendida' THEN 1 ELSE 0 END)
                AS atendidas,
            SUM(CASE WHEN estado = 'Cancelada' THEN 1 ELSE 0 END)
                AS canceladas
        FROM atenciones
    """)

    resultado = filas[0]
    total = resultado["total"] or 0
    inasistencias = resultado["inasistencias"] or 0

    porcentaje = round(
        inasistencias / total * 100, 2
    ) if total else 0

    return {
        "total_atenciones": total,
        "inasistencias": inasistencias,
        "atendidas": resultado["atendidas"] or 0,
        "canceladas": resultado["canceladas"] or 0,
        "porcentaje_inasistencia": porcentaje,
        "denominador": "Total de atenciones, incluidas las canceladas"
    }


@app.get("/api/inasistencias/prevision")
def inasistencias_prevision():
    filas = _consultar("""
        SELECT
            "previsión" AS prevision,
            COUNT(*) AS total_atenciones,
            SUM(CASE WHEN estado = 'No asistió' THEN 1 ELSE 0 END)
                AS inasistencias,
            ROUND(
                100.0 *
                SUM(CASE WHEN estado = 'No asistió' THEN 1 ELSE 0 END)
                / COUNT(*), 2
            ) AS porcentaje
        FROM atenciones
        GROUP BY "previsión"
        ORDER BY porcentaje DESC
    """)

    return {"resultados": filas}


@app.get("/api/inasistencias/comuna")
def inasistencias_comuna():
    filas = _consultar("""
        SELECT
            p.comuna,
            COUNT(*) AS total_atenciones,
            SUM(CASE WHEN a.estado = 'No asistió' THEN 1 ELSE 0 END)
                AS inasistencias,
            ROUND(
                100.0 *
                SUM(CASE WHEN a.estado = 'No asistió' THEN 1 ELSE 0 END)
                / COUNT(*), 2
            ) AS porcentaje
        FROM atenciones AS a
        JOIN pacientes AS p
            ON a.id_paciente = p.id_paciente
        GROUP BY p.comuna
        ORDER BY porcentaje DESC
    """)

    return {"resultados": filas}


@app.get("/api/serie")
def serie():
    filas = _consultar("""
        SELECT
            strftime('%Y-%W', fecha_reserva) AS semana,
            COUNT(*) AS inasistencias
        FROM atenciones
        WHERE estado = 'No asistió'
          AND fecha_reserva IS NOT NULL
        GROUP BY semana
        ORDER BY semana
    """)

    return {"series": filas}


@app.get("/api/limitaciones")
def limitaciones():
    return {
        "anticipacion": (
            "No disponible: los datos no contienen una fecha "
            "de cita programada identificable para calcular "
            "la anticipación."
        )
    }