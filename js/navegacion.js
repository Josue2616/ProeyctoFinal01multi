$(document).ready(function () {

    var proyectos = JSON.parse(localStorage.getItem("proyectos")) || [];
    var cotizaciones = JSON.parse(localStorage.getItem("cotizaciones")) || [];


    // MOSTRAR PROYECTOS

    function mostrarProyectos() {
        $("#projects-container").empty();

        if (proyectos.length === 0) {
            $("#projects-container").append(`
        <div class="empty-state">
          <h3>No hay proyectos todavía</h3>
          <p>Agrega tu primer proyecto.</p>
        </div>
      `);
        }

        $.each(proyectos, function (index, proyecto) {
            $("#projects-container").append(`
        <article class="project-card">
          <div class="project-preview">
            <img src="${proyecto.imagen}" alt="${proyecto.nombre}">
          </div>

          <div class="project-bottom">
            <div class="project-text">
              <h3>${proyecto.nombre}</h3>
              <p>${proyecto.descripcion}</p>
            </div>

            <div class="card-actions">
              <button class="icon-button editar-proyecto" data-index="${index}">
                ✎
              </button>

              <button class="icon-button eliminar-proyecto" data-index="${index}">
                ×
              </button>
            </div>
          </div>
        </article>
      `);
        });
    }


    // MOSTRAR COTIZACIONES

    function mostrarCotizaciones() {
        $("#quotes-container").empty();

        if (cotizaciones.length === 0) {
            $("#quotes-container").append(`
        <div class="empty-state">
          <h3>No hay cotizaciones todavía</h3>
          <p>Agrega tu primera cotización.</p>
        </div>
      `);
        }

        $.each(cotizaciones, function (index, cotizacion) {
            $("#quotes-container").append(`
        <article class="quote-card">
          <div class="card-actions">
            <button class="icon-button editar-cotizacion" data-index="${index}">
              ✎
            </button>

            <button class="icon-button eliminar-cotizacion" data-index="${index}">
              ×
            </button>
          </div>

          <div class="quote-content">
            <p class="eyebrow">${cotizacion.cliente}</p>
            <h3>${cotizacion.servicio}</h3>

            <div class="quote-meta">
             
              <p>
              ${cotizacion.horas} horas × $${cotizacion.costoHora}
              + ${cotizacion.creatividad}% creatividad
              </p>
              
              <strong class="quote-price">$${cotizacion.monto}</strong>
              </div>
              <span class="status ${cotizacion.estado}">
                ${cotizacion.estado}
              </span>
          </div>
        </article>
      `);
        });
    }


    // ABRIR MODALES

    $(".open-modal").click(function () {
        var modal = $(this).data("modal");

        $("#" + modal).addClass("is-open");

        if (modal === "project-modal") {
            $("#project-modal-title").text("Nuevo proyecto");
            $("#project-form")[0].reset();
            $("#project-id").val("");
        }

        if (modal === "quote-modal") {
            $("#quote-modal-title").text("Nueva cotización");
            $("#quote-form")[0].reset();
            $("#quote-id").val("");
        }
    });


    // CERRAR MODALES

    $(".modal-close").click(function () {
        $(this).closest(".modal").removeClass("is-open");
    });

    $(".modal").click(function (event) {
        if (event.target === this) {
            $(this).removeClass("is-open");
        }
    });


    // GUARDAR PROYECTO

    $("#project-form").submit(function (event) {
        event.preventDefault();

        var id = $("#project-id").val();
        var nombre = $("#project-name").val();
        var descripcion = $("#project-description").val();
        var imagen = $("#project-image").val();

        if (nombre === "" || descripcion === "") {
            $("#project-form .form-error").text("Completa el nombre y la descripción.");
            return;
        }
        if (imagen !== "" && imagen.indexOf("http") !== 0) {
            $("#project-form .form-error").text("Escribe una URL válida para la imagen.");
            return;
        }
        var proyecto = {
            nombre: nombre,
            descripcion: descripcion,
            imagen: imagen
        };

        if (id === "") {
            proyectos.push(proyecto);
        } else {
            proyectos[id] = proyecto;
        }

        localStorage.setItem("proyectos", JSON.stringify(proyectos));

        mostrarProyectos();

        $("#project-form")[0].reset();
        $("#project-modal").removeClass("is-open");
    });


    // EDITAR PROYECTO

    $(document).on("click", ".editar-proyecto", function () {
        var index = $(this).data("index");
        var proyecto = proyectos[index];

        $("#project-modal-title").text("Editar proyecto");

        $("#project-id").val(index);
        $("#project-name").val(proyecto.nombre);
        $("#project-description").val(proyecto.descripcion);
        $("#project-image").val(proyecto.imagen);

        $("#project-modal").addClass("is-open");
    });


    // ELIMINAR PROYECTO

    $(document).on("click", ".eliminar-proyecto", function () {
        var index = $(this).data("index");

        if (confirm("¿Quieres eliminar este proyecto?")) {
            proyectos.splice(index, 1);

            localStorage.setItem("proyectos", JSON.stringify(proyectos));

            mostrarProyectos();
        }
    });


    // GUARDAR COTIZACIÓN

    $("#quote-form").submit(function (event) {
        event.preventDefault();

        var id = $("#quote-id").val();
        var cliente = $("#quote-client").val();
        var servicio = $("#quote-service").val();
        var monto = $("#quote-amount").val();
        var estado = $("#quote-status").val();
        var horas = $("#quote-hours").val();
        var costoHora = $("#quote-hour-price").val();
        var creatividad = $("#quote-creativity").val();

        var subtotal = horas * costoHora;
        var extraCreatividad = subtotal * creatividad / 100;
        var monto = subtotal + extraCreatividad;
        if (cliente === "" || servicio === "" || monto === "") {
            $("#quote-form .form-error").text("Completa todos los campos.");
            return;
        }

        if (monto <= 0) {
            $("#quote-form .form-error").text("El monto debe ser mayor que cero.");
            return;
        }

        var cotizacion = {
            cliente: cliente,
            servicio: servicio,
            horas: horas,
            costoHora: costoHora,
            creatividad: creatividad,
            monto: monto,
            estado: estado
        };

        if (id === "") {
            cotizaciones.push(cotizacion);
        } else {
            cotizaciones[id] = cotizacion;
        }

        localStorage.setItem("cotizaciones", JSON.stringify(cotizaciones));

        mostrarCotizaciones();

        $("#quote-form")[0].reset();
        $("#quote-modal").removeClass("is-open");
    });


    // EDITAR COTIZACIÓN

    $(document).on("click", ".editar-cotizacion", function () {
        var index = $(this).data("index");
        var cotizacion = cotizaciones[index];

        $("#quote-modal-title").text("Editar cotización");

        $("#quote-id").val(index);
        $("#quote-client").val(cotizacion.cliente);
        $("#quote-service").val(cotizacion.servicio);
        $("#quote-amount").val(cotizacion.monto);
        $("#quote-status").val(cotizacion.estado);

        $("#quote-modal").addClass("is-open");
    });


    // ELIMINAR COTIZACIÓN

    $(document).on("click", ".eliminar-cotizacion", function () {
        var index = $(this).data("index");

        if (confirm("¿Quieres eliminar esta cotización?")) {
            cotizaciones.splice(index, 1);

            localStorage.setItem("cotizaciones", JSON.stringify(cotizaciones));

            mostrarCotizaciones();
        }
    });


    // DARK MODE

    if (localStorage.getItem("darkmode") === "activo") {
        $("body").addClass("dark-mode");
    }

    $("#theme-toggle").click(function () {
        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {
            localStorage.setItem("darkmode", "activo");
            $("#theme-toggle span").text("Modo claro");
        } else {
            localStorage.setItem("darkmode", "inactivo");
            $("#theme-toggle span").text("Modo oscuro");
        }
    });


    // MENÚ RESPONSIVE

    $(".nav-toggle").click(function () {
        $(".main-nav").toggleClass("is-open");
    });

    //realglass
    function ponerRealGlass() {

  var hero = document.querySelector(".hero-art");

  var cardsProyecto = document.querySelectorAll(".project-card");
  var cardsCotizacion = document.querySelectorAll(".quote-card");

  var glass = new RealGlass();

  glass.init().then(function () {

    if (hero) {
      glass.apply(hero, {
        frosting: 0.15,
        glassOpacity: 0.12,
        lightStrength: 2,
        borderRadius: 20,
        tintColor: [1, 0.56, 0.78],
        tintStrength: 0.15
      });
    }

    cardsProyecto.forEach(function (card) {
      var glassCard = new RealGlass(glass);

      glassCard.apply(card, {
        frosting: 0.1,
        glassOpacity: 0.1,
        lightStrength: 1.5,
        borderRadius: 18,
        tintColor: [0.9, 0.98, 0.4],
        tintStrength: 0.1
      });
    });

    cardsCotizacion.forEach(function (card, button) {
      var glassCard = new RealGlass(glass);

      glassCard.apply(card, {
        frosting: 0.1,
        glassOpacity: 0.1,
        lightStrength: 1.5,
        borderRadius: 18,
        tintColor: [1, 0.56, 0.78],
        tintStrength: 0.1
      });
    });

  });
}

    // MOSTRAR TODO AL INICIAR

    mostrarProyectos();
    mostrarCotizaciones();
    ponerRealGlass();
});