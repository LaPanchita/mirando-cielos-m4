# Mirando Cielos 🌥️  
*Módulo 4 – Lógica y Estadísticas en JavaScript*

Aplicación frontend de clima que muestra información climática de distintas
ciudades de Chile.  
En este módulo el foco está en la *lógica JavaScript*, el manejo de datos,
el cálculo de estadísticas semanales y la actualización dinámica del DOM.

---

## 🌈 Temática
Clima de fantasía aplicado a ciudades reales de Chile, manteniendo una
experiencia visual suave y clara mientras se refuerza la lógica de programación.

---

## 🧱 Modelado de datos
Los datos climáticos están definidos en JavaScript mediante un arreglo de objetos:

- lugares: arreglo principal.
- Cada lugar contiene:
  - id
  - nombre
  - tempActual
  - estadoActual
  - pronosticoSemanal: arreglo con objetos { dia, min, max, estado }.

No se utiliza ninguna API externa; todos los datos están definidos en el código.

---

## 📊 Lógica y estadísticas
A partir del pronóstico semanal, la aplicación calcula dinámicamente:

- Temperatura mínima de la semana
- Temperatura máxima de la semana
- Temperatura promedio semanal
- Estado climático predominante
- Resumen textual automático (ej: “Semana mayormente soleada”)

Todos los cálculos se realizan en JavaScript utilizando:
- variables
- ciclos
- condicionales
- funciones reutilizables

---

## 🧠 Funciones principales
- obtenerLugarPorId(id): retorna un lugar según su identificador.
- calcularEstadisticas(pronosticoSemanal): calcula mínimos, máximos,
  promedio y genera un resumen semanal.
- Funciones de renderizado para:
  - cards en el Home
  - vista de detalle con pronóstico y estadísticas.

---

## 🖥️ Interfaz
- Vista Home con listado dinámico de ciudades.
- Vista de detalle que se actualiza al seleccionar una ciudad.
- El contenido se genera completamente desde JavaScript manipulando el DOM.

---

## 🧰 Tecnologías utilizadas
- HTML5
- CSS / SASS
- Bootstrap
- JavaScript (ES6)
- Git & GitHub

---

## 🔗 Repositorio
https://github.com/LaPanchita/mirando-cielos-m4.git