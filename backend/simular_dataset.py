"""Simula la llegada de un nuevo lote de ventas (otro dataset) a la BD.

El tablero, vigilando la base cada 10 s, mostrará el aviso de actualización.

Uso:
  python simular_dataset.py                  # ~40 ventas nuevas en los 7 días posteriores al último registro
  python simular_dataset.py --filas 100 --dias 14
  python simular_dataset.py --revertir       # elimina todo el lote simulado (restaura la BD original)
"""
import argparse
import random
import sqlite3
from datetime import date, timedelta

ARCHIVO = "Ventas_Simulacion.xlsx"
INSERTAR = (
    "INSERT INTO fact_ventas (id_tienda, folio, linea, fecha, id_producto, cantidad,"
    " precio_unitario_clp, archivo_origen, hoja_origen, fila_origen)"
    " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
)


def principal() -> None:
    p = argparse.ArgumentParser(description="Simula un nuevo lote de ventas en la BD.")
    p.add_argument("--filas", type=int, default=40, help="cantidad de ventas a generar (por defecto 40)")
    p.add_argument("--dias", type=int, default=7, help="días sobre los cuales repartirlas (por defecto 7)")
    p.add_argument("--revertir", action="store_true", help="elimina todo el lote simulado")
    args = p.parse_args()

    con = sqlite3.connect("datos/mercado_sur.sqlite")

    if args.revertir:
        n = con.execute("DELETE FROM fact_ventas WHERE archivo_origen = ?", (ARCHIVO,)).rowcount
        con.commit()
        print(f"simulación revertida: {n} filas eliminadas · total {con.execute('SELECT COUNT(*) FROM fact_ventas').fetchone()[0]} líneas")
        return

    maximo = con.execute("SELECT MAX(fecha) FROM fact_ventas").fetchone()[0]
    inicio = date.fromisoformat(maximo) + timedelta(days=1)
    tiendas = [t[0] for t in con.execute("SELECT id_tienda FROM dim_tienda")]
    productos = con.execute(
        "SELECT id_producto, MIN(precio_unitario_clp), MAX(precio_unitario_clp) FROM fact_ventas GROUP BY id_producto"
    ).fetchall()

    filas = []
    for i in range(args.filas):
        pid, precio_min, precio_max = random.choice(productos)
        precio_min, precio_max = int(precio_min), int(precio_max)
        filas.append((
            random.choice(tiendas),
            f"S-{1001 + i}",
            1,
            (inicio + timedelta(days=random.randrange(args.dias))).isoformat(),
            pid,
            random.randint(1, 8),
            random.randrange(precio_min, precio_max + 1, 10) if precio_max > precio_min else precio_min,
            ARCHIVO, "Detalle", i + 2,
        ))
    con.executemany(INSERTAR, filas)

    # registra las fechas nuevas en dim_fecha para mantener la dimensión completa
    for f in sorted({fila[3] for fila in filas}):
        d = date.fromisoformat(f)
        con.execute("INSERT OR IGNORE INTO dim_fecha (fecha, anio, mes, dia) VALUES (?, ?, ?, ?)",
                    (f, d.year, d.month, d.day))
    con.commit()

    fechas = sorted({fila[3] for fila in filas})
    total = con.execute("SELECT COUNT(*) FROM fact_ventas").fetchone()[0]
    print(f"nuevo lote: {len(filas)} ventas simuladas · {fechas[0]} -> {fechas[-1]} · total {total} lineas")


if __name__ == "__main__":
    principal()