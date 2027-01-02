# Clínica Aleph – Análisis de inasistencias

## 1. Descripción del proyecto

Clínica Aleph es un proyecto de Business Analytics que analiza las inasistencias a citas médicas utilizando datos sintéticos correspondientes a los años 2024 y 2025, además de registros de reserva de 2023.

El objetivo es identificar patrones de inasistencia según previsión y comuna, y desarrollar un tablero interactivo para visualizar los resultados.

## 2. Pregunta de análisis

**¿Cuánta cita se pierde y por qué? Analiza el no-show según anticipación, previsión y comuna.**

## 3. Tecnologías utilizadas

- Python y Pandas para exploración y limpieza de datos.
- Jupyter Notebook para análisis.
- SQLite para almacenamiento.
- FastAPI para el backend.
- React y Vite para el frontend.
- Recharts para visualizaciones.

## 4. Estructura del proyecto

```text
DiplomadoUCSC/
├── datos/
│   ├── pacientes.csv
│   ├── atenciones.csv
│   └── agenda.csv
├── backend/
│   ├── main.py
│   ├── crear_bd.py
│   ├── requirements.txt
│   └── datos/
│       └── clinica_aleph.sqlite
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── H1_exploracion.ipynb
├── limpieza.ipynb
└── README.md
```

## 5. Resultados principales

- Total de atenciones analizadas: 9.500.
- Inasistencias: 1.064.
- Porcentaje de inasistencia: 11,2%.
- Atenciones realizadas: 7.983.

Según previsión

- Isapre: 12,04%.
- Particular: 11,57%.
- Fonasa: 10,86%.

Según comuna

- Ñuñoa: 14,38%.
- San Joaquín: 8,91%.

Los resultados representan asociaciones descriptivas y no permiten establecer causalidad.

6. Limitaciones

No fue posible calcular la anticipación de las citas debido a que los datos no contienen una fecha de cita programada identificable.

El porcentaje general de inasistencia utiliza como denominador el total de atenciones, incluidas las canceladas.

7. Instalación y ejecución

Backend

Desde la carpeta backend:

python -m pip install -r requirements.txt
python crear_bd.py
python -m uvicorn main:app --reload --port 8000

La documentación de la API queda disponible en:

http://localhost:8000/docs

Frontend

Desde otra terminal:

cd frontend
npm install
npm run dev

Abrir la dirección local que entrega Vite, normalmente:

http://localhost:5173

8. Consideraciones

Los datos utilizados son sintéticos y tienen fines académicos. El proyecto no representa información clínica real ni debe utilizarse para tomar decisiones médicas.


Proyecto – Diplomado UCSC
