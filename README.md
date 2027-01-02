# Clínica Aleph – Análisis de inasistencias

 1. Descripción del proyecto

Clínica Aleph es un proyecto individual de Business Analytics que analiza las inasistencias a citas médicas utilizando datos sintéticos correspondientes a los años 2024 y 2025, además de registros de reserva desde 2023.

El objetivo es identificar patrones de inasistencia según previsión y comuna, y desarrollar un tablero interactivo para visualizar los resultados.

 2. Pregunta de análisis

¿Cuánta cita se pierde y por qué? Analiza el no-show según anticipación, previsión y comuna.

 3. Tecnologías utilizadas

- Python y Pandas para exploración y limpieza de datos.
- Jupyter Notebook para análisis.
- SQLite para almacenamiento.
- FastAPI para el backend.
- React y Vite para el frontend.
- Recharts para visualizaciones.

 4. Estructura del proyecto

```text
DiplomadoUCSC/
├── datos/
│   ├── pacientes.csv
│   ├── atenciones.csv
│   └── agenda.csv
├── backend/
│   ├── main.py
│   ├── crear_bd.py
│   ├── simular_dataset.py
│   ├── requirements.txt
│   └── datos/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── H1_exploracion.ipynb
├── H2_analisis.ipynb
├── requirements.txt
├── .gitignore
└── README.md
```

La base de datos SQLite se genera localmente mediante el script `backend/crear_bd.py`.

 5. Resultados principales

Se analizaron 9.500 atenciones después de eliminar registros duplicados.

- Total de atenciones: 9.500.
- Inasistencias: 1.064.
- Porcentaje de inasistencia: 11,2%.
- Atenciones realizadas: 7.983.
- Atenciones canceladas: 453.

## Según previsión

- Isapre: 12,04%.
- Particular: 11,57%.
- Fonasa: 10,86%.

## Según comuna

- Ñuñoa registra la mayor tasa de inasistencia: 14,38%.
- San Joaquín registra la menor tasa: 8,91%.

Los resultados representan asociaciones descriptivas y no permiten establecer relaciones de causalidad.

6. Limitaciones

No fue posible calcular la anticipación de las citas debido a que los datos no contienen una fecha de cita programada identificable. Por este motivo, no se puede determinar cuánto tiempo transcurrió entre la reserva y la fecha prevista de atención.

El porcentaje general de inasistencia utiliza como denominador el total de atenciones, incluidas las canceladas.

Los datos utilizados son sintéticos y tienen fines exclusivamente académicos.

7. Instalación y ejecución

Terminal 1: Backend

Desde la carpeta principal del repositorio:

```bash
cd backend
python -m pip install -r requirements.txt
python crear_bd.py
python -m uvicorn main:app --reload --port 8000
```

La API estará disponible en el puerto 8000 y su documentación interactiva en /docs.

`http://localhost:8000/docs`

Terminal 2: Frontend

Desde otra terminal, ubicada en la carpeta principal del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abrir la dirección local que entrega Vite, normalmente:

`http://localhost:5173`

## Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo del proyecto Clínica Aleph.

La IA se utilizó para orientar la programación, resolver dudas técnicas, revisar errores y mejorar la documentación. Las decisiones de análisis, interpretación de resultados y validación del funcionamiento fueron revisadas por la autora.

### Prompts utilizados

1. Exploración de datos: 
   "Ayúdame a explorar un dataset de atenciones médicas utilizando Python y pandas. Identifica tipos de variables, valores nulos, duplicados y posibles problemas de calidad."

2. Limpieza de datos: 
   "Ayúdame a desarrollar un proceso reproducible de limpieza de datos con pandas, considerando duplicados, fechas con formatos mixtos, valores nulos y normalización de variables categóricas."

3. Desarrollo del backend: 
   "Ayúdame a desarrollar una API con FastAPI y SQLite para consultar indicadores de inasistencia, tasas por previsión y comuna."

4. Desarrollo del frontend:  
   "Ayúdame a construir un dashboard en React que consuma una API de FastAPI y muestre indicadores, gráficos y conclusiones de un análisis de inasistencias."

5. Documentación y reproducibilidad:
   "Ayúdame a documentar la instalación y ejecución de un proyecto Python, FastAPI y React, incluyendo sus dependencias y pasos para reproducir los resultados."

La inteligencia artificial se utilizó como apoyo y no reemplazó la revisión del código ni la interpretación de los resultados del proyecto.

---

Proyecto Sofía Henríquez Álvarez – Diplomado UCSC
