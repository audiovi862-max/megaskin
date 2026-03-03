let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const botones = document.querySelectorAll(".card button");
const contadorCarrito = document.getElementById("contador-carrito");
const carritoIcono = document.querySelector(".carrito-icono");
const carritoPanel = document.getElementById("carrito-panel");
const listaCarrito = document.getElementById("lista-carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const finalizarCompra = document.getElementById("finalizar-compra");
const overlay = document.getElementById("overlay");
// Mostrar contador al cargar
contadorCarrito.textContent = carrito.length;

// Función para actualizar panel
function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((producto, index) => {
    total += producto.precio;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${producto.nombre}</span>
      <span>$${producto.precio.toLocaleString()}</span>
      <button onclick="eliminarProducto(${index})">X</button>
    `;
    listaCarrito.appendChild(li);
  });

  const totalElemento = document.createElement("li");
  totalElemento.innerHTML = `
    <strong>Total:</strong>
    <strong>$${total.toLocaleString()}</strong>
  `;
  listaCarrito.appendChild(totalElemento);

  contadorCarrito.textContent = carrito.length;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar productos
botones.forEach(boton => {
  boton.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    const nombreProducto = card.querySelector("h3").textContent;
    const precioProducto = parseInt(boton.dataset.precio);

    carrito.push({
      nombre: nombreProducto,
      precio: precioProducto
    });

    actualizarCarrito();
  });
});

// Abrir carrito
carritoIcono.addEventListener("click", () => {
  carritoPanel.style.right = "0";
  overlay.classList.add("activo");
});

// Cerrar carrito
cerrarCarrito.addEventListener("click", () => {
  carritoPanel.style.right = "-100%";
 overlay.classList.remove("activo");
});
overlay.addEventListener("click", () => {
  carritoPanel.style.right = "-100%";
  overlay.classList.remove("activo");
});
// Finalizar compra (WhatsApp)
finalizarCompra.addEventListener("click", () => {

  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  let mensaje = "✨ *Pedido MEGASKING* ✨%0A%0A";
  let total = 0;

  carrito.forEach(producto => {
    mensaje += `• ${producto.nombre} - $${producto.precio.toLocaleString()}%0A`;
    total += producto.precio;
  });

  mensaje += `%0A💰 *Total:* $${total.toLocaleString()}%0A%0A`;
  mensaje += "📍 Ciudad:%0A";
  mensaje += "🚚 Dirección:%0A";
  mensaje += "💳 Medio de pago:%0A";

  const numero = "573124095867"; // ⚠️ tu número real aquí

  window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");

  // 🔥 VACIAR CARRITO
  carrito.length = 0;   // esto es más seguro que carrito = []
  localStorage.setItem("carrito", JSON.stringify(carrito));

  actualizarCarrito();

  carritoPanel.style.right = "-100%";
  overlay.classList.remove("activo");

});
// Eliminar producto
function eliminarProducto(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}
carritoPanel.style.right = "-100%";
overlay.classList.remove("activo");
// Inicializar al cargar
actualizarCarrito();
document.addEventListener("DOMContentLoaded", () => {

  const btnAccesibilidad = document.getElementById("accesibilidad-btn");
  const panelAccesibilidad = document.getElementById("accesibilidad-panel");

  btnAccesibilidad.addEventListener("click", () => {
    panelAccesibilidad.style.display =
      panelAccesibilidad.style.display === "flex" ? "none" : "flex";
  });

});

function toggleContraste() {
  document.body.classList.toggle("alto-contraste");
}

function aumentarTexto() {
  document.body.classList.add("texto-grande");
}

function restablecerAccesibilidad() {
  document.body.classList.remove("alto-contraste");
  document.body.classList.remove("texto-grande");
}
function leerPagina() {

  const texto = document.body.innerText;

  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = "es-ES"; 
  mensaje.rate = 1;       
  mensaje.pitch = 1;      

  speechSynthesis.speak(mensaje);
}
function detenerLectura() {
  speechSynthesis.cancel();
}
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("activo");
});
document.addEventListener("click", function(e) {

  if (!menu.contains(e.target) && !menuToggle.contains(e.target)) {
    menu.classList.remove("activo");
  }

});
const btnTop = document.getElementById("btn-top");

// Mostrar botón al hacer scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
});

// Volver arriba suavemente
btnTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".card");

buscador.addEventListener("input", () => {

  const texto = buscador.value.toLowerCase();

  productos.forEach(producto => {
    const nombre = producto.querySelector("h3").textContent.toLowerCase();

    if (nombre.includes(texto)) {
      producto.style.display = "block";
    } else {
      producto.style.display = "none";
    }
  });

});
const form = document.getElementById("form-contacto");
const btnEnviar = document.getElementById("btn-enviar");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  btnEnviar.textContent = "Enviando...";
  btnEnviar.style.background = "#888";

  setTimeout(() => {
    btnEnviar.textContent = "Enviado ✔";
    btnEnviar.style.background = "#25D366";

    form.reset();

    setTimeout(() => {
      btnEnviar.textContent = "Enviar";
      btnEnviar.style.background = "#c2185b";
    }, 2000);

  }, 1500);
});
const modal = document.getElementById("modal-aviso");
const cerrarModal = document.getElementById("cerrar-modal");
const btnEntendido = document.getElementById("btn-entendido");

// Mostrar solo si no lo ha visto antes
if (!localStorage.getItem("modalVisto")) {
  window.addEventListener("load", () => {
    modal.style.display = "flex";
  });
}

document.addEventListener("DOMContentLoaded", function() {

  const btnInicio = document.getElementById("btn-inicio");
  const btnMarcas = document.getElementById("btn-marcas");
  const seccionInicio = document.getElementById("inicio");
  const seccionProductos = document.getElementById("productos");

  btnInicio.addEventListener("click", function(e) {
    e.preventDefault();
    seccionInicio.style.display = "block";
    seccionProductos.style.display = "none";
  });

  btnMarcas.addEventListener("click", function(e) {
    e.preventDefault();
    seccionInicio.style.display = "none";
    seccionProductos.style.display = "grid";
  });


});
