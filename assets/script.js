    // =========================================================================
    // CONFIGURACION (Editá solo este bloque)
    // =========================================================================
    const TELEFONO_WHATSAPP = "5493815454742"; // Tu número real (sin + ni espacios)
    const URL_SITIO = "https://arielnpaez.github.io/ClickConecta/";
    const URL_EL_ELECTRICISTA = ""; // Ej: "https://elelectricista.com.ar/"
    const URL_LIDHERMA = "";        // Ej: "https://arielnpaez.github.io/skinhouse.paseodelfuego/"
    const FOTO_PERFIL = "mi-foto.jpeg"; // Nombre exacto de tu foto subida
    const QR_IMAGEN = "qr-clickconecta.png"; // Opcional: si no existe, se oculta solo

    // 1. Foto de perfil con respaldo automático a iniciales "AP"
    const photoWrap = document.getElementById("photo-wrap");
    const profileImg = document.getElementById("profile-img");
    if (profileImg && photoWrap) {
      profileImg.addEventListener("error", function () {
        photoWrap.classList.add("no-photo");
      });
      profileImg.src = FOTO_PERFIL;
    }

    // 2. Actualización segura de enlaces directos a tu WhatsApp
    function buildWaUrl(mensaje) {
      return "https://wa.me/" + TELEFONO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);
    }

    document.querySelectorAll("[data-wa-ariel]").forEach(function (link) {
      link.href = buildWaUrl(link.getAttribute("data-wa-ariel"));
    });

    // 3. Banner automático si el visitante vino desde el footer (?ref=...)
    const CLIENTES_REF = {
      "la-herencia": "La Herencia",
      "numeros-claros": "Números Claros",
      "estudio": "Estudio Dra. Mercedes Páez",
      "kiri-allichay": "Fundación Kiri Allichay",
      "el-electricista": "El Electricista",
      "lidherma": "Lidherma Ushuaia Skinhouse"
    };

    try {
      const params = new URLSearchParams(window.location.search);
      const refRaw = (params.get("ref") || "").trim().toLowerCase();
      if (refRaw) {
        const refBanner = document.getElementById("ref-banner");
        const refText = document.getElementById("ref-banner-text");
        const refCta = document.getElementById("ref-banner-cta");
        const nombreCliente = CLIENTES_REF[refRaw];

        if (nombreCliente) {
          refText.textContent = "¡Hola! Llegaste desde una página que hice para " + nombreCliente + ". ¿Querés una parecida para tu negocio?";
          refCta.href = buildWaUrl("Hola Ariel, vi tu trabajo en " + nombreCliente + " y quiero consultar por una página para mi negocio");
        } else {
          refText.textContent = "¡Hola! Llegaste desde una web hecha por ClickConecta. ¿Querés algo así para tu negocio?";
          refCta.href = buildWaUrl("Hola Ariel, vi una página creada por ClickConecta y quiero consultar para mi negocio");
        }
        refCta.target = "_blank";
        refCta.rel = "noopener noreferrer";
        refBanner.classList.add("visible");

        document.getElementById("ref-close").addEventListener("click", function () {
          refBanner.classList.remove("visible");
        });
      }
    } catch (e) {}

    // 4. Proyectos en etapa final (se activan solos al pegar la URL oficial)
    function configurarProyectoPendiente(idLink, idUrlLabel, urlOficial) {
      const link = document.getElementById(idLink);
      const label = document.getElementById(idUrlLabel);
      if (!link || !label) return;

      if (urlOficial && urlOficial.trim() !== "") {
        const limpia = urlOficial.trim();
        link.href = limpia;
        link.removeAttribute("data-wa-ariel");
        link.textContent = "Abrir página en vivo →";
        link.classList.remove("btn-demo-pending");
        label.textContent = limpia.replace(/^https?:\/\//, "").replace(/\/$/, "");
      }
    }
    configurarProyectoPendiente("link-electricista", "url-electricista", URL_EL_ELECTRICISTA);
    configurarProyectoPendiente("link-lidherma", "url-lidherma", URL_LIDHERMA);

    // 5. Menú celular
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    menuToggle.addEventListener("click", function () {
      const abierto = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", abierto ? "true" : "false");
    });

    mobileMenu.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // 6. Filtros de ejemplos por rubro
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");

        projectCards.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          if (filter === "todos" || cat === filter) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });

    // 7. Selector rápido -> conecta WhatsApp y precios.html?plan=...
    const helperButtons = document.querySelectorAll(".helper-btn");
    const helperTitle = document.getElementById("helper-title");
    const helperDesc = document.getElementById("helper-desc");
    const helperCta = document.getElementById("helper-cta");
    const helperPriceLink = document.getElementById("helper-price-link");

    helperButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        helperButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        helperTitle.textContent = btn.getAttribute("data-title");
        helperDesc.textContent = btn.getAttribute("data-desc");
        helperCta.href = buildWaUrl(btn.getAttribute("data-msg"));
        helperPriceLink.href = "precios.html?plan=" + encodeURIComponent(btn.getAttribute("data-plan"));
      });
    });

    // 8. Modal Compartir
    const shareModal = document.getElementById("share-modal");
    const shareClose = document.getElementById("share-close");
    const shareWaForward = document.getElementById("share-wa-forward");
    const shareCopy = document.getElementById("share-copy");
    const shareNative = document.getElementById("share-native");
    const copyFeedback = document.getElementById("copy-feedback");
    const qrBox = document.getElementById("qr-box");
    const qrImg = document.getElementById("qr-img");

    const mensajeRecomendacion = "Te paso la página de Ariel Páez (ClickConecta), programador web. Arma páginas y catálogos simples para negocios: " + URL_SITIO;
    shareWaForward.href = "https://wa.me/?text=" + encodeURIComponent(mensajeRecomendacion);

    if (QR_IMAGEN && QR_IMAGEN.trim() !== "") {
      qrImg.addEventListener("load", function () {
        qrBox.classList.add("visible");
      });
      qrImg.addEventListener("error", function () {
        qrBox.classList.remove("visible");
      });
      qrImg.src = QR_IMAGEN;
    }

    if (navigator.share) {
      shareNative.style.display = "inline-flex";
      shareNative.addEventListener("click", function () {
        navigator.share({
          title: "ClickConecta | Programador Web",
          text: "Páginas web claras y catálogos por WhatsApp para negocios.",
          url: URL_SITIO
        }).catch(function () {});
      });
    }

    function openShare() {
      copyFeedback.textContent = "";
      shareModal.classList.add("open");
    }

    function closeShare() {
      shareModal.classList.remove("open");
    }

    document.querySelectorAll("[data-open-share]").forEach(function (el) {
      el.addEventListener("click", openShare);
    });
    shareClose.addEventListener("click", closeShare);
    shareModal.addEventListener("click", function (e) {
      if (e.target === shareModal) closeShare();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeShare();
    });

    shareCopy.addEventListener("click", function () {
      function confirmarCopia() {
        copyFeedback.textContent = "¡Enlace copiado! Ya podés pegarlo donde quieras.";
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(URL_SITIO).then(confirmarCopia).catch(copiaFallback);
      } else {
        copiaFallback();
      }
      function copiaFallback() {
        const temp = document.createElement("textarea");
        temp.value = URL_SITIO;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        try {
          document.execCommand("copy");
          confirmarCopia();
        } catch (err) {
          copyFeedback.textContent = "Enlace: " + URL_SITIO;
        }
        document.body.removeChild(temp);
      }
    });