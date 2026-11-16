// Obtiene el botón que abre el menú compacto. En escritorio el botón permanece oculto por CSS.
const menuToggle = document.querySelector(".menu-toggle");
// Obtiene el panel de enlaces que el botón mostrará u ocultará en pantallas pequeñas.
const navLinks = document.querySelector(".nav-links");

// Las dos referencias existen en todas las páginas actuales; la condición protege el script
// si se reutiliza más adelante en un documento que no incluya la navegación.
if (menuToggle && navLinks) {
  // Al pulsar el botón, invierte el estado accesible y la clase que controla la visibilidad.
  menuToggle.addEventListener("click", () => {
    // aria-expanded almacena el estado como texto: "true" si está abierto y "false" si está cerrado.
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    // Convierte el nuevo estado booleano a "true"/"false" para actualizar el atributo ARIA.
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    // Cambia el nombre accesible para anunciar la siguiente acción disponible.
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    // La clase is-open activa en CSS la presentación vertical del panel móvil.
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  // Cierra el menú después de seleccionar cualquier enlace, útil cuando la navegación es móvil.
  navLinks.addEventListener("click", (event) => {
    // closest("a") también detecta pulsaciones en contenido interior, como la flecha decorativa.
    if (event.target.closest("a")) {
      // Restablece el estado accesible del botón a cerrado.
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      // Quita la clase visual para ocultar el panel de navegación.
      navLinks.classList.remove("is-open");
    }
  });
}

// Busca el espacio reservado en el pie de página para escribir el año actual.
const year = document.querySelector("#year");
// El elemento solo aparece cuando el documento incluye el pie; se comprueba antes de modificarlo.
if (year) year.textContent = new Date().getFullYear();

// Introduce aquí el correo real de la empresa para activar el envío mediante el cliente de correo.
// Se deja vacío mientras TecnoSoluciones no haya facilitado una dirección válida.
const contactEmail = "";

// Busca el formulario; solo contacto.html incluye este elemento.
const contactForm = document.querySelector("#contact-form");
// Evita registrar el evento en las demás páginas, donde el formulario no existe.
if (contactForm) contactForm.addEventListener("submit", (event) => {
  // Evita que el navegador envíe los datos y recargue la página con el método HTML predeterminado.
  event.preventDefault();
  // currentTarget es el formulario que recibió el evento submit.
  const form = event.currentTarget;
  // FormData recopila los campos usando sus atributos name (name, email y message).
  const data = new FormData(form);
  // Elemento accesible con aria-live donde se muestran errores o confirmaciones al visitante.
  const formNote = document.querySelector("#form-note");
  // No se crea un enlace mailto incompleto: se informa claramente si aún falta el destinatario.
  if (!contactEmail) {
    formNote.textContent =
      "No se pudo preparar el mensaje: falta configurar el correo de contacto de TecnoSoluciones.";
    return;
  }
  // Codifica el asunto para que espacios y caracteres especiales sean válidos dentro de la URL.
  const subject = encodeURIComponent(`Consulta desde la web — ${data.get("name")}`);
  // Construye el cuerpo con los datos del remitente y la consulta, y luego lo codifica para mailto.
  const body = encodeURIComponent(
    `Nombre: ${data.get("name")}\nCorreo: ${data.get("email")}\n\n${data.get("message")}`
  );
  // Informa que se abrirá una aplicación de correo; aria-live anuncia el cambio a lectores de pantalla.
  formNote.textContent =
    "Se abrirá tu aplicación de correo. Si no se abre, revisa que tengas una configurada.";
  // Solicita al sistema abrir el programa de correo predeterminado con asunto y contenido preparados.
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});
