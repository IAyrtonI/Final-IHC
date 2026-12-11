// === DATOS DE ACTIVIDADES TURÍSTICAS (SEGMENTO 1) ===
const actividades = [
  {
    id: 1,
    titulo: "Tour Valle Sagrado y Maras",
    ubicacion: "Cusco, Perú",
    categoria: "Cultura",
    precioNum: 180,
    precioTexto: "S/ 180.00",
    imagen: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
    descripcion: "Recorrido guiado por paisajes andinos, terrazas agrícolas de Moray y las salineras de Maras con transporte incluido."
  },
  {
    id: 2,
    titulo: "Islas Ballestas y Reserva de Paracas",
    ubicacion: "Ica, Perú",
    categoria: "Naturaleza",
    precioNum: 140,
    precioTexto: "S/ 140.00",
    imagen: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=800&q=80",
    descripcion: "Navegación matinal para observar lobos marinos, aves guaneras y formaciones costeras en la bahía de Paracas."
  },
  {
    id: 3,
    titulo: "Trekking Laguna 69",
    ubicacion: "Huaraz, Áncash",
    categoria: "Aventura",
    precioNum: 130,
    precioTexto: "S/ 130.00",
    imagen: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    descripcion: "Caminata de alta montaña en la Cordillera Blanca hasta las aguas turquesas rodeadas de nevados."
  },
  {
    id: 4,
    titulo: "Expedición Reserva Nacional Pacaya Samiria",
    ubicacion: "Loreto, Perú",
    categoria: "Naturaleza",
    precioNum: 320,
    precioTexto: "S/ 320.00",
    imagen: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    descripcion: "Avistamiento de flora y fauna amazónica en bosques inundables junto a guías locales especializados."
  }
];

// === RENDERIZADO Y FILTRADO (SEGMENTO 1) ===
function renderizarActividades(lista) {
  const grilla = document.getElementById("grilla-actividades");
  grilla.innerHTML = "";

  if (lista.length === 0) {
    grilla.innerHTML = "<p>No se encontraron actividades con esos criterios.</p>";
    return;
  }

  lista.forEach((act) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-actividad";
    tarjeta.innerHTML = `
      <img src="${act.imagen}" alt="${act.titulo}" class="tarjeta-imagen">
      <div class="tarjeta-cuerpo">
        <span class="etiqueta-categoria">${act.categoria}</span>
        <h2 class="tarjeta-titulo">${act.titulo}</h2>
        <p class="tarjeta-ubicacion">${act.ubicacion}</p>
        <p class="tarjeta-descripcion">${act.descripcion}</p>
        <div class="tarjeta-pie">
          <span class="tarjeta-precio">${act.precioTexto}</span>
          <div class="tarjeta-acciones">
            <button type="button" class="btn-detalle" onclick="abrirModalDetalle(${act.id})">Detalles</button>
            <button type="button" class="btn-reservar" onclick="abrirModalReserva('${act.titulo.replace(/'/g, "\'")}', '${act.precioTexto}', '${act.imagen}')">Reservar</button>
          </div>
        </div>
      </div>
    `;
    grilla.appendChild(tarjeta);
  });
}

function filtrarActividades() {
  const texto = document.getElementById("input-busqueda").value.trim().toLowerCase();
  const categoria = document.getElementById("select-categoria").value;
  const precioMax = Number(document.getElementById("select-precio").value);

  const filtradas = actividades.filter((act) => {
    const coincideTexto =
      act.titulo.toLowerCase().includes(texto) ||
      act.ubicacion.toLowerCase().includes(texto) ||
      act.descripcion.toLowerCase().includes(texto);
    const coincideCategoria = categoria === "todas" || act.categoria === categoria;
    const coincidePrecio = act.precioNum <= precioMax;
    return coincideTexto && coincideCategoria && coincidePrecio;
  });

  renderizarActividades(filtradas);
}

function alternarPanelFiltro() {
  const panel = document.getElementById("panel-filtros");
  const boton = document.getElementById("btn-toggle-filtro");
  panel.classList.toggle("abierto");
  boton.classList.toggle("activo");
}

function limpiarFiltros() {
  document.getElementById("input-busqueda").value = "";
  document.getElementById("select-categoria").value = "todas";
  document.getElementById("select-precio").value = "9999";
  renderizarActividades(actividades);
}

function alternarModoOscuro() {
  document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("btn-modo-oscuro");
  const esOscuro = document.body.classList.contains("dark-mode");
  btn.textContent = esOscuro ? "Modo claro" : "Modo oscuro";
  btn.classList.toggle("activo", esOscuro);
}

function mostrarAvisoSeccion(mensaje) {
  alert(mensaje);
}

// === MODAL DE DETALLE (SEGMENTO 1) ===
function abrirModalDetalle(id) {
  const act = actividades.find((item) => item.id === id);
  if (!act) return;

  document.getElementById("detalle-img").src = act.imagen;
  document.getElementById("detalle-img").alt = act.titulo;
  document.getElementById("detalle-categoria").textContent = act.categoria;
  document.getElementById("detalle-titulo").textContent = act.titulo;
  document.getElementById("detalle-ubicacion").textContent = act.ubicacion;
  document.getElementById("detalle-descripcion").textContent = act.descripcion;
  document.getElementById("detalle-precio").textContent = act.precioTexto;

  const btnReservarDetalle = document.getElementById("detalle-btn-reservar");
  btnReservarDetalle.onclick = function () {
    cerrarModalDetalle();
    abrirModalReserva(act.titulo, act.precioTexto, act.imagen);
  };

  const overlay = document.getElementById("modal-detalle-overlay");
  overlay.classList.add("activo");
  overlay.setAttribute("aria-hidden", "false");
}

function cerrarModalDetalle() {
  const overlay = document.getElementById("modal-detalle-overlay");
  overlay.classList.remove("activo");
  overlay.setAttribute("aria-hidden", "true");
}

// === FLUJO DE RESERVA Y PAGO (SEGMENTO 2) ===
function abrirModalReserva(titulo, precio, imagenUrl) {
  document.getElementById("reserva-titulo").textContent = titulo;
  document.getElementById("reserva-precio").textContent = precio;
  document.getElementById("reserva-img").src = imagenUrl;
  document.getElementById("reserva-img").alt = titulo;

  document.getElementById("pago-resumen-titulo").textContent = titulo;
  document.getElementById("pago-resumen-precio").textContent = precio;

  document.getElementById("paso-confirmacion").classList.add("activo");
  document.getElementById("paso-pago").classList.remove("activo");

  const overlay = document.getElementById("modal-reserva-overlay");
  overlay.classList.add("activo");
  overlay.setAttribute("aria-hidden", "false");
}

function cerrarModalReserva() {
  const overlay = document.getElementById("modal-reserva-overlay");
  overlay.classList.remove("activo");
  overlay.setAttribute("aria-hidden", "true");
  document.getElementById("form-pago").reset();
}

function mostrarFormularioPago() {
  document.getElementById("paso-confirmacion").classList.remove("activo");
  document.getElementById("paso-pago").classList.add("activo");
}

function procesarPedido(event) {
  event.preventDefault();
  const tour = document.getElementById("pago-resumen-titulo").textContent;
  alert(`¡Pago exitoso! Tu reserva para "${tour}" ha sido confirmada.`);
  cerrarModalReserva();
}

// === EVENTOS INICIALES ===
document.getElementById("input-busqueda").addEventListener("input", filtrarActividades);

document.getElementById("modal-reserva-overlay").addEventListener("click", function (e) {
  if (e.target === this) {
    cerrarModalReserva();
  }
});

document.getElementById("modal-detalle-overlay").addEventListener("click", function (e) {
  if (e.target === this) {
    cerrarModalDetalle();
  }
});

document.getElementById("num-tarjeta").addEventListener("input", function (e) {
  const valor = e.target.value.replace(/\D/g, "");
  e.target.value = valor.replace(/(.{4})/g, "$1 ").trim();
});

document.getElementById("fecha-exp").addEventListener("input", function (e) {
  const valor = e.target.value.replace(/\D/g, "");
  if (valor.length >= 3) {
    e.target.value = valor.slice(0, 2) + "/" + valor.slice(2, 4);
  } else {
    e.target.value = valor;
  }
});

// Cargar actividades al iniciar
renderizarActividades(actividades);
