/* Sabores de Venezuela - Motor de búsqueda inteligente con sinónimos venezolanos y latinoamericanos */
(function () {
  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Palabras vacías para interpretar frases naturales ("quiero algo con pollo y aguacate")
  const STOPWORDS = new Set([
    "a", "al", "algo", "alguna", "algunas", "alguno", "algunos", "buscar", "busca",
    "busco", "cocinar", "comida", "como", "con", "cual", "cuales", "dame", "de",
    "del", "el", "en", "esta", "estas", "este", "estos", "hacer", "hay", "hoy",
    "ingrediente", "ingredientes", "la", "las", "lo", "los", "me", "mi", "mis",
    "muestra", "muestrame", "o", "para", "plato", "platos", "poco", "por",
    "preparar", "puedo", "que", "quiero", "receta", "recetas", "se", "su", "sus",
    "tengo", "tipo", "un", "una", "unas", "uno", "unos", "venezolana", "venezolanas",
    "venezolano", "venezolanos", "y"
  ]);

  // Grupos de criterios con etiqueta legible + sinónimos venezolanos y latinoamericanos
  const GRUPOS_CRITERIOS = [
    {
      clave: "sopas_guisos",
      etiqueta: "Sopas y guisos",
      frases: ["sopas y guisos", "sopa o guiso", "sopa y guiso"],
      terminos: ["sopa", "sopas", "guiso", "guisos", "sancocho", "hervido", "crema", "consome", "caldo", "olleta", "pisca", "chungute", "cuchute", "asopado", "pelao", "pira", "picadillo", "guisado", "guisada", "mondongo", "chupe", "mute", "fosforera", "tarkari", "estofado"]
    },
    {
      clave: "dulces_postres",
      etiqueta: "Dulces y postres",
      frases: ["dulces y postres", "dulce o postre", "dulce y postre", "algo dulce"],
      terminos: ["dulce", "dulces", "postre", "postres", "merienda", "jalea", "marquesa", "majarete", "pinonate", "turron", "currunchete", "natilla", "panelas", "pavitos", "bunuelos", "chicha", "fresco", "melao", "melado", "arepitas dulces", "mandocas"]
    },
    {
      clave: "carne",
      etiqueta: "Carne",
      frases: ["con carne", "carne de res", "carne mechada", "carne molida", "pulpa de cochino", "pernil de cerdo", "carne en vara", "asado negro", "pan de jamon", "cochino frito", "chicharron carnudo"],
      terminos: ["carne", "carnes", "res", "vacuno", "vaca", "falda", "mechada", "molida", "lengua", "rabo", "pata de res", "muchacho redondo", "picana", "punta trasera", "solomo", "mondongo", "callos", "panza", "cochino", "cerdo", "puerco", "chancho", "pernil", "chicharron", "chicharronada", "panceta", "tocineta", "jamon", "morcilla", "codillo", "codillos", "chivo", "cabrito", "cabra", "chiguire", "lapa", "paca", "huesitos ahumados", "tocino"]
    },
    {
      clave: "cochino",
      etiqueta: "Cochino / Cerdo",
      frases: ["carne de cerdo", "carne de cochino", "cochino frito", "chicharron carnudo"],
      terminos: ["cochino", "cerdo", "puerco", "chancho", "pernil", "chicharron", "chicharronada", "panceta", "tocineta", "jamon", "morcilla", "codillo", "codillos", "huesitos ahumados", "tocino"]
    },
    {
      clave: "sandwich",
      etiqueta: "Sándwich",
      frases: ["sandwich de pernil", "sanguche de pernil"],
      terminos: ["sandwich", "sandwiches", "sanguche", "sanguches", "emparedado", "bocadillo"]
    },
    {
      clave: "chorizo",
      etiqueta: "Chorizo / Morcilla",
      frases: ["chorizo criollo", "chorizo carupanero", "chorizo de ajo", "morcilla criolla"],
      terminos: ["chorizo", "chorizos", "carupanero", "morcilla", "morcillas"]
    },
    {
      clave: "pollo",
      etiqueta: "Pollo / Gallina",
      frases: ["con pollo", "pechuga de pollo", "patas de pollo"],
      terminos: ["pollo", "gallina", "gallo", "ave", "pechuga", "asadura", "higadillos", "corazones", "chupe"]
    },
    {
      clave: "pescado",
      etiqueta: "Pescado / Mariscos",
      frases: ["con pescado", "pescado blanco", "pescado de rio"],
      terminos: ["pescado", "pescados", "cazon", "tiburon", "sapoara", "lisa", "lebranche", "chipichipi", "almeja", "almejas", "marisco", "mariscos", "camaron", "camarones", "langostino", "langostinos", "calamar", "calamares", "mejillon", "mejillones", "pepitona", "pepitonas", "pulpo", "vieira", "vieiras", "cangrejo", "jaiba", "fosforera", "filete", "filetes"]
    },
    {
      clave: "platano",
      etiqueta: "Plátano / Topocho / Cambur",
      frases: ["con platano", "platano maduro", "platano verde", "cambur verde"],
      terminos: ["platano", "platanos", "tajada", "tajadas", "toston", "tostones", "patacon", "patacones", "topocho", "topochos", "cambur", "cambures", "banana", "bananas", "banano", "guineo", "guineos"]
    },
    {
      clave: "arepa",
      etiqueta: "Arepas",
      frases: ["masa de arepa"],
      terminos: ["arepa", "arepas", "arepita", "arepitas", "budare", "pelua", "catira", "domino", "sifrina", "rumbera", "perico"]
    },
    {
      clave: "cachapa",
      etiqueta: "Cachapas",
      frases: ["masa de cachapa", "cachapa de budare", "llanera mixta"],
      terminos: ["cachapa", "cachapas"]
    },
    {
      clave: "auyama",
      etiqueta: "Auyama / Calabaza",
      frases: ["semilla de auyama"],
      terminos: ["auyama", "ahuyama", "calabaza", "zapallo"]
    },
    {
      clave: "caraotas",
      etiqueta: "Caraotas / Frijoles",
      frases: ["frijoles negros", "porotos negros", "habichuelas negras", "frijoles blancos"],
      terminos: ["caraota", "caraotas", "poroto", "porotos", "frijol", "frijoles", "frijolito", "frijolitos", "habichuela", "habichuelas", "granos"]
    },
    {
      clave: "papelon",
      etiqueta: "Papelón / Panela",
      frases: ["melao de papelon"],
      terminos: ["papelon", "panela", "piloncillo", "chancaca", "melao", "melado", "melaza"]
    },
    {
      clave: "ajoporro",
      etiqueta: "Ajoporro / Puerro",
      frases: [],
      terminos: ["ajoporro", "puerro", "poro"]
    },
    {
      clave: "lechosa",
      etiqueta: "Lechosa / Papaya",
      frases: ["lechosa verde"],
      terminos: ["lechosa", "papaya"]
    },
    {
      clave: "jojoto",
      etiqueta: "Jojoto / Maíz",
      frases: ["harina de maiz", "maiz tierno", "maiz amarillo", "maiz blanco"],
      terminos: ["jojoto", "jojotos", "choclo", "elote", "mazorca", "maiz", "mote", "fororo", "polenta", "funche", "hallaca", "hallacas", "tungo", "tungos", "bollo", "bollos"]
    },
    {
      clave: "apioespana",
      etiqueta: "Apioespaña / Apio",
      frases: ["apio espana"],
      terminos: ["apioespana", "celery", "celeri", "apio"]
    },
    {
      clave: "onoto",
      etiqueta: "Onoto / Achiote",
      frases: ["aceite onotado", "aceite de onoto"],
      terminos: ["onoto", "onotado", "onotada", "achiote", "bija"]
    },
    {
      clave: "aguacate",
      etiqueta: "Aguacate / Palta",
      frases: [],
      terminos: ["aguacate", "palta"]
    },
    {
      clave: "batata",
      etiqueta: "Batata / Boniato",
      frases: [],
      terminos: ["batata", "batatas", "boniato", "camote", "chaco"]
    },
    {
      clave: "yuca",
      etiqueta: "Yuca / Mandioca",
      frases: ["almidon de yuca"],
      terminos: ["yuca", "mandioca", "casabe", "manoco"]
    },
    {
      clave: "queso",
      etiqueta: "Queso",
      frases: ["queso blanco", "queso amarillo", "queso guayanes", "queso de mano", "queso telita", "queso llanero", "doble queso", "queso de cabra", "queso ahumado", "queso de ano", "queso mozzarella", "queso parmesano", "nata criolla"],
      terminos: ["queso", "quesos", "guayanes", "telita", "nata", "llanero", "palmita", "paisa", "mozzarella", "parmesano", "gouda", "edam", "suero", "tequeno", "tequenos"]
    },
    {
      clave: "arroz",
      etiqueta: "Arroz",
      frases: ["arroz blanco"],
      terminos: ["arroz"]
    },
    {
      clave: "huevo",
      etiqueta: "Huevo",
      frases: [],
      terminos: ["huevo", "huevos", "yema", "yemas", "perico"]
    },
    {
      clave: "papa",
      etiqueta: "Papa / Patata",
      frases: [],
      terminos: ["papa", "papas", "patata", "patatas"]
    },
    {
      clave: "tomate",
      etiqueta: "Tomate",
      frases: ["salsa de tomate"],
      terminos: ["tomate", "tomates", "jitomate"]
    },
    {
      clave: "pimenton",
      etiqueta: "Pimentón / Ají dulce",
      frases: ["aji dulce", "ajies dulces", "aji chirel", "ajies chireles"],
      terminos: ["pimenton", "pimiento", "pimientos", "morron", "aji", "ajies", "chirel", "chireles", "ajicero"]
    },
    {
      clave: "coco",
      etiqueta: "Coco",
      frases: ["leche de coco"],
      terminos: ["coco"]
    },
    {
      clave: "lentejas",
      etiqueta: "Lentejas",
      frases: [],
      terminos: ["lenteja", "lentejas"]
    },
    {
      clave: "garbanzos",
      etiqueta: "Garbanzos",
      frases: [],
      terminos: ["garbanzo", "garbanzos"]
    },
    {
      clave: "arvejas",
      etiqueta: "Arvejas / Guisantes",
      frases: [],
      terminos: ["arveja", "arvejas", "guisante", "guisantes", "chicharo", "chicharos"]
    },
    {
      clave: "vainitas",
      etiqueta: "Vainitas / Ejotes",
      frases: ["judias verdes"],
      terminos: ["vainita", "vainitas", "ejote", "ejotes", "chaucha", "chauchas"]
    },
    {
      clave: "cebollin",
      etiqueta: "Cebollín",
      frases: ["cebolla de verdeo", "cebolla larga"],
      terminos: ["cebollin", "cebollino", "verdeo"]
    },
    {
      clave: "cilantro",
      etiqueta: "Cilantro / Culantro",
      frases: [],
      terminos: ["cilantro", "culantro", "coriandro"]
    },
    {
      clave: "mango",
      etiqueta: "Mango",
      frases: ["mango verde"],
      terminos: ["mango", "mangos"]
    },
    {
      clave: "chocolate",
      etiqueta: "Chocolate",
      frases: [],
      terminos: ["chocolate", "cacao", "marquesa"]
    },
    {
      clave: "pasta",
      etiqueta: "Pasta / Macarrones",
      frases: ["laminas de pasta"],
      terminos: ["pasta", "macarron", "macarrones", "macarronada", "noqui", "noquis", "fideos"]
    },
    {
      clave: "pasticho",
      etiqueta: "Pasticho / Lasaña",
      frases: ["pasticho venezolano", "salsa bechamel", "salsa bolonesa"],
      terminos: ["pasticho", "lasana", "lasagna", "bechamel", "bolonesa"]
    },
    {
      clave: "torta",
      etiqueta: "Tortas / Bizcochos",
      frases: [],
      terminos: ["torta", "tortas", "bizcocho", "bizcochuelo", "ponque", "ponques"]
    },
    {
      clave: "tres_leches",
      etiqueta: "Tres leches / Merengue",
      frases: ["torta de tres leches", "tres leches", "leche condensada", "leche evaporada", "crema chantilly", "merengue suizo"],
      terminos: ["tres leches", "leche condensada", "leche evaporada", "merengue", "chantilly"]
    },
    {
      clave: "pina",
      etiqueta: "Piña / Ananá",
      frases: ["torta de pina", "pina volteada", "cerezas al marrasquino"],
      terminos: ["pina", "anana", "cereza", "cerezas", "marrasquino"]
    },
    {
      clave: "vegetariana",
      etiqueta: "Sin carne / Vegetariana",
      frases: ["sin carne", "vegetariano", "vegetariana", "vegano", "vegana"],
      terminos: ["vegetariana", "vegetariano", "vegana", "vegano", "soya", "soja"]
    },
    {
      clave: "bebida",
      etiqueta: "Bebidas",
      frases: [],
      terminos: ["bebida", "bebidas", "fresco", "chicha", "yucuta", "jugo", "refresco"]
    },
    {
      clave: "horno",
      etiqueta: "Al horno",
      frases: ["al horno", "horneado", "horneada"],
      terminos: ["horno", "hornear", "horneado", "horneada", "gratinar", "gratinado", "parrilla", "brasa", "brasas", "asado"]
    },
    {
      clave: "salsa",
      etiqueta: "Salsas y acompañantes",
      frases: [],
      terminos: ["salsa", "salsas", "mojo", "ajicero", "picante", "condimento"]
    },
    {
      clave: "guasacaca",
      etiqueta: "Guasacaca",
      frases: ["guasacaca criolla", "guasacaca de aguacate"],
      terminos: ["guasacaca"]
    },
    {
      clave: "desayuno",
      etiqueta: "Desayuno",
      frases: [],
      terminos: ["desayuno", "desayunos", "manana"]
    },
    {
      clave: "patilla",
      etiqueta: "Patilla / Sandía",
      frases: [],
      terminos: ["patilla", "sandia"]
    }
  ];

  // Mapa rápido término -> grupo
  const TERMINO_A_GRUPO = {};
  GRUPOS_CRITERIOS.forEach((g) => {
    g.terminos.forEach((t) => {
      const tn = normalizar(t);
      if (tn && !TERMINO_A_GRUPO[tn]) {
        TERMINO_A_GRUPO[tn] = g;
      }
    });
  });

  function aplanarIngredientes(lista) {
    const textos = [];
    (lista || []).forEach((item) => {
      if (typeof item === "string") {
        textos.push(item);
      } else if (item && typeof item === "object") {
        if (item.subtitulo) textos.push(item.subtitulo);
        if (Array.isArray(item.items)) {
          item.items.forEach((sub) => textos.push(sub));
        }
      }
    });
    return textos.join(" ");
  }

  function contieneTermino(textoEspaciado, termino) {
    if (!termino) return false;
    return textoEspaciado.indexOf(" " + termino + " ") !== -1;
  }

  let INDICE = null;

  function construirIndice() {
    if (INDICE) return INDICE;
    const recetas = (window.RecetarioDatos && window.RecetarioDatos.RECETAS) || [];

    INDICE = recetas.map((rec) => {
      const tituloNorm = normalizar(rec.titulo);
      const catNorm = normalizar(rec.categoriaNombre + " " + rec.categoriaSlug);
      const descNorm = normalizar(rec.descripcion);
      const ingNorm = normalizar(aplanarIngredientes(rec.ingredientes));
      const prepNorm = normalizar((rec.preparacion || []).join(" "));
      const tagsNorm = normalizar((rec.etiquetas || []).join(" "));

      const textoCompleto = " " + [tituloNorm, catNorm, descNorm, ingNorm, tagsNorm].join(" ") + " ";
      const textoFuerte = " " + [tituloNorm, catNorm, tagsNorm].join(" ") + " ";
      const textoConPrep = textoCompleto + prepNorm + " ";

      // Precalcular grupos que aplican a esta receta
      const gruposActivos = new Set();
      GRUPOS_CRITERIOS.forEach((g) => {
        // Para sopas_guisos y dulces_postres priorizamos etiquetas y título/descripción
        const fuente =
          g.clave === "sopas_guisos" || g.clave === "dulces_postres" || g.clave === "vegetariana" || g.clave === "desayuno"
            ? textoFuerte
            : textoCompleto;

        for (let i = 0; i < g.terminos.length; i++) {
          const tn = normalizar(g.terminos[i]);
          if (contieneTermino(fuente, tn)) {
            gruposActivos.add(g.clave);
            break;
          }
        }
      });

      return {
        receta: {
          id: rec.id,
          titulo: rec.titulo,
          categoria: rec.categoriaNombre,
          categoriaSlug: rec.categoriaSlug,
          descripcion: rec.descripcion,
          imagen: rec.imagen,
          url: "receta.html?id=" + encodeURIComponent(rec.id)
        },
        tituloNorm: " " + tituloNorm + " ",
        textoFuerte,
        textoCompleto,
        textoConPrep,
        gruposActivos
      };
    });

    return INDICE;
  }

  function extraerCriterios(consultaRaw) {
    let restante = normalizar(consultaRaw);
    if (!restante) return [];

    const criterios = [];
    const clavesUsadas = new Set();

    // 1. Detectar frases compuestas (de más larga a más corta)
    const frasesOrdenadas = [];
    GRUPOS_CRITERIOS.forEach((g) => {
      (g.frases || []).forEach((f) => {
        const fn = normalizar(f);
        if (fn) frasesOrdenadas.push({ frase: fn, grupo: g });
      });
    });
    frasesOrdenadas.sort((a, b) => b.frase.length - a.frase.length);

    let envuelto = " " + restante + " ";
    frasesOrdenadas.forEach(({ frase, grupo }) => {
      const patron = " " + frase + " ";
      if (envuelto.indexOf(patron) !== -1) {
        envuelto = envuelto.split(patron).join(" ");
        if (!clavesUsadas.has(grupo.clave)) {
          clavesUsadas.add(grupo.clave);
          criterios.push({
            tipo: "grupo",
            clave: grupo.clave,
            etiqueta: grupo.etiqueta,
            terminos: grupo.terminos.map(normalizar)
          });
        }
      }
    });

    // 2. Procesar palabras sueltas restantes
    const tokens = envuelto.trim().split(/\s+/).filter(Boolean);
    tokens.forEach((tok) => {
      if (tok.length < 2 || STOPWORDS.has(tok)) return;

      const grupo = TERMINO_A_GRUPO[tok] || TERMINO_A_GRUPO[tok.replace(/s$/, "")];
      if (grupo) {
        if (!clavesUsadas.has(grupo.clave)) {
          clavesUsadas.add(grupo.clave);
          criterios.push({
            tipo: "grupo",
            clave: grupo.clave,
            etiqueta: grupo.etiqueta,
            terminos: grupo.terminos.map(normalizar)
          });
        }
      } else {
        const claveLibre = "libre_" + tok;
        if (!clavesUsadas.has(claveLibre)) {
          clavesUsadas.add(claveLibre);
          criterios.push({
            tipo: "libre",
            clave: claveLibre,
            etiqueta: tok.charAt(0).toUpperCase() + tok.slice(1),
            termino: tok
          });
        }
      }
    });

    return criterios;
  }

  function evaluarReceta(entrada, criterios, consultaNorm) {
    const coincidencias = [];
    let puntaje = 0;

    // Coincidencia directa con el nombre de la receta
    if (consultaNorm.length >= 3 && entrada.tituloNorm.indexOf(consultaNorm) !== -1) {
      puntaje += 30;
    }

    criterios.forEach((c) => {
      let ok = false;
      if (c.tipo === "grupo") {
        if (entrada.gruposActivos.has(c.clave)) {
          ok = true;
          puntaje += 10;
          for (let i = 0; i < c.terminos.length; i++) {
            if (contieneTermino(entrada.tituloNorm, c.terminos[i])) {
              puntaje += 8;
              break;
            }
          }
        }
      } else {
        const t = c.termino;
        const singular = t.length > 4 ? t.replace(/(es|s)$/, "") : t;
        if (
          contieneTermino(entrada.tituloNorm, t) ||
          entrada.tituloNorm.indexOf(" " + singular) !== -1
        ) {
          ok = true;
          puntaje += 18;
        } else if (
          contieneTermino(entrada.textoCompleto, t) ||
          entrada.textoCompleto.indexOf(" " + singular) !== -1
        ) {
          ok = true;
          puntaje += 10;
        } else if (contieneTermino(entrada.textoConPrep, t)) {
          ok = true;
          puntaje += 5;
        }
      }

      if (ok) {
        coincidencias.push(c.etiqueta);
      }
    });

    return { coincidencias, puntaje };
  }

  function buscar(consulta) {
    const limpia = String(consulta || "").trim();
    if (!limpia) {
      return { estado: "vacio", criterios: [], resultados: [] };
    }

    const consultaNorm = normalizar(limpia);
    const criterios = extraerCriterios(limpia);

    if (!criterios.length) {
      return { estado: "sin_criterios", criterios: [], resultados: [] };
    }

    const indice = construirIndice();
    const exactos = [];
    const parciales = [];

    indice.forEach((entrada) => {
      const { coincidencias, puntaje } = evaluarReceta(entrada, criterios, consultaNorm);
      if (!coincidencias.length) return;

      const item = {
        receta: entrada.receta,
        coincidencias,
        puntaje
      };

      if (coincidencias.length === criterios.length) {
        exactos.push(item);
      } else {
        parciales.push(item);
      }
    });

    const ordenar = (a, b) =>
      b.coincidencias.length - a.coincidencias.length ||
      b.puntaje - a.puntaje ||
      a.receta.titulo.localeCompare(b.receta.titulo, "es");

    exactos.sort(ordenar);
    parciales.sort(ordenar);

    const etiquetasCriterios = criterios.map((c) => c.etiqueta);

    if (exactos.length) {
      return {
        estado: "exacto",
        criterios: etiquetasCriterios,
        resultados: exactos
      };
    }

    if (parciales.length) {
      return {
        estado: "parcial",
        criterios: etiquetasCriterios,
        resultados: parciales.slice(0, 18)
      };
    }

    return {
      estado: "ninguno",
      criterios: etiquetasCriterios,
      resultados: []
    };
  }

  window.RecetarioBuscador = {
    buscar,
    normalizar
  };
})();
