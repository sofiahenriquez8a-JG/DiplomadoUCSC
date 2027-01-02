import sqlite3
import pandas as pd
from pathlib import Path

CARPETA = Path(__file__).resolve().parent
DATOS = CARPETA.parent / "datos"
BASE = CARPETA / "datos" / "clinica_aleph.sqlite"

pacientes = pd.read_csv(DATOS / "pacientes.csv")
atenciones = pd.read_csv(DATOS / "atenciones.csv")
agenda = pd.read_csv(DATOS / "agenda.csv")

# Eliminar atenciones duplicadas
atenciones = atenciones.drop_duplicates()

# Crear carpeta si no existe
BASE.parent.mkdir(parents=True, exist_ok=True)

# Guardar las tablas en SQLite
with sqlite3.connect(BASE) as conexion:
    pacientes.to_sql("pacientes", conexion, if_exists="replace", index=False)
    atenciones.to_sql("atenciones", conexion, if_exists="replace", index=False)
    agenda.to_sql("agenda", conexion, if_exists="replace", index=False)

print("Base de datos Clínica Aleph creada correctamente.")