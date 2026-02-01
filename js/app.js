console.log("JS cargado correctamente");

/* =========================
   MODELO DE DATOS
========================= */

const lugares = [
  {
    id: 1,
    nombre: "Molina",
    tempActual: 22,
    estadoActual: "Soleado y tranquilo",
    featured: true,
    pronosticoSemanal: [
      { dia: "Lunes", min: 18, max: 24, estado: "Soleado" },
      { dia: "Martes", min: 17, max: 23, estado: "Soleado" },
      { dia: "Miércoles", min: 18, max: 25, estado: "Soleado" },
      { dia: "Jueves", min: 16, max: 22, estado: "Parcial" },
      { dia: "Viernes", min: 17, max: 23, estado: "Soleado" }
    ]
  },
  {
    id: 2,
    nombre: "Arica",
    tempActual: 26,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 22, max: 28, estado: "Soleado" },
      { dia: "Martes", min: 23, max: 29, estado: "Soleado" },
      { dia: "Miércoles", min: 22, max: 27, estado: "Soleado" },
      { dia: "Jueves", min: 21, max: 26, estado: "Soleado" },
      { dia: "Viernes", min: 22, max: 28, estado: "Soleado" }
    ]
  },
  {
    id: 3,
    nombre: "Iquique",
    tempActual: 28,
    estadoActual: "Costero",
    pronosticoSemanal: [
      { dia: "Lunes", min: 20, max: 26, estado: "Nublado" },
      { dia: "Martes", min: 21, max: 27, estado: "Parcial" },
      { dia: "Miércoles", min: 20, max: 26, estado: "Nublado" },
      { dia: "Jueves", min: 19, max: 25, estado: "Parcial" },
      { dia: "Viernes", min: 20, max: 26, estado: "Costero" }
    ]
  },
  {
    id: 4,
    nombre: "Antofagasta",
    tempActual: 30,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 23, max: 30, estado: "Soleado" },
      { dia: "Martes", min: 24, max: 31, estado: "Soleado" },
      { dia: "Miércoles", min: 23, max: 29, estado: "Soleado" },
      { dia: "Jueves", min: 22, max: 28, estado: "Parcial" },
      { dia: "Viernes", min: 23, max: 30, estado: "Soleado" }
    ]
  },
  {
    id: 5,
    nombre: "La Serena",
    tempActual: 20,
    estadoActual: "Parcial",
    pronosticoSemanal: [
      { dia: "Lunes", min: 14, max: 20, estado: "Parcial" },
      { dia: "Martes", min: 15, max: 21, estado: "Nublado" },
      { dia: "Miércoles", min: 14, max: 20, estado: "Parcial" },
      { dia: "Jueves", min: 13, max: 19, estado: "Nublado" },
      { dia: "Viernes", min: 14, max: 20, estado: "Parcial" }
    ]
  },
  {
    id: 6,
    nombre: "Valparaíso",
    tempActual: 18,
    estadoActual: "Nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 13, max: 18, estado: "Nublado" },
      { dia: "Martes", min: 14, max: 19, estado: "Nublado" },
      { dia: "Miércoles", min: 13, max: 18, estado: "Parcial" },
      { dia: "Jueves", min: 12, max: 17, estado: "Nublado" },
      { dia: "Viernes", min: 13, max: 18, estado: "Nublado" }
    ]
  },
  {
    id: 7,
    nombre: "Santiago",
    tempActual: 32,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 18, max: 32, estado: "Soleado" },
      { dia: "Martes", min: 19, max: 33, estado: "Soleado" },
      { dia: "Miércoles", min: 17, max: 31, estado: "Soleado" },
      { dia: "Jueves", min: 16, max: 30, estado: "Parcial" },
      { dia: "Viernes", min: 18, max: 32, estado: "Soleado" }
    ]
  },
  {
    id: 8,
    nombre: "Rancagua",
    tempActual: 30,
    estadoActual: "Templado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 16, max: 30, estado: "Parcial" },
      { dia: "Martes", min: 17, max: 31, estado: "Soleado" },
      { dia: "Miércoles", min: 15, max: 29, estado: "Parcial" },
      { dia: "Jueves", min: 14, max: 28, estado: "Parcial" },
      { dia: "Viernes", min: 16, max: 30, estado: "Soleado" }
    ]
  },
  {
    id: 9,
    nombre: "Curicó",
    tempActual: 31,
    estadoActual: "Despejado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 17, max: 31, estado: "Soleado" },
      { dia: "Martes", min: 18, max: 32, estado: "Soleado" },
      { dia: "Miércoles", min: 16, max: 30, estado: "Parcial" },
      { dia: "Jueves", min: 15, max: 29, estado: "Parcial" },
      { dia: "Viernes", min: 17, max: 31, estado: "Soleado" }
    ]
  },
  {
    id: 10,
    nombre: "Talca",
    tempActual: 30,
    estadoActual: "Parcial",
    pronosticoSemanal: [
      { dia: "Lunes", min: 16, max: 30, estado: "Parcial" },
      { dia: "Martes", min: 17, max: 31, estado: "Soleado" },
      { dia: "Miércoles", min: 15, max: 29, estado: "Parcial" },
      { dia: "Jueves", min: 14, max: 28, estado: "Parcial" },
      { dia: "Viernes", min: 16, max: 30, estado: "Soleado" }
    ]
  },
  {
    id: 11,
    nombre: "Chillán",
    tempActual: 25,
    estadoActual: "Frío",
    pronosticoSemanal: [
      { dia: "Lunes", min: 10, max: 25, estado: "Parcial" },
      { dia: "Martes", min: 11, max: 26, estado: "Soleado" },
      { dia: "Miércoles", min: 9, max: 24, estado: "Nublado" },
      { dia: "Jueves", min: 8, max: 23, estado: "Nublado" },
      { dia: "Viernes", min: 10, max: 25, estado: "Parcial" }
    ]
  },
  {
    id: 12,
    nombre: "Temuco",
    tempActual: 15,
    estadoActual: "Lluvioso",
    pronosticoSemanal: [
      { dia: "Lunes", min: 9, max: 15, estado: "Lluvioso" },
      { dia: "Martes", min: 10, max: 16, estado: "Lluvioso" },
      { dia: "Miércoles", min: 8, max: 14, estado: "Nublado" },
      { dia: "Jueves", min: 9, max: 15, estado: "Lluvioso" },
      { dia: "Viernes", min: 10, max: 16, estado: "Parcial" }
    ]
  },
  {
    id: 13,
    nombre: "Valdivia",
    tempActual: 14,
    estadoActual: "Lluvia",
    pronosticoSemanal: [
      { dia: "Lunes", min: 8, max: 14, estado: "Lluvioso" },
      { dia: "Martes", min: 9, max: 15, estado: "Lluvioso" },
      { dia: "Miércoles", min: 7, max: 13, estado: "Lluvioso" },
      { dia: "Jueves", min: 6, max: 12, estado: "Nublado" },
      { dia: "Viernes", min: 8, max: 14, estado: "Lluvioso" }
    ]
  },
  {
    id: 14,
    nombre: "Puerto Montt",
    tempActual: 15,
    estadoActual: "Nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 9, max: 15, estado: "Nublado" },
      { dia: "Martes", min: 10, max: 16, estado: "Lluvioso" },
      { dia: "Miércoles", min: 8, max: 14, estado: "Nublado" },
      { dia: "Jueves", min: 7, max: 13, estado: "Lluvioso" },
      { dia: "Viernes", min: 9, max: 15, estado: "Nublado" }
    ]
  },
  {
    id: 15,
    nombre: "Coyhaique",
    tempActual: 6,
    estadoActual: "Frío",
    pronosticoSemanal: [
      { dia: "Lunes", min: -1, max: 6, estado: "Frío" },
      { dia: "Martes", min: 0, max: 7, estado: "Frío" },
      { dia: "Miércoles", min: -2, max: 5, estado: "Nieve" },
      { dia: "Jueves", min: -3, max: 4, estado: "Nieve" },
      { dia: "Viernes", min: -1, max: 6, estado: "Frío" }
    ]
  },
  {
    id: 16,
    nombre: "Punta Arenas",
    tempActual: 2,
    estadoActual: "Viento",
    pronosticoSemanal: [
      { dia: "Lunes", min: -3, max: 2, estado: "Viento" },
      { dia: "Martes", min: -2, max: 3, estado: "Viento" },
      { dia: "Miércoles", min: -4, max: 1, estado: "Nieve" },
      { dia: "Jueves", min: -5, max: 0, estado: "Nieve" },
      { dia: "Viernes", min: -3, max: 2, estado: "Viento" }
    ]
  }
];


/* =========================
   FUNCIONES DE LÓGICA
========================= */

function obtenerLugarPorId(id) {
  return lugares.find(lugar => lugar.id === id);
}

function calcularEstadisticas(pronostico) {
  let min = pronostico[0].min;
  let max = pronostico[0].max;
  let suma = 0;
  const conteoEstados = {};

  for (let dia of pronostico) {
    if (dia.min < min) min = dia.min;
    if (dia.max > max) max = dia.max;

    suma += (dia.min + dia.max) / 2;

    conteoEstados[dia.estado] = (conteoEstados[dia.estado] || 0) + 1;
  }

  const promedio = Math.round(suma / pronostico.length);

  let estadoDominante = "";
  let mayor = 0;
  for (let estado in conteoEstados) {
    if (conteoEstados[estado] > mayor) {
      mayor = conteoEstados[estado];
      estadoDominante = estado;
    }
  }

  return {
    min,
    max,
    promedio,
    resumen: `Semana mayormente ${estadoDominante.toLowerCase()}.`
  };
}

/* =========================
   DOM
========================= */

const placesContainer = document.getElementById("places-container");
const detailsContainer = document.getElementById("details");

/* Cards del Home */
function crearCard(lugar) {
  return `
    <article class="col-12 col-md-6 col-lg-4 mb-4">
      <div class="place-card">
        <h3 class="place-card__name">${lugar.nombre}</h3>
        <p class="place-card__temp">${lugar.tempActual}°C</p>
        <p class="place-card__state">${lugar.estadoActual}</p>
        <button class="btn btn-outline-primary"
          onclick="mostrarDetalle(${lugar.id})">
          Ver detalles
        </button>
      </div>
    </article>
  `;
}

/* Render Home */
lugares.forEach(lugar => {
  if (!lugar.featured) {
    placesContainer.innerHTML += crearCard(lugar);
  }
});

/* Detalle */
function mostrarDetalle(id) {
  const lugar = obtenerLugarPorId(id);
  const stats = calcularEstadisticas(lugar.pronosticoSemanal);

  const pronosticoHTML = lugar.pronosticoSemanal
    .map(
      d => `
        <div class="mb-1">
          <strong>${d.dia}</strong>: ${d.min}°C / ${d.max}°C – ${d.estado}
        </div>`
    )
    .join("");

  detailsContainer.innerHTML = `
    <h2 class="mb-3 text-center">Detalles del clima</h2>
    <h4 class="text-center">${lugar.nombre}</h4>

    <div class="mt-4 text-center">
      <h5>Pronóstico semanal</h5>
      ${pronosticoHTML}
    </div>

    <div class="mt-4 text-center">
      <h5>Estadísticas de la semana</h5>
      <p>🌡️ Mín: ${stats.min}°C</p>
      <p>🔥 Máx: ${stats.max}°C</p>
      <p>📊 Promedio: ${stats.promedio}°C</p>
      <p>📝 ${stats.resumen}</p>
    </div>
  `;
}
