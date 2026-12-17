(function () {
  const CLAVE_ACCESO = "recetario_venezuela_acceso_v1";
  const PROJECT_ID = "recetario-saludable-9f05e";
  const COLECCION = "codigos_acceso_venezuela";
  const API_KEY = "AIzaSyCVvZnjNKRxhr9FkZL-yiQpvNFJk7iZkV8";

  function redirigirAlInicio() {
    try {
      document.documentElement.style.display = "none";
    } catch (e) {}
    window.location.replace("index.html");
  }

  function obtenerAccesoLocal() {
    try {
      const raw = localStorage.getItem(CLAVE_ACCESO);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (
        data &&
        typeof data.codigo === "string" &&
        data.codigo.trim().length >= 4 &&
        typeof data.dispositivoId === "string" &&
        data.dispositivoId.trim().length >= 8
      ) {
        return data;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  // 1. Bloqueo inmediato antes de renderizar la pantalla
  const acceso = obtenerAccesoLocal();
  if (!acceso) {
    redirigirAlInicio();
    return;
  }

  // Si es una prueba temporal ya vencida, redirige a index.html para mostrar el aviso y pedir código definitivo
  if (typeof acceso.vencePruebaEn === "number" && Date.now() >= acceso.vencePruebaEn) {
    redirigirAlInicio();
    return;
  }

  // 2. Revalida si el usuario regresa usando el botón Atrás del navegador
  window.addEventListener("pageshow", function (evento) {
    if (evento.persisted) {
      const actual = obtenerAccesoLocal();
      if (!actual || (typeof actual.vencePruebaEn === "number" && Date.now() >= actual.vencePruebaEn)) {
        redirigirAlInicio();
      }
    }
  });

  // 3. Verificación en segundo plano contra Firestore (revocación o fin de prueba)
  if (location.protocol.startsWith("http")) {
    const url =
      "https://firestore.googleapis.com/v1/projects/" +
      PROJECT_ID +
      "/databases/(default)/documents/" +
      COLECCION +
      "/" +
      encodeURIComponent(acceso.codigo.trim().toUpperCase()) +
      "?key=" +
      encodeURIComponent(API_KEY);

    fetch(url, { cache: "no-store" })
      .then(function (res) {
        if (res.status === 404) {
          try {
            localStorage.removeItem(CLAVE_ACCESO);
          } catch (e) {}
          redirigirAlInicio();
          return null;
        }
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (doc) {
        if (!doc || !doc.fields) return;

        const activo = doc.fields.activo && doc.fields.activo.booleanValue === true;
        const dispositivoRegistrado =
          doc.fields.dispositivoId && doc.fields.dispositivoId.stringValue;

        if (!activo || dispositivoRegistrado !== acceso.dispositivoId) {
          try {
            localStorage.removeItem(CLAVE_ACCESO);
          } catch (e) {}
          redirigirAlInicio();
          return;
        }

        let duracionHoras = null;
        if (doc.fields.duracionHoras) {
          if (doc.fields.duracionHoras.integerValue !== undefined) {
            duracionHoras = Number(doc.fields.duracionHoras.integerValue);
          } else if (doc.fields.duracionHoras.doubleValue !== undefined) {
            duracionHoras = Number(doc.fields.duracionHoras.doubleValue);
          }
        }

        if (duracionHoras && duracionHoras > 0) {
          let venceMs = typeof acceso.vencePruebaEn === "number" ? acceso.vencePruebaEn : null;
          if (doc.fields.usadoEn && doc.fields.usadoEn.timestampValue) {
            const usadoMs = Date.parse(doc.fields.usadoEn.timestampValue);
            if (!isNaN(usadoMs)) {
              venceMs = usadoMs + duracionHoras * 3600 * 1000;
            }
          }
          if (typeof venceMs === "number") {
            if (Date.now() >= venceMs) {
              redirigirAlInicio();
              return;
            }
            if (acceso.vencePruebaEn !== venceMs) {
              try {
                acceso.vencePruebaEn = venceMs;
                localStorage.setItem(CLAVE_ACCESO, JSON.stringify(acceso));
              } catch (e) {}
            }
          }
        } else if (typeof acceso.vencePruebaEn === "number") {
          try {
            acceso.vencePruebaEn = null;
            localStorage.setItem(CLAVE_ACCESO, JSON.stringify(acceso));
          } catch (e) {}
        }
      })
      .catch(function () {
        // Si el teléfono está sin señal momentáneamente, conserva el acceso ya validado
      });
  }

  // 4. Control centralizado de audios y videos 100% manuales (sin autoplay, sin superposición y corte total al salir)
  const audiosActivos = new Set();

  function pausarMedio(mediaEl) {
    if (!mediaEl) return;
    try {
      mediaEl.pause();
      if (mediaEl.tagName !== "VIDEO") {
        mediaEl.currentTime = 0;
      }
    } catch (e) {}
  }

  function detenerTodosLosAudios(exceptoEl) {
    audiosActivos.forEach(function (mediaEl) {
      if (mediaEl && mediaEl !== exceptoEl) {
        pausarMedio(mediaEl);
      }
    });
    document.querySelectorAll("audio, video").forEach(function (mediaEl) {
      if (mediaEl !== exceptoEl) {
        pausarMedio(mediaEl);
      }
    });
  }

  if (typeof HTMLMediaElement !== "undefined" && HTMLMediaElement.prototype.play) {
    const playOriginal = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const mediaEl = this;
      audiosActivos.add(mediaEl);
      detenerTodosLosAudios(mediaEl);
      return playOriginal.apply(mediaEl, arguments);
    };
  }

  document.addEventListener("play", function (evento) {
    const mediaEl = evento.target;
    if (mediaEl && (mediaEl.tagName === "AUDIO" || mediaEl.tagName === "VIDEO")) {
      audiosActivos.add(mediaEl);
      detenerTodosLosAudios(mediaEl);
    }
  }, true);

  window.SaboresAudioControl = {
    detenerTodos: function () {
      detenerTodosLosAudios(null);
    }
  };

  window.addEventListener("pagehide", function () {
    detenerTodosLosAudios(null);
  });

  window.addEventListener("beforeunload", function () {
    detenerTodosLosAudios(null);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      detenerTodosLosAudios(null);
    }
  });

  document.addEventListener("click", function (evento) {
    const enlace = evento.target && evento.target.closest ? evento.target.closest("a[href]") : null;
    if (enlace) {
      const href = enlace.getAttribute("href") || "";
      if (href && href !== "#" && !href.startsWith("javascript:")) {
        detenerTodosLosAudios(null);
      }
    }
  }, true);

  // 5. Si la receta se abrió desde el buscador, el botón Volver regresa directo a los resultados
  if (location.search.indexOf("desde=buscador") !== -1) {
    document.addEventListener("DOMContentLoaded", function () {
      const backLink = document.querySelector(".back-link");
      if (backLink) {
        backLink.href = "index.html";
        backLink.innerHTML = "&#8592; Volver a la búsqueda";
        return;
      }

      const backBtn = document.querySelector(".back-btn");
      if (backBtn) {
        backBtn.removeAttribute("onclick");
        backBtn.href = "index.html";
        const catHeader = document.getElementById("ui-categoria");
        if (catHeader) {
          catHeader.textContent = "Volver a la búsqueda";
        }
      }
    });
  }
})();
