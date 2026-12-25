    // =========================================================================
    // CONFIGURACION
    // =========================================================================
    const TELEFONO_WHATSAPP = "5492901000000";
    const COTIZACION_RESPALDO = 1628.92; // Referencia USD/ARS al 20/12/2026
    const FECHA_RESPALDO = "20/12/2026";

    // Actualiza enlaces de WhatsApp
    document.querySelectorAll("[data-wa-ariel]").forEach(function (link) {
      link.href = "https://wa.me/" + TELEFONO_WHATSAPP + "?text=" + encodeURIComponent(link.getAttribute("data-wa-ariel"));
    });

    // Resalta la opción elegida desde index.html (?plan=catalogo, puntual, completa, pack, logo)
    try {
      const params = new URLSearchParams(window.location.search);
      const planSeleccionado = (params.get("plan") || "").trim().toLowerCase();
      if (planSeleccionado) {
        const card = document.querySelector('[data-plan-id="' + planSeleccionado + '"]');
        if (card) {
          card.classList.add("recommended");
          setTimeout(function () {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 180);
        }
      }
    } catch (e) {}

    // Renderiza valores en pesos redondeados al millar (resumen + tarjetas)
    function renderizarPrecios(cotizacion, fechaTexto, enVivo) {
      document.getElementById("fx-rate-display").textContent = cotizacion.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      const statusEl = document.getElementById("fx-status-display");
      statusEl.textContent = enVivo
        ? "Actualizado en vivo · " + fechaTexto
        : "Valor de referencia al " + fechaTexto;

      document.querySelectorAll(".ars-calc").forEach(function (el) {
        const usd = parseFloat(el.getAttribute("data-usd"));
        const ars = Math.round((usd * cotizacion) / 1000) * 1000;
        el.textContent = ars.toLocaleString("es-AR");
      });
    }

    // 1) Respaldo inmediato (funciona sin internet en un local)
    renderizarPrecios(COTIZACION_RESPALDO, FECHA_RESPALDO, false);

    // 2) Actualización en vivo (promedio compra/venta oficial)
    fetch("https://dolarapi.com/v1/dolares/oficial")
      .then(function (resp) {
        if (!resp.ok) throw new Error("Sin respuesta");
        return resp.json();
      })
      .then(function (data) {
        let cotizacion = 0;
        if (typeof data.compra === "number" && typeof data.venta === "number" && data.compra > 0 && data.venta > 0) {
          cotizacion = (data.compra + data.venta) / 2;
        } else if (typeof data.venta === "number" && data.venta > 0) {
          cotizacion = data.venta;
        }
        if (cotizacion > 0) {
          let fechaTexto = FECHA_RESPALDO;
          if (data.fechaActualizacion) {
            const fechaObj = new Date(data.fechaActualizacion);
            if (!isNaN(fechaObj.getTime())) {
              fechaTexto = fechaObj.toLocaleDateString("es-AR");
            }
          }
          renderizarPrecios(cotizacion, fechaTexto, true);
        }
      })
      .catch(function () {
        // Sin señal: mantiene valor de respaldo sin mostrar error
      });