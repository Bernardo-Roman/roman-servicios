/* =========================================================
   VARIABLES PRINCIPALES DEL DOM
   Se obtienen los elementos que vamos a manipular desde JS
========================================================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const header = document.querySelector(".header");
const form = document.getElementById("formulario");
const scrollTopBtn = document.getElementById("scrollTop");
const btnEnviar = form ? form.querySelector('button[type="submit"]') : null;


/* =========================================================
   MENÚ MÓVIL
   Permite abrir y cerrar el menú en pantallas pequeñas
========================================================= */
if (menuToggle && navMenu) {
  // Abrir/cerrar menú al hacer clic en el botón
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // Cerrar menú al hacer clic en un enlace
  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });
}


/* =========================================================
   NAVBAR DINÁMICO + BOTÓN VOLVER ARRIBA
   Cambia el estilo del header y muestra el botón scrollTop
========================================================= */
window.addEventListener("scroll", () => {
  // Verificar si existe el header antes de modificar clases
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  // Verificar si existe el botón antes de modificar clases
  if (scrollTopBtn) {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }

  // Activar el enlace correspondiente según la sección visible
  activarLinkActivo();
});


/* =========================================================
   ANIMACIONES AL HACER SCROLL (REVEAL)
   Agrega efecto visual cuando los elementos entran en pantalla
========================================================= */
const revealElements = document.querySelectorAll(
  ".hero-text, .hero-card, .section-heading, .about-grid, .services-grid, .coverage-grid, .contact-grid, .footer-container"
);

// Agregar clase base para preparar animación
revealElements.forEach((el) => {
  el.classList.add("reveal");
});

// Observer para detectar cuándo aparece un elemento en pantalla
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

// Activar observación en cada elemento seleccionado
revealElements.forEach((el) => observer.observe(el));


/* =========================================================
   FUNCIONES DE VALIDACIÓN
   Se usan para mostrar errores y validar los campos del form
========================================================= */

// Mostrar error en un campo
function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  if (input) input.classList.add("error");
  if (error) error.textContent = message;
}

// Limpiar error de un campo
function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  if (input) input.classList.remove("error");
  if (error) error.textContent = "";
}

// Validar formato del correo electrónico
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* =========================================================
   CONFIGURACIÓN DE EMAILJS
   Inicializa la librería con tu PUBLIC KEY
========================================================= */
emailjs.init("FgpV-4q8HDGNEB3oN");


/* =========================================================
   ENVÍO DEL FORMULARIO CON EMAILJS
   Valida los campos y envía el correo usando EmailJS
========================================================= */
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    /* =====================================================
       OBTENER VALORES DEL FORMULARIO
    ===================================================== */
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const formSuccess = document.getElementById("formSuccess");

    let valido = true;

    /* =====================================================
       LIMPIAR ERRORES ANTES DE VALIDAR DE NUEVO
    ===================================================== */
    clearError("nombre", "errorNombre");
    clearError("correo", "errorCorreo");
    clearError("mensaje", "errorMensaje");

    if (formSuccess) {
      formSuccess.textContent = "";
    }

    /* =====================================================
       VALIDACIONES DEL FORMULARIO
    ===================================================== */
    if (nombre.length < 3) {
      setError("nombre", "errorNombre", "Ingresa un nombre válido de al menos 3 caracteres.");
      valido = false;
    }

    if (!validarEmail(correo)) {
      setError("correo", "errorCorreo", "Ingresa un correo electrónico válido.");
      valido = false;
    }

    if (mensaje.length < 10) {
      setError("mensaje", "errorMensaje", "El mensaje debe tener al menos 10 caracteres.");
      valido = false;
    }

    // Si hay errores, detener envío
    if (!valido) return;

    /* =====================================================
       DATOS QUE SE ENVÍAN AL TEMPLATE DE EMAILJS
       Estos nombres deben coincidir con las variables del
       template en EmailJS:
       {{from_name}}, {{from_email}}, {{message}}, {{to_name}}
    ===================================================== */
    const templateParams = {
      from_name: nombre,
      from_email: correo,
      message: mensaje,
      to_name: "Román Servicios"
    };

    try {
      /* =================================================
         ESTADO DE CARGA DEL BOTÓN
         Mejora la experiencia del usuario mientras se envía
      ================================================= */
      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = "Enviando...";
      }

      /* =================================================
         ENVÍO DEL CORREO CON EMAILJS
        
      ================================================= */
      await emailjs.send(
        "service_wlrotuu",
        "template_1nk12yh",
        templateParams
      );

      /* =================================================
         MENSAJE DE ÉXITO
      ================================================= */
      if (formSuccess) {
        formSuccess.textContent = "Mensaje enviado correctamente. Nos pondremos en contacto contigo.";
        formSuccess.style.color = "#15803d";
      }

      // Limpiar formulario
      form.reset();

    } catch (error) {
      console.error("Error EmailJS:", error);

      /* =================================================
         MENSAJE DE ERROR
      ================================================= */
      if (formSuccess) {
        formSuccess.textContent = "Error al enviar el mensaje. Intenta nuevamente.";
        formSuccess.style.color = "#dc2626";
      }
    } finally {
      /* =================================================
         RESTAURAR ESTADO DEL BOTÓN
      ================================================= */
      if (btnEnviar) {
        btnEnviar.disabled = false;
        btnEnviar.textContent = "Enviar mensaje";
      }
    }
  });
}


/* =========================================================
   ACTIVAR LINK SEGÚN SECCIÓN VISIBLE
   Resalta el enlace actual del menú de navegación
========================================================= */
function activarLinkActivo() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// Ejecutar función al cargar la página
activarLinkActivo();