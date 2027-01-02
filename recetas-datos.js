/* Sabores de Venezuela (Recetario Interactivo) - Catálogo oficial de 13 categorías y 107 recetas */
(function () {
  const CATEGORIAS = [
  {
    "slug": "arepas",
    "carpeta": "grupo_arepas",
    "titulo": "Arepas Venezolanas",
    "subtitulo": "Masa base y 10 rellenos clásicos",
    "emoji": "🫓",
    "descripcion": "Alimento diario por excelencia en todo el territorio nacional. La preparación de la masa base es la misma en todas las regiones; su enorme variedad nace de los rellenos tradicionales.",
    "audioIntro": "grupo_arepas/audio/arepas_introduccion.mp3"
  },
  {
    "slug": "cachapas",
    "carpeta": "grupo_cachapas",
    "titulo": "Cachapas Venezolanas",
    "subtitulo": "Base de jojoto tierno y 11 rellenos clásicos",
    "emoji": "🥞",
    "descripcion": "Clásico irresistible de maíz tierno molido y dorado en budare, servido bien caliente con mantequilla y once rellenos tradicionales venezolanos.",
    "audioIntro": "grupo_cachapas/audio/cachapas_introduccion.mp3"
  },
  {
    "slug": "emblematicos",
    "carpeta": "grupo_emblematicos",
    "titulo": "Platos Nacionales Emblemáticos",
    "subtitulo": "Selección personal con las mejores comidas probadas en Venezuela.",
    "emoji": "🇻🇪",
    "descripcion": "Las 22 preparaciones más representativas de toda Venezuela: platos criollos, andinos, llaneros, costeros y festivos que forman parte esencial de nuestra identidad gastronómica.",
    "audioIntro": "grupo_emblematicos/audio/emblematicos_introduccion.mp3"
  },
  {
    "slug": "capital",
    "carpeta": "grupo_capital",
    "titulo": "Región Capital",
    "subtitulo": "Distrito Capital, Miranda y La Guaira",
    "emoji": "🏛️",
    "descripcion": "Comprende el Distrito Capital, Miranda y Vargas. Su cocina combina lo dulce con lo salado e incorpora productos de otras tierras sobre la base del típico sofrito venezolano.",
    "audioIntro": "grupo_capital/audio/capital_introduccion.mp3"
  },
  {
    "slug": "central",
    "carpeta": "grupo_central",
    "titulo": "Región Central",
    "subtitulo": "Aragua y Carabobo",
    "emoji": "🌽",
    "descripcion": "Abarca Aragua y Carabobo con gran diversidad alimentaria y marcada influencia europea, destacando tequeños de jojoto, tostones playeros, panelas de San Joaquín y dulces tradicionales.",
    "audioIntro": "grupo_central/audio/central_introduccion.mp3"
  },
  {
    "slug": "oriental",
    "carpeta": "grupo_oriental",
    "titulo": "Región Oriental",
    "subtitulo": "Anzoátegui, Monagas, Nueva Esparta y Sucre",
    "emoji": "🐟",
    "descripcion": "De tradición pesquera y agropecuaria con influencia antillana, destaca por sus preparaciones con cazón, mariscos, pescados frescos, tubérculos y dulces como el piñonate.",
    "audioIntro": "grupo_oriental/audio/oriental_introduccion.mp3"
  },
  {
    "slug": "guayana",
    "carpeta": "grupo_guayana",
    "titulo": "Región Guayana / Sur",
    "subtitulo": "Amazonas, Bolívar y Delta Amacuro",
    "emoji": "🌿",
    "descripcion": "Representa la mitad del territorio nacional con herencia indígena y amazónica. Se distingue por el mañoco, el merey, la palma de seje, el pelao de gallina y pescados de río como la sapoara.",
    "audioIntro": "grupo_guayana/audio/guayana_introduccion.mp3"
  },
  {
    "slug": "andes",
    "carpeta": "grupo_andes",
    "titulo": "Región Los Andes",
    "subtitulo": "Mérida, Táchira y Trujillo",
    "emoji": "⛰️",
    "descripcion": "Zona montañosa caracterizada por el uso de papas, batatas, carnes ahumadas, leguminosas y quesos ahumados. Sobresalen la pisca andina, el chungute y el currunchete.",
    "audioIntro": "grupo_andes/audio/andes_introduccion.mp3"
  },
  {
    "slug": "llanos",
    "carpeta": "grupo_llanos",
    "titulo": "Región Los Llanos",
    "subtitulo": "Apure, Barinas, Cojedes, Guárico y Portuguesa",
    "emoji": "🌾",
    "descripcion": "Extensas llanuras de tradición ganadera y quesera, con una cocina sustanciosa centrada en carne de res, cochino, chigüire, topocho, auyama y quesos llaneros.",
    "audioIntro": "grupo_llanos/audio/llanos_introduccion.mp3"
  },
  {
    "slug": "occidental",
    "carpeta": "grupo_occidental",
    "titulo": "Región Occidental",
    "subtitulo": "Falcón, Lara y Yaracuy",
    "emoji": "🌵",
    "descripcion": "Territorio agrícola y pecuario donde sobresale la cría de caprinos y la influencia antillana, con preparaciones como el chivo mechado, arepitas dulces, tungos, pira verde y pavitos.",
    "audioIntro": "grupo_occidental/audio/occidental_introduccion.mp3"
  },
  {
    "slug": "zuliana",
    "carpeta": "grupo_zuliana",
    "titulo": "Región Zuliana",
    "subtitulo": "Zulia y tradición marabina",
    "emoji": "🥥",
    "descripcion": "Fuerte tradición ganadera, quesera y costera que combina influencias indígenas y europeas en platos con coco, plátano, mandocas, macarronada y mojito de pescado.",
    "audioIntro": "grupo_zuliana/audio/zuliana_introduccion.mp3"
  },
  {
    "slug": "afrovenezolana",
    "carpeta": "grupo_afrovenezolana",
    "titulo": "Región Afrovenezolana",
    "subtitulo": "Costas centrales, Veroes, Sur del Lago y El Callao",
    "emoji": "🥁",
    "descripcion": "Herencia culinaria de las comunidades afrovenezolanas del sur del Lago de Maracaibo, Veroes, las costas centrales y Bolívar, con sabores intensos de plátano, fororo y hoja de plátano.",
    "audioIntro": "grupo_afrovenezolana/audio/afrovenezolana_introduccion.mp3"
  },
  {
    "slug": "complementarias",
    "carpeta": "grupo_complementarias",
    "titulo": "Recetas Complementarias",
    "subtitulo": "Salsas, consomés, bebidas y acompañantes",
    "emoji": "🌶️",
    "descripcion": "Preparaciones base, salsas tradicionales, consomés reconfortantes, bebidas populares y acompañantes de uso general en toda Venezuela.",
    "audioIntro": "grupo_complementarias/audio/complementarias_introduccion.mp3"
  }
];

  const RECETAS = [
  {
    "id": "bollos_pelones",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Bollos pelones",
    "descripcion": "Clásico caraqueño de esferas de masa de maíz rellenas de guiso criollo de carne molida y bañadas en salsa casera de tomate.",
    "imagen": "grupo_capital/img/bollos_pelones.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/bollos_pelones_preparacion.mp4?v=4",
    "audios": {
      "introduccion": "grupo_capital/audio/bollos_pelones_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/bollos_pelones_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/bollos_pelones_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Para el guiso",
        "items": [
          "250 g de carne molida",
          "2 cdas. de aceite de maíz",
          "½ taza de cebolla picadita y 1 diente de ajo triturado",
          "¼ taza de pimentón rojo picadito",
          "½ taza de tomate sin piel ni semillas picadito",
          "6 aceitunas verdes picaditas, 2 cdtas. de alcaparras y 2 cdas. de pasas negras",
          "4 cdas. de vino dulce de cocina y ¼ taza de consomé",
          "1 cdta. de sal y 1 pizca de pimienta"
        ]
      },
      {
        "subtitulo": "Para la salsa",
        "items": [
          "2 tazas de cebolla picadita y 2 dientes de ajo",
          "5 tazas de tomate picadito",
          "2 cdas. de mantequilla, sal y pimienta al gusto"
        ]
      },
      {
        "subtitulo": "Para la masa",
        "items": [
          "2 tazas de harina de maíz precocida y 2 ½ tazas de agua tibia",
          "1 cdta. de sal y 2 yemas de huevo"
        ]
      }
    ],
    "preparacion": [
      "Relleno: Caliente el aceite en una sartén y sofría la cebolla hasta transparentar. Añada el ajo y el pimentón y cocine 5 minutos. Incorpore la carne molida y cocine 5 minutos más. Agregue el tomate, aceitunas, alcaparras, pasas, vino y consomé. Ajuste sal y pimienta, cocine 10 minutos hasta secar un poco y retire.",
      "Salsa: Licúe la cebolla, el ajo y el tomate. Caliente la mantequilla en una sartén, vierta la salsa, cocine hasta espesar ligeramente y ajuste sal y pimienta.",
      "Masa y armado: Mezcle el agua tibia con la sal y la harina de maíz; deje reposar, amase hasta suavizar y añada las yemas. Forme los bollos rellenos. Lleve agua a hervor en una olla, baje el fuego y cocine los bollos en agua caliente sin hervir por 10 minutos o hasta que floten. Escurra, páselos a un caldero, cúbralos con la salsa y cocine unos minutos más."
    ],
    "etiquetas": [
      "carne",
      "res",
      "carne molida",
      "maiz",
      "tomate",
      "guiso",
      "almuerzo",
      "capital"
    ]
  },
  {
    "id": "bunuelos_yuca",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Buñuelos de yuca",
    "descripcion": "Crujientes bolitas doradas de yuca y queso blanco duro bañadas en un perfumado melao de papelón con clavos de olor.",
    "imagen": "grupo_capital/img/bunuelos_yuca.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/bunuelos_yuca_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/bunuelos_yuca_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/bunuelos_yuca_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/bunuelos_yuca_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Buñuelos",
        "items": [
          "500 g de yuca pelada, cocida y desvenada",
          "1 taza de queso blanco duro para freír en trozos",
          "1 huevo",
          "1 cda. de harina de trigo",
          "1 pizca de sal y aceite para freír"
        ]
      },
      {
        "subtitulo": "Melao de papelón",
        "items": [
          "2 tazas de papelón rallado",
          "½ taza de agua",
          "4 clavos de olor"
        ]
      }
    ],
    "preparacion": [
      "Procese la yuca cocida, el queso, el huevo, la harina y la sal hasta obtener una masa homogénea.",
      "Caliente aceite en una olla honda a fuego medio (175 °C / 350 °F). Humedezca las manos con aceite, forme bolitas iguales y fríalas de 4 en 4 hasta dorar. Escurra sobre papel absorbente.",
      "Para el melao, cocine el papelón, el agua y los clavos de olor a fuego medio-alto de 8 a 10 minutos hasta que dore y espese. Cuele y sirva bañando los buñuelos calientes."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "merienda",
      "yuca",
      "papelon",
      "queso",
      "vegetariana",
      "capital"
    ]
  },
  {
    "id": "jalea_mango",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Jalea de mango",
    "descripcion": "Dulce criollo tradicional de pulpa de mango verde cocida lentamente con azúcar hasta lograr una textura firme y aterciopelada.",
    "imagen": "grupo_capital/img/jalea_mango.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/jalea_mango_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/jalea_mango_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/jalea_mango_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/jalea_mango_instrucciones.mp3"
    },
    "ingredientes": [
      "600 g de pulpa de mango verde (aprox. 5 mangos verdes)",
      "600 g de azúcar"
    ],
    "preparacion": [
      "Cocine los mangos verdes enteros con su concha en agua hasta que ablanden por completo.",
      "Pélelos, extraiga toda la pulpa y pásela por un colador para eliminar las fibras.",
      "Coloque la pulpa colada en una olla con el azúcar y cocine a fuego lento moviendo continuamente hasta que hierva, espese y se despegue de la olla."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "mango",
      "fruta",
      "vegetariana",
      "vegana",
      "capital"
    ]
  },
  {
    "id": "ensalada_gallina",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Ensalada de gallina",
    "descripcion": "Acompañante festivo infaltable de la mesa venezolana: gallina desmechada con papa, zanahoria, vainitas y manzana verde en aderezo cremoso.",
    "imagen": "grupo_capital/img/ensalada_gallina.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/ensalada_gallina_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/ensalada_gallina_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/ensalada_gallina_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/ensalada_gallina_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Ensalada",
        "items": [
          "½ gallina limpia (sin vísceras, exceso de grasa ni piel)",
          "2 zanahorias medianas peladas y picadas",
          "3 papas medianas peladas y picadas",
          "100 g de vainitas frescas picadas (o guisantes en lata escurridos)",
          "1 manzana verde (opcional) y 1 limón maduro",
          "½ taza de cilantro picado",
          "2 hojas de laurel, 1 cdta. de comino y sal al gusto"
        ]
      },
      {
        "subtitulo": "Aderezo",
        "items": [
          "3 cdas. de mayonesa (o yogur natural)",
          "1 cda. de mostaza preparada",
          "½ cdta. de nuez moscada",
          "½ cdta. de pimienta blanca (o adobo)",
          "Sal al gusto"
        ]
      }
    ],
    "preparacion": [
      "Cocine la gallina a fuego vivo en abundante agua, retire la espuma al hervir y agregue laurel, comino y sal. Cocine destapada aproximadamente 1 hora y 30 minutos hasta ablandar. Escurra, deje enfriar y desmeche finamente la carne.",
      "Aparte, hierva 1,5 litros de agua con 1 cdta. de sal; cocine las zanahorias y vainitas, y 10 minutos después agregue las papas. Cocine 20 minutos más hasta que queden firmes, escurra y deje enfriar.",
      "Pique la manzana en cuadritos rociándola con limón. Mezcle los ingredientes del aderezo en un bol. En una ensaladera integre la gallina, hortalizas, manzana, aderezo y cilantro. Sirva a temperatura ambiente o fría."
    ],
    "etiquetas": [
      "pollo",
      "gallina",
      "ensalada",
      "papa",
      "zanahoria",
      "navidad",
      "capital"
    ]
  },
  {
    "id": "olleta_gallo",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Olleta de gallo",
    "descripcion": "Plato colonial mantuano de caldo espeso y agridulce con gallo o gallina, vino tinto dulce, papelón, aceitunas, alcaparras y hierbas frescas.",
    "imagen": "grupo_capital/img/olleta_gallo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/olleta_gallo_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/olleta_gallo_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/olleta_gallo_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/olleta_gallo_instrucciones.mp3"
    },
    "ingredientes": [
      "1 gallo o ½ gallina grande despresados (sin piel ni vísceras)",
      "½ cebolla rallada, 1 rama entera de cebollín y 1 rama picada",
      "4 dientes de ajo machacados y ½ rama de ajoporro picada",
      "½ pimentón rojo en cuadritos y 4 ajíes dulces en cuadritos",
      "2 tomates maduros licuados o rallados",
      "1 ramo de perejil picado y 1 ramito de yerbabuena",
      "4 cdas. de encurtidos picados, 2 cdas. de aceitunas en rodajas y 1 cda. de alcaparras picadas",
      "1 panela (200 g) de papelón rallado y 2 cdas. de pan rallado",
      "1 taza de vino tinto dulce, 1 cda. de salsa inglesa y 1 cda. de mostaza",
      "4 cdas. de aceite onotado, 2 hojas de laurel, 1 cdta. de pimienta negra o adobo, 1 cdta. de semillas de cilantro machacadas y sal al gusto"
    ],
    "preparacion": [
      "Cocine las presas en 3 litros de agua con 1 cda. de sal a fuego alto; espume al hervir y añada perejil, laurel, la rama entera de cebollín y semillas de cilantro. Cocine 1 hora y media hasta ablandar. Retire las presas, deje enfriar, descarne y corte en trozos.",
      "Sofría en aceite onotado la cebolla, cebollín picado, ajos, pimentón, ajíes y ajoporro. Añada los tomates, cocine 5 minutos e incorpore encurtidos, salsa inglesa, vino, mostaza, papelón y pimienta; cocine 10 minutos más.",
      "Retire el laurel y el cebollín del caldo, agregue el sofrito, la carne, el pan rallado, aceitunas y alcaparras. Hierva 10 minutos más, agregue perejil y deje reposar 10 minutos antes de servir."
    ],
    "etiquetas": [
      "pollo",
      "gallina",
      "gallo",
      "sopa",
      "guiso",
      "papelon",
      "onoto",
      "almuerzo",
      "capital"
    ]
  },
  {
    "id": "lengua_res_salsa",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Lengua de res en salsa",
    "descripcion": "Rodajas sumamente tiernas de lengua de res estofadas en una rica salsa criolla de tomate maduro, vino tinto dulce, papelón, clavos y albahaca.",
    "imagen": "grupo_capital/img/lengua_res_salsa.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/lengua_res_salsa_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/lengua_res_salsa_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/lengua_res_salsa_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/lengua_res_salsa_instrucciones.mp3"
    },
    "ingredientes": [
      "1 lengua de res lavada y 1 limón maduro",
      "1 cebolla mediana picada y 4 dientes de ajo machacados",
      "½ pimentón pintón picado y 4 ajíes dulces con semillas picados",
      "1 rama entera de apioespaña",
      "8 tomates maduros licuados o rallados",
      "½ taza de papelón rallado y 1 taza de vino tinto dulce",
      "4 cdas. de aceite onotado y 4 clavos de olor",
      "1 manojo de albahaca fresca",
      "½ cdta. de pimienta negra o adobo y sal al gusto"
    ],
    "preparacion": [
      "Frote la lengua con el limón, colóquela en una olla con 3 litros de agua y 1 cda. de sal y hierva a fuego alto. Baje a fuego medio y cocine destapada unas 2 horas hasta ablandar. Deje enfriar, retire la piel exterior y grasas, y corte en rodajas de 1 cm.",
      "Sofría en aceite onotado la cebolla, ajos, pimentón, ajíes y apioespaña. Agregue los tomates, vino y papelón; sazone con clavos, albahaca, pimienta y sal.",
      "Incorpore la lengua y 1 taza del caldo de cocción. Cocine tapado a fuego mínimo por 20 minutos hasta espesar. Rectifique sal, repose 10 minutos y sirva caliente."
    ],
    "etiquetas": [
      "carne",
      "res",
      "lengua",
      "guiso",
      "salsa",
      "tomate",
      "papelon",
      "onoto",
      "almuerzo",
      "capital"
    ]
  },
  {
    "id": "marquesa_chocolate",
    "categoriaSlug": "capital",
    "categoriaNombre": "Región Capital",
    "titulo": "Marquesa de chocolate",
    "descripcion": "El postre frío más querido de Venezuela: capas alternadas de galletas María humedecidas en leche, crema suave y chocolate de taza con un toque de ron.",
    "imagen": "grupo_capital/img/marquesa_chocolate.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_capital/marquesa_chocolate_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_capital/audio/marquesa_chocolate_introduccion.mp3",
      "ingredientes": "grupo_capital/audio/marquesa_chocolate_ingredientes.mp3",
      "preparacion": "grupo_capital/audio/marquesa_chocolate_instrucciones.mp3"
    },
    "ingredientes": [
      "2 paquetes de galletas María (aprox. ½ kg)",
      "100 g de mantequilla o margarina fría",
      "150 g de azúcar blanca (preferiblemente pulverizada)",
      "1 huevo batido",
      "100 g de chocolate de taza",
      "1 cda. de ron y 1 cda. de esencia de vainilla",
      "1 taza de leche líquida y 1 cda. de aceite vegetal"
    ],
    "preparacion": [
      "Bata la mantequilla en cuadros con el azúcar hasta cremar; agregue el huevo en hilo continuo y la vainilla hasta obtener una crema suave y homogénea.",
      "Aparte, derrita al baño de María el chocolate picado con el aceite y el ron; deje reposar 10 minutos.",
      "En un molde hondo coloque una capa de crema de mantequilla, luego galletas humedecidas brevemente en leche, otra capa delgada de crema y un poco de chocolate. Repita las capas terminando con chocolate. Refrigere por 2 horas antes de servir."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "chocolate",
      "galletas",
      "frio",
      "merienda",
      "capital"
    ]
  },
  {
    "id": "crema_lentejas_batata",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Crema de lentejas y batatas asadas",
    "descripcion": "Crema reconfortante y especiada que combina lentejas cocidas, batatas horneadas, nata, jengibre y cúrcuma.",
    "imagen": "grupo_central/img/crema_lentejas_batata.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/crema_lentejas_batata_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/crema_lentejas_batata_introduccion.mp3",
      "ingredientes": "grupo_central/audio/crema_lentejas_batata_ingredientes.mp3",
      "preparacion": "grupo_central/audio/crema_lentejas_batata_instrucciones.mp3"
    },
    "ingredientes": [
      "230 g de lentejas cocidas",
      "120 g de batatas asadas",
      "100 g de nata",
      "100 ml de caldo (carne o verduras)",
      "Jengibre fresco, cúrcuma, pimentón picante, comino y aceite de oliva al gusto",
      "Hojas de cilantro para decorar"
    ],
    "preparacion": [
      "Limpie y pinche las batatas con un tenedor; hornéelas a 180 °C (356 °F) sobre papel aluminio por aproximadamente 1 hora hasta ablandar. Deje enfriar y extraiga la pulpa.",
      "Licúe o procese las lentejas, la pulpa de batata, el caldo, la nata, las especias y el aceite hasta lograr una crema homogénea.",
      "Rectifique textura con más caldo si es necesario y sirva decorada con hojas frescas de cilantro."
    ],
    "etiquetas": [
      "sopa",
      "crema",
      "lentejas",
      "batata",
      "vegetariana",
      "central"
    ]
  },
  {
    "id": "papas_rellenas_morcilla",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Papas rellenas con morcilla",
    "descripcion": "Canoas de papa horneadas y gratinadas con queso blanco, rellenas de puré con morcilla sofrita, vegetales y bañadas con salsa casera de ajo.",
    "imagen": "grupo_central/img/papas_rellenas_morcilla.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/papas_rellenas_morcilla_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_central/audio/papas_rellenas_morcilla_introduccion.mp3",
      "ingredientes": "grupo_central/audio/papas_rellenas_morcilla_ingredientes.mp3",
      "preparacion": "grupo_central/audio/papas_rellenas_morcilla_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Para las papas",
        "items": [
          "4 papas grandes",
          "1 morcilla",
          "1 zanahoria, 1 ajoporro y 1 cebolla",
          "1 huevo",
          "30 g de pan rallado y 30 g de queso blanco"
        ]
      },
      {
        "subtitulo": "Salsa de ajo",
        "items": [
          "1 huevo y 1 diente de ajo",
          "¼ taza de aceite",
          "Jugo de medio limón y sal al gusto"
        ]
      }
    ],
    "preparacion": [
      "Cocine las papas en agua con sal hasta ablandar, déjelas enfriar, córtelas a la mitad y ahueque formando canoas; haga un puré con la pulpa extraída.",
      "Pique en cubos pequeños la zanahoria, cebolla y ajoporro. Retire la piel a la morcilla, sofríala desmenuzada y agregue los vegetales por 5 minutos; deje enfriar.",
      "Mezcle la morcilla y vegetales con el puré, el pan rallado y el huevo. Rellene las papas, cubra con queso blanco y hornee a 180 °C (356 °F) durante 15 minutos hasta dorar. Licúe los ingredientes de la salsa de ajo hasta obtener una crema y bañe las papas al servir."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "morcilla",
      "papa",
      "queso",
      "horno",
      "central"
    ]
  },
  {
    "id": "majarete_coco",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Majarete de coco",
    "descripcion": "Clásico dulce venezolano de consistencia cremosa tipo flan hecho con leche de coco fresca, harina de maíz, papelón y canela.",
    "imagen": "grupo_central/img/majarete_coco.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/majarete_coco_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/majarete_coco_introduccion.mp3",
      "ingredientes": "grupo_central/audio/majarete_coco_ingredientes.mp3",
      "preparacion": "grupo_central/audio/majarete_coco_instrucciones.mp3"
    },
    "ingredientes": [
      "250 g de harina de maíz",
      "1 coco fresco",
      "2 tazas de leche entera y 1 lata de leche condensada",
      "2 tazas de agua",
      "1 papelón rallado",
      "Canela en rama y en polvo",
      "1 pizca de sal"
    ],
    "preparacion": [
      "Licúe la pulpa blanca del coco con 1 taza de agua tibia, cuele y vuelva a licuar el bagazo con 1 taza de agua fría para obtener 2 tazas de leche de coco.",
      "Disuelva la harina de maíz en 1 taza de leche de coco y 1 taza de leche entera. Lleve a una olla de fondo grueso a fuego bajo con la sal y la canela en rama.",
      "Al hervir, añada el papelón rallado, el resto de la leche de coco y la leche condensada. Cocine a fuego bajo por 15 minutos removiendo constantemente hasta espesar bien. Vierta en un molde, deje enfriar a temperatura ambiente, refrigere 3 horas hasta cuajar y sirva espolvoreado con canela."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "coco",
      "maiz",
      "papelon",
      "canela",
      "vegetariana",
      "central"
    ]
  },
  {
    "id": "tequenos_jojoto",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Tequeños de jojoto",
    "descripcion": "Crujientes bastones de queso blanco duro envueltos en una suave y ligeramente dulce masa de maíz tierno y harina de maíz amarilla.",
    "imagen": "grupo_central/img/tequenos_jojoto.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/tequenos_jojoto_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/tequenos_jojoto_introduccion.mp3",
      "ingredientes": "grupo_central/audio/tequenos_jojoto_ingredientes.mp3",
      "preparacion": "grupo_central/audio/tequenos_jojoto_instrucciones.mp3"
    },
    "ingredientes": [
      "3 jojotos grandes desgranados y molidos",
      "1 ½ tazas de harina de maíz precocida (preferiblemente amarilla), más ½ taza adicional para cubrir",
      "1 cda. de mantequilla o margarina",
      "½ kg de queso blanco duro en bastones (2 × 6 cm)",
      "2 tazas de aceite vegetal",
      "½ cdta. de sal"
    ],
    "preparacion": [
      "Amase los jojotos molidos con la taza y media de harina, la mantequilla y la sal hasta obtener una masa suave y dúctil (ajuste con leche, agua o más harina según la humedad).",
      "Extienda una porción en la palma, envuelva un bastón de queso uniformemente y pase cada tequeño por la harina restante.",
      "Fría en abundante aceite bien caliente hasta dorar parejo, escurra sobre papel absorbente y sirva calientes."
    ],
    "etiquetas": [
      "jojoto",
      "maiz",
      "queso",
      "queso blanco",
      "merienda",
      "desayuno",
      "vegetariana",
      "central"
    ]
  },
  {
    "id": "toston_playero",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Tostón playero",
    "descripcion": "El sabor inconfundible de las playas venezolanas: discos crujientes de plátano verde frito coronados con ensalada rallada, salsa rosada y abundante queso blanco.",
    "imagen": "grupo_central/img/toston_playero.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/toston_playero_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/toston_playero_introduccion.mp3",
      "ingredientes": "grupo_central/audio/toston_playero_ingredientes.mp3",
      "preparacion": "grupo_central/audio/toston_playero_instrucciones.mp3"
    },
    "ingredientes": [
      "2 plátanos verdes pelados y cortados en rodajas diagonales de 5 cm (conservados en agua)",
      "1 ajo machacado disuelto en 2 tazas de agua con 1 cdta. de sal",
      "1 taza de repollo en juliana fina, 1 taza de zanahoria rallada y 1 ramo de cilantro picado",
      "3 cdas. de mayonesa, 1 cda. de kétchup y ½ cdta. de salsa de soya",
      "1 taza de queso blanco fresco rallado",
      "Jugo de 1 limón y ½ taza de aceite para freír"
    ],
    "preparacion": [
      "Escurra las rodajas de plátano verde y fríalas en el aceite caliente a fuego medio hasta que ablanden ligeramente sin dorar. Retírelas, aplástelas sobre una tabla hasta obtener discos delgados, sumérjalas brevemente en el agua con ajo y sal, y vuelva a freírlas en aceite bien caliente hasta que queden doradas y crujientes; escurra sobre papel absorbente.",
      "Aparte, mezcle el repollo, la zanahoria y el cilantro con el jugo de limón, la mayonesa, el kétchup y la salsa de soya.",
      "Sirva los tostones calientes cubiertos con esta ensalada y abundante queso blanco rallado."
    ],
    "etiquetas": [
      "platano",
      "platano verde",
      "toston",
      "queso",
      "ensalada",
      "vegetariana",
      "central"
    ]
  },
  {
    "id": "albondigas_salsa",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Albóndigas en salsa",
    "descripcion": "Albóndigas jugosas de carne molida aromatizadas con sofrito licuado y cocidas lentamente en salsa casera de tomate, onoto y albahaca.",
    "imagen": "grupo_central/img/albondigas_salsa.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/albondigas_salsa_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/albondigas_salsa_introduccion.mp3",
      "ingredientes": "grupo_central/audio/albondigas_salsa_ingredientes.mp3",
      "preparacion": "grupo_central/audio/albondigas_salsa_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Albóndigas",
        "items": [
          "½ kg de carne molida de res",
          "1 huevo batido y ½ taza de pan rallado",
          "½ cebolla picada, 3 dientes de ajo y 2 ajíes dulces",
          "1 rama de apioespaña y 1 ramo de perejil",
          "1 cdta. de orégano, 1 cdta. de pimienta negra o adobo y sal al gusto"
        ]
      },
      {
        "subtitulo": "Salsa",
        "items": [
          "½ cebolla en cuadritos, 1 rama de cebollín picada y 3 dientes de ajo machacados",
          "½ pimentón rojo picado y 2 ajíes dulces con semillas picados",
          "8 tomates maduros licuados o rallados",
          "1 manojo de albahaca fresca picada",
          "4 cdas. de aceite onotado y sal al gusto"
        ]
      }
    ],
    "preparacion": [
      "Licúe la cebolla, ajos, ajíes, apioespaña y perejil con un mínimo de agua. Mezcle con la carne, huevo, pan rallado, orégano, pimienta y sal; forme las albóndigas y dórelas en una olla con el aceite onotado. Retire y reserve.",
      "En el mismo aceite sofría la cebolla, cebollín, ajos, pimentón y ajíes de la salsa. Incorpore los tomates, albahaca y sal.",
      "Devuelva las albóndigas, baje el fuego al mínimo y cocine tapado por 30 minutos volteándolas ocasionalmente. Sirva bañadas con su salsa."
    ],
    "etiquetas": [
      "carne",
      "res",
      "carne molida",
      "guiso",
      "salsa",
      "tomate",
      "onoto",
      "almuerzo",
      "central"
    ]
  },
  {
    "id": "panelas_san_joaquin",
    "categoriaSlug": "central",
    "categoriaNombre": "Región Central",
    "titulo": "Panelas de San Joaquín",
    "descripcion": "Emblemáticos bizcochos tostados carabobeños hechos con almidón de yuca, papelón y anís dulce, perfectos para acompañar con café.",
    "imagen": "grupo_central/img/panelas_san_joaquin.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_central/panelas_san_joaquin_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_central/audio/panelas_san_joaquin_introduccion.mp3",
      "ingredientes": "grupo_central/audio/panelas_san_joaquin_ingredientes.mp3",
      "preparacion": "grupo_central/audio/panelas_san_joaquin_instrucciones.mp3"
    },
    "ingredientes": [
      "1 taza de harina de trigo cernida",
      "1 taza de almidón de yuca fino o maicena",
      "6 huevos",
      "1 taza de papelón rallado fino",
      "1 cdta. de esencia de vainilla y ½ cdta. de anís dulce",
      "1 cda. de grasa y 2 cdas. de harina para el molde"
    ],
    "preparacion": [
      "Mezcle la harina de trigo con el almidón. Separe los huevos y bata las claras a punto de nieve; agregue las yemas, vainilla, papelón y anís sin dejar de batir hasta cremar. Incorpore poco a poco las harinas.",
      "Vierta en un molde rectangular engrasado y enharinado (3 cm de altura) y hornee a 180 °C (350 °F) por 20 minutos hasta que un palillo salga seco.",
      "Deje reposar 10 minutos, desmolde y, al enfriar completamente, corte en rodajas de 1 a 2 cm. Colóquelas en una bandeja plana engrasada y enharinada y hornee a 150 °C (300 °F) por 10 minutos más hasta dorar ligeramente. Deje enfriar antes de consumir."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "merienda",
      "papelon",
      "anis",
      "horno",
      "central"
    ]
  },
  {
    "id": "pisillo_oriental",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Pisillo oriental",
    "descripcion": "Tradicional guiso desmechado de cazón fresco con sofrito de ajíes dulces, cebolla, cebollín y ajo, acompañado de arroz blanco.",
    "imagen": "grupo_oriental/img/pisillo_oriental.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/pisillo_oriental_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/pisillo_oriental_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/pisillo_oriental_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/pisillo_oriental_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de cazón fresco",
      "1 cabeza de ajo machacado",
      "6 ajíes dulces picados",
      "1 cebolla grande y 1 cebollín picados",
      "Sal, pimienta, aceite y vinagre al gusto"
    ],
    "preparacion": [
      "Sancoche el pescado en agua con sal y un toque de vinagre hasta ablandar; desméchelo retirando piel y cartílagos.",
      "Aparte, pique los ajíes dulces, la cebolla, el ajo y el cebollín y prepare un sofrito aromático en aceite.",
      "Agregue el sofrito al cazón, añada 1 taza de agua, sal y pimienta, tape y deje sudar a fuego medio hasta que espese la salsa. Sirva con arroz blanco."
    ],
    "etiquetas": [
      "pescado",
      "cazon",
      "guiso",
      "almuerzo",
      "oriental"
    ]
  },
  {
    "id": "funche_pollo",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Funche con pollo",
    "descripcion": "Suave masa cocida de harina de maíz aromatizada con onoto y rellena de pollo desmechado guisado con aliños criollos.",
    "imagen": "grupo_oriental/img/funche_pollo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/funche_pollo_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/funche_pollo_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/funche_pollo_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/funche_pollo_instrucciones.mp3"
    },
    "ingredientes": [
      "200 g de harina de maíz",
      "1 cdta. de onoto o cúrcuma y 1 cda. de aceite",
      "2 tazas de caldo de pollo o agua",
      "1 pechuga de pollo sancochada y desmechada",
      "Pimentón, cebolla, ajo, ajoporro y sal al gusto"
    ],
    "preparacion": [
      "Pique finamente todos los aliños. Sofría la cebolla en un caldero con aceite y onoto hasta transparentar, incorpore el resto de los aliños y por último el pollo desmechado.",
      "Agregue el caldo o agua, deje hervir y, al integrar los sabores, baje el fuego y añada la harina poco a poco sin dejar de revolver hasta formar una masa gruesa que se despegue del caldero.",
      "Compacte en un recipiente aceitado, deje enfriar, desmolde y corte en porciones."
    ],
    "etiquetas": [
      "pollo",
      "maiz",
      "harina de maiz",
      "onoto",
      "almuerzo",
      "cena",
      "oriental"
    ]
  },
  {
    "id": "frijolitos_auyama_batata",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Frijolitos con auyama y batata",
    "descripcion": "Sustancioso plato oriental de frijoles blancos cocidos con huesitos ahumados, auyama, batata, plátano y un toque de papelón.",
    "imagen": "grupo_oriental/img/frijolitos_auyama_batata.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/frijolitos_auyama_batata_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/frijolitos_auyama_batata_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/frijolitos_auyama_batata_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/frijolitos_auyama_batata_instrucciones.mp3"
    },
    "ingredientes": [
      "¼ kg (250 g) de frijoles blancos remojados la noche anterior",
      "150 g de huesitos ahumados",
      "½ kg de auyama en cubos y 2 batatas medianas en cubos",
      "1 plátano maduro o pintón en trozos",
      "1 cebolla picadita, 1 rama de cebollín y 1 rama de cilantro",
      "2 dientes de ajo picados y 2 ajíes dulces",
      "2 cdas. de aceite de onoto y 2 cdas. de azúcar o melaza de papelón",
      "1 pizca de orégano, 1 cdta. de pimienta y sal al gusto"
    ],
    "preparacion": [
      "Remoje los frijoles la noche anterior y deseche el agua. Cocínelos con los huesitos ahumados en suficiente agua hasta ablandar.",
      "Agregue la batata y el plátano, cocine 10 minutos, añada la auyama y continúe hasta que la batata ablande.",
      "Aparte, sofría en aceite onotado la cebolla, cebollín, ajos, ajíes, orégano y sal. Incorpore el sofrito a la olla, cocine hasta espesar el caldo, condimente con sal, cilantro y azúcar o papelón, y sirva caliente."
    ],
    "etiquetas": [
      "frijoles",
      "granos",
      "auyama",
      "batata",
      "platano",
      "cerdo",
      "cochino",
      "sopa",
      "guiso",
      "onoto",
      "oriental"
    ]
  },
  {
    "id": "arroz_chipichipi",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Arroz con chipichipi",
    "descripcion": "Joyita marina del oriente venezolano: arroz sabroso cocido en caldo colado de almejitas chipichipi con sofrito de ají dulce y onoto.",
    "imagen": "grupo_oriental/img/arroz_chipichipi.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/arroz_chipichipi_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/arroz_chipichipi_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/arroz_chipichipi_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/arroz_chipichipi_instrucciones.mp3"
    },
    "ingredientes": [
      "1 ½ kg de chipichipi en concha",
      "2 tazas de arroz blanco",
      "½ cebolla picada y 1 rama de cebollín picada",
      "4 dientes de ajo picados y 4 ajíes dulces con semillas picados",
      "1 rama de apioespaña picada y 1 zanahoria mediana picada",
      "1 ramo de perejil picado",
      "4 cdas. de aceite onotado y sal al gusto"
    ],
    "preparacion": [
      "Lave los chipichipis y déjelos en agua 30 minutos cambiando el agua un par de veces para eliminar la arena. Hiérvalos en 3 litros de agua con 1 cda. de sal por 10 minutos; escoja solo los que se abrieron, cuele el caldo con una tela de algodón, extraiga la carne, enjuáguela y resérvela en el caldo.",
      "Sofría en un caldero con aceite onotado la cebolla, cebollín, ajos, ajíes, apioespaña y zanahoria. Agregue la carne de chipichipi y 5 tazas del caldo.",
      "Al hervir, incorpore el arroz, sazone con sal, baje el fuego al mínimo y cocine de 20 a 25 minutos hasta ablandar. Espolvoree perejil fresco y sirva caliente."
    ],
    "etiquetas": [
      "pescado",
      "mariscos",
      "chipichipi",
      "arroz",
      "onoto",
      "almuerzo",
      "oriental"
    ]
  },
  {
    "id": "guiso_pescado_bolitas",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Guiso de pescado con bolitas de masa",
    "descripcion": "Filetes de pescado blanco estofados en salsa criolla de vino tinto, aceitunas y alcaparras, servidos con suaves bolitas de masa de maíz.",
    "imagen": "grupo_oriental/img/guiso_pescado_bolitas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/guiso_pescado_bolitas_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/guiso_pescado_bolitas_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/guiso_pescado_bolitas_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/guiso_pescado_bolitas_instrucciones.mp3"
    },
    "ingredientes": [
      "½ kg de filetes de pescado blanco",
      "1 ½ tazas de harina de maíz y 2 tazas de agua tibia",
      "1 cebolla en cuadritos y 4 ajos machacados",
      "1 pimentón rojo en julianas y 2 ajíes dulces enteros",
      "1 rama de apioespaña picada y 1 ramo de perejil picado",
      "2 tomates maduros en julianas",
      "Jugo de 1 limón y 1 cdta. de mostaza",
      "½ taza de aceitunas y 1 cda. de alcaparras picadas",
      "1 taza de vino tinto dulce y 6 cdas. de aceite onotado",
      "1 cdta. de pimienta negra o adobo y sal al gusto"
    ],
    "preparacion": [
      "Marine el pescado 1 hora con limón, mostaza, pimienta y sal. Licúe los ajíes en las 2 tazas de agua y amase con la harina, 2 cdas. de aceite onotado y sal; forme 12 bolitas y cocínelas en 2 litros de agua hirviendo con sal por 15 minutos hasta que floten. Escurra y reserve.",
      "Dore el pescado en aceite onotado por ambos lados y reserve. En el mismo caldero sofría cebolla, ajos, pimentón y apioespaña; agregue tomates, vino, aceitunas y alcaparras.",
      "Baje el fuego, incorpore el pescado y las bolitas de masa y cocine tapado 15 minutos. Rectifique sal, agregue perejil y repose 5 minutos antes de servir."
    ],
    "etiquetas": [
      "pescado",
      "guiso",
      "maiz",
      "onoto",
      "almuerzo",
      "oriental"
    ]
  },
  {
    "id": "cuajado_pescado",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Cuajado de pescado",
    "descripcion": "Pastel horneado tradicional de Semana Santa en oriente: capas de tajadas de plátano maduro, pisillo de cazón, huevo batido y queso blanco.",
    "imagen": "grupo_oriental/img/cuajado_pescado.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/cuajado_pescado_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/cuajado_pescado_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/cuajado_pescado_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/cuajado_pescado_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de cazón fresco en ruedas",
      "4 huevos batidos con sal y 1 taza de queso blanco fresco rallado",
      "1 cebolla picada, 1 rama de cebollín entera y 1 picada",
      "6 dientes de ajo machacados, 1 pimentón pintón picado y 6 ajíes dulces con semillas picados",
      "1 ramo de cilantro picado y jugo de 1 limón",
      "3 plátanos maduros en tajadas",
      "4 cdas. de aceite vegetal, 4 cdas. de aceite onotado y 1 cda. de mantequilla o margarina",
      "1 cdta. de comino, 1 cdta. de pimienta negra o adobo y sal al gusto"
    ],
    "preparacion": [
      "Cocine el cazón con la rama entera de cebollín en 2 litros de agua con ½ cda. de sal por 1 hora hasta ablandar. Escurra, deje enfriar, desmeche eliminando piel y cartílagos y exprima bien el exceso de agua. Fría las tajadas de plátano en aceite sin onotar y escurra.",
      "Sofría en aceite onotado la cebolla, cebollín picado, ajos, pimentón y ajíes; agregue el cazón, limón, comino y pimienta y cocine 15 minutos hasta obtener un pisillo seco y ligeramente dorado. Agregue cilantro y rectifique sal.",
      "En una bandeja engrasada alterne una capa de tajadas, el pisillo y el resto de tajadas; vierta los huevos batidos encima, espolvoree queso y hornee a 180 °C (350 °F) por 30 minutos. Repose 10 minutos antes de cortar."
    ],
    "etiquetas": [
      "pescado",
      "cazon",
      "platano",
      "tajadas",
      "huevo",
      "queso",
      "horno",
      "onoto",
      "oriental"
    ]
  },
  {
    "id": "pinonate",
    "categoriaSlug": "oriental",
    "categoriaNombre": "Región Oriental",
    "titulo": "Piñonate",
    "descripcion": "Famoso dulce artesanal margariteño de lechosa verde rallada cocida largamente en melado especiado de papelón y naranja.",
    "imagen": "grupo_oriental/img/pinonate.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_oriental/pinonate_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_oriental/audio/pinonate_introduccion.mp3",
      "ingredientes": "grupo_oriental/audio/pinonate_ingredientes.mp3",
      "preparacion": "grupo_oriental/audio/pinonate_instrucciones.mp3"
    },
    "ingredientes": [
      "1 lechosa verde (aprox. 1 kg)",
      "4 tazas de papelón rallado",
      "Ralladura de 1 naranja (preferiblemente cajera)",
      "1 cdta. de canela molida y ½ cdta. de clavos de olor molidos",
      "2 tazas de agua"
    ],
    "preparacion": [
      "La noche anterior haga incisiones superficiales a la lechosa y déjela exudar. Al día siguiente lávela, séquela y rállela por el lado grueso sin retirar concha ni semillas.",
      "Prepare un melado hirviendo el agua con el papelón, ralladura de naranja, canela y clavos. Incorpore la lechosa rallada y bata con cuchara de madera al menos 1 hora hasta obtener una jalea gruesa.",
      "Vierta sobre una tabla o bandeja plana y continúe batiendo unos 30 minutos para evaporar humedad. Extienda con un espesor de 2 a 3 cm, deje enfriar completamente y corte en cuadros o rectángulos."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "lechosa",
      "papaya",
      "papelon",
      "naranja",
      "vegetariana",
      "vegana",
      "oriental"
    ]
  },
  {
    "id": "pelao_gallina",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Pelao de gallina",
    "descripcion": "Emblemático arroz asopado guayanés de intenso color acaramelado, cocinado con gallina dorada en papelón, aceite onotado, alcaparras y encurtidos.",
    "imagen": "grupo_guayana/img/pelao_gallina.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/pelao_gallina_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/pelao_gallina_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/pelao_gallina_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/pelao_gallina_instrucciones.mp3"
    },
    "ingredientes": [
      "½ gallina sin piel ni vísceras en presas pequeñas",
      "2 tazas de arroz y 2 tomates maduros sin piel troceados",
      "1 cebolla mediana picada y 2 ajos machacados",
      "½ pimentón pintón picado y 4 ajíes dulces con semillas picados",
      "1 rama de cebollín picada",
      "1 cda. de alcaparras picadas y 1 cda. de encurtidos en vinagre picados",
      "1 cda. de comino y ½ cda. de pimienta negra o adobo",
      "½ taza de aceite onotado, 2 cdas. de papelón rallado y sal al gusto"
    ],
    "preparacion": [
      "Caliente la mitad del aceite con el papelón en un caldero; al disolverse, dore las presas de gallina por todos lados y reserve.",
      "En el mismo caldero agregue el resto del aceite y sofría cebolla, ajo, cebollín, pimentón, ajíes y tomates por 10 minutos. Devuelva la gallina, agregue 1 litro de agua caliente, sal, comino y pimienta; hierva, tape y cocine a fuego mínimo por 1 hora y 45 minutos.",
      "Añada el arroz, 1 litro más de agua caliente, alcaparras y encurtidos; rectifique sal, tape y cocine 30 minutos más removiendo ocasionalmente. Repose tapado 10 minutos antes de servir (debe quedar asopado con el grano firme)."
    ],
    "etiquetas": [
      "pollo",
      "gallina",
      "arroz",
      "sopa",
      "guiso",
      "asopado",
      "papelon",
      "onoto",
      "almuerzo",
      "guayana"
    ]
  },
  {
    "id": "noquis_batata",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Ñoquis de batata",
    "descripcion": "Suaves ñoquis caseros elaborados con puré de batata horneada y servidos con una salsa rústica de tomates maduros y orégano fresco.",
    "imagen": "grupo_guayana/img/noquis_batata.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/noquis_batata_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/noquis_batata_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/noquis_batata_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/noquis_batata_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Ñoquis",
        "items": [
          "500 g de batata pelada",
          "170 g de harina de trigo",
          "20 g de margarina",
          "Sal y nuez moscada al gusto"
        ]
      },
      {
        "subtitulo": "Salsa de tomate",
        "items": [
          "550 g de tomates muy maduros",
          "50 ml de caldo de verduras",
          "1 cdta. de aceite y 1 cdta. de orégano fresco",
          "Sal y pimienta al gusto"
        ]
      }
    ],
    "preparacion": [
      "Hornee la batata a 150 °C por 45 minutos hasta ablandar y haga un puré homogéneo.",
      "Sobre un mesón haga una corona con la harina y la sal, coloque el puré, la margarina y la nuez moscada en el centro y amase suavemente hasta lograr una masa lisa; repose 10 minutos. Corte porciones de 2 a 3 cm, márquelas con un tenedor, enharine y cocine en abundante agua hirviendo con sal hasta que suban a la superficie.",
      "Para la salsa, pele y pique los tomates en cubos pequeños; cocine a fuego medio con el caldo y el aceite hasta reducir a puré, y condimente con orégano, sal y pimienta. Sirva los ñoquis con la salsa."
    ],
    "etiquetas": [
      "batata",
      "pasta",
      "tomate",
      "vegetariana",
      "almuerzo",
      "guayana"
    ]
  },
  {
    "id": "fresco_auyama",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Fresco de auyama",
    "descripcion": "Refrescante y cremosa bebida tradicional preparada con auyama cocida, leche fría, azúcar y un toque perfumado de canela.",
    "imagen": "grupo_guayana/img/fresco_auyama.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/fresco_auyama_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/fresco_auyama_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/fresco_auyama_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/fresco_auyama_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas (240 g) de auyama en trozos",
      "4 tazas de agua",
      "4 tazas (960 ml) de leche líquida",
      "1 cdta. de canela molida",
      "6 cdas. de azúcar"
    ],
    "preparacion": [
      "Cocine la auyama en las 4 tazas de agua hasta que ablande por completo.",
      "Deje enfriar, retire la concha y licúe la pulpa con la leche, el azúcar y la canela hasta lograr una bebida suave y cremosa. Sirva bien fría con hielo."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "bebida",
      "auyama",
      "leche",
      "canela",
      "vegetariana",
      "guayana"
    ]
  },
  {
    "id": "yucuta_seje",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Yucuta de seje",
    "descripcion": "Bebida ancestral amazónica elaborada con el nutritivo zumo de semillas de palma de seje y mañoco de yuca.",
    "imagen": "grupo_guayana/img/yucuta_seje.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/yucuta_seje_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/yucuta_seje_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/yucuta_seje_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/yucuta_seje_instrucciones.mp3"
    },
    "ingredientes": [
      "4 tazas de semillas de seje lavadas y cubiertas de agua",
      "4 tazas de agua adicional",
      "1 taza de mañoco"
    ],
    "preparacion": [
      "Cocine las semillas de seje a fuego medio por unos 10 minutos sin dejar hervir; tape y deje enfriar unos 30 minutos.",
      "Pílelas en una batea o pilón de madera para separar la concha de la pulpa y extraer el zumo. Pase a una olla, vierta las 4 tazas de agua, revuelva y cuele desechando los sólidos.",
      "Agregue el mañoco al zumo, mezcle bien y sirva al natural o refrigerada."
    ],
    "etiquetas": [
      "bebida",
      "yuca",
      "manoco",
      "seje",
      "vegetariana",
      "vegana",
      "guayana"
    ]
  },
  {
    "id": "sancocho_sapoara",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Sancocho de sapoara",
    "descripcion": "Icónico hervido de río de Ciudad Bolívar con sapoara fresca, verduras criollas, cambur verde, auyama, yerbabuena y cilantro.",
    "imagen": "grupo_guayana/img/sancocho_sapoara.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/sancocho_sapoara_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/sancocho_sapoara_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/sancocho_sapoara_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/sancocho_sapoara_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de sapoara limpia en trozos y jugo de 1 limón",
      "½ cebolla picada, 1 rama de cebollín picada y 4 dientes de ajo machacados",
      "4 ajíes dulces con semillas picados y 1 rama de apioespaña picada",
      "1 ramo de cilantro picado y 1 ramo de yerbabuena picado",
      "2 tomates maduros licuados o rallados",
      "1 taza de ocumo en cubos, 1 taza de ñame en cubos, 1 taza de cambures verdes en cubos y 1 taza de auyama con concha en cubos",
      "4 cdas. de aceite y sal al gusto"
    ],
    "preparacion": [
      "Hierva 3 litros de agua con 1 cda. de sal y cocine el ocumo, ñame y cambures verdes por 30 minutos. Rocíe la sapoara con limón y reserve.",
      "Aparte, sofría en aceite la cebolla, cebollín, ajos, ajíes y apioespaña; agregue los tomates, sal y cocine 20 minutos.",
      "Incorpore a la olla la auyama, la sapoara y el sofrito; cocine 20 minutos más, añada yerbabuena y cilantro, rectifique sal y sirva caliente."
    ],
    "etiquetas": [
      "pescado",
      "sapoara",
      "sopa",
      "sancocho",
      "platano",
      "cambur",
      "auyama",
      "almuerzo",
      "guayana"
    ]
  },
  {
    "id": "turron_merey",
    "categoriaSlug": "guayana",
    "categoriaNombre": "Región Guayana / Sur",
    "titulo": "Turrón de merey",
    "descripcion": "Crujiente golosina típica de Bolívar hecha con semillas tostadas de merey envueltas en caramelo aromático de papelón y clavo.",
    "imagen": "grupo_guayana/img/turron_merey.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_guayana_sur/turron_merey_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_guayana/audio/turron_merey_introduccion.mp3",
      "ingredientes": "grupo_guayana/audio/turron_merey_ingredientes.mp3",
      "preparacion": "grupo_guayana/audio/turron_merey_instrucciones.mp3"
    },
    "ingredientes": [
      "250 g de semillas de merey",
      "200 g de papelón en trozos",
      "4 clavos de olor",
      "Jugo de ½ limón",
      "1 taza de agua",
      "1 cda. de aceite o mantequilla para engrasar"
    ],
    "preparacion": [
      "Engrase una bandeja plana. Hierva el agua con el papelón, el jugo de limón y los clavos de olor a fuego medio hasta disolver; reduzca a fuego bajo removiendo hasta alcanzar punto de hilo.",
      "Retire los clavos, incorpore las semillas de merey cubriéndolas bien con el melado y extienda de inmediato en la bandeja a altura uniforme.",
      "Deje enfriar unas 2 horas hasta endurecer y corte en trozos."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "merey",
      "papelon",
      "merienda",
      "vegetariana",
      "guayana"
    ]
  },
  {
    "id": "pisca_andina",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Pisca andina",
    "descripcion": "El desayuno reconfortante de las montañas andinas: caldo aromático con papas, leche, huevos escalfados, cilantro y queso ahumado.",
    "imagen": "grupo_andes/img/pisca_andina.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_los_andes/pizca_andina_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_andes/audio/pisca_andina_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/pisca_andina_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/pisca_andina_instrucciones.mp3"
    },
    "ingredientes": [
      "1 litro de agua y ½ litro de leche",
      "4 papas medianas en cubos (2 × 2 cm)",
      "4 huevos",
      "1 diente de ajo machacado y 1 rama de cebollín picada",
      "2 ajíes dulces picados y 1 ramo de cilantro picado",
      "½ taza de queso ahumado andino o blanco duro rallado (opcional)",
      "½ cdta. de comino molido y sal al gusto"
    ],
    "preparacion": [
      "Hierva el agua y cocine las papas con sal a fuego medio por 15 minutos. Sazone con comino, ajo, cebollín y ají dulce.",
      "Agregue los huevos uno por uno sin que se unan, baje el fuego al mínimo y vierta la leche.",
      "Cocine unos 5 minutos hasta cuajar los huevos, incorpore el cilantro, rectifique sal y sirva con queso rallado por encima."
    ],
    "etiquetas": [
      "sopa",
      "papa",
      "huevo",
      "leche",
      "queso",
      "desayuno",
      "vegetariana",
      "andes"
    ]
  },
  {
    "id": "berenjenas_rellenas",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Berenjenas rellenas",
    "descripcion": "Mitades de berenjena asada rellenas de guiso jugoso de carne molida, tomate y pimiento verde, terminadas al horno con queso gratinado.",
    "imagen": "grupo_andes/img/berenjenas_rellenas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_los_andes/berenjenas_rellenas_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_andes/audio/berenjenas_rellenas_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/berenjenas_rellenas_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/berenjenas_rellenas_instrucciones.mp3"
    },
    "ingredientes": [
      "2 berenjenas grandes",
      "¼ kg (250 g) de carne molida",
      "2 pimientos verdes y 1 cebolla picados",
      "3 tomates rallados",
      "120 g de queso rallado",
      "2 cdtas. de azúcar, sal y aceite de oliva al gusto"
    ],
    "preparacion": [
      "Parta las berenjenas a lo largo, haga cortes en la pulpa y hornéelas media hora a fuego medio en una fuente aceitada. Retire la pulpa con cuidado y reserve.",
      "Sofría la cebolla picada en aceite hasta transparentar, añada el pimiento picado y la carne molida. Al cocinarse, agregue el tomate rallado, sal, azúcar y la pulpa desmigada; saltee a fuego lento.",
      "Rellene las pieles de berenjena, espolvoree queso rallado y gratine al horno hasta dorar."
    ],
    "etiquetas": [
      "carne",
      "res",
      "carne molida",
      "berenjena",
      "queso",
      "horno",
      "almuerzo",
      "andes"
    ]
  },
  {
    "id": "albondigas_lentejas",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Albóndigas de lentejas",
    "descripcion": "Alternativa casera y nutritiva de albóndigas vegetales de lentejas y arroz doradas y cocidas en salsa fresca de tomate y verduras.",
    "imagen": "grupo_andes/img/albondigas_lentejas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_los_andes/albondigas_lentejas_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_andes/audio/albondigas_lentejas_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/albondigas_lentejas_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/albondigas_lentejas_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Albóndigas",
        "items": [
          "300 g de lentejas y 100 g de arroz",
          "80 g de harina",
          "1 cebolla mediana y 2 dientes de ajo",
          "2 hojas de laurel y 1 cdta. de orégano",
          "Perejil o cilantro fresco, sal, pimienta y aceite de oliva"
        ]
      },
      {
        "subtitulo": "Salsa",
        "items": [
          "1 zanahoria, 1 ajoporro y 1 pimiento rojo",
          "3 tomates rallados",
          "500 ml de caldo de verduras"
        ]
      }
    ],
    "preparacion": [
      "Remoje las lentejas 8 horas y cocínelas con el laurel; aparte cocine el arroz. Sofría la cebolla en juliana y los ajos laminados con orégano y perejil o cilantro.",
      "Escurra y aplaste las lentejas, mezcle con el arroz escurrido, la harina, el sofrito, sal y pimienta. Forme bolitas y dórelas en una sartén con aceite.",
      "Para la salsa, sofría el ajoporro, zanahoria y pimiento finamente picados por 5 minutos; agregue los tomates rallados y 5 minutos después el caldo. Reduzca 3 minutos destapado, añada las albóndigas y cocine 10 minutos más antes de servir."
    ],
    "etiquetas": [
      "lentejas",
      "arroz",
      "guiso",
      "vegetariana",
      "vegana",
      "almuerzo",
      "andes"
    ]
  },
  {
    "id": "chungute",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Chungute o Cuchute",
    "descripcion": "Sopa espesa de montaña preparada con codillos de cochino ahumados, arvejas verdes tostadas y una gran variedad de verduras andinas.",
    "imagen": "grupo_andes/img/chungute.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_andes/chungute_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_andes/audio/chungute_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/chungute_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/chungute_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de codillos de cochino ahumados y 5 litros de agua",
      "½ kg de arvejas verdes",
      "2 papas, 1 zanahoria, 2 apios pequeños y 1 chayota en cubos",
      "¼ kg de auyama con concha en trozos",
      "½ cebolla picada, 4 dientes de ajo machacados y ½ pimentón picado",
      "4 ajíes dulces picados, 1 rama de apioespaña picada y 1 ramo de cilantro picado",
      "4 hojas de laurel, 1 cdta. de comino, 1 cdta. de orégano y sal al gusto"
    ],
    "preparacion": [
      "Remoje las arvejas limpias en 1 litro de agua al menos 2 horas. Cocine los codillos en 3 litros de agua con sal, espume al hervir y agregue laurel y orégano; cocine 2 horas a fuego medio.",
      "Aparte, tueste ligeramente las arvejas escurridas en un caldero sin quemarlas. Retire los codillos del caldo, deje enfriar y descarne desechando los huesos.",
      "En el mismo caldo cocine las arvejas doradas junto con las verduras, aliños, comino y sal por 1 hora hasta ablandar. Devuelva la carne a la olla, agregue cilantro y sirva espeso."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "sopa",
      "arvejas",
      "auyama",
      "papa",
      "almuerzo",
      "andes"
    ]
  },
  {
    "id": "polenta_criolla",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Polenta criolla",
    "descripcion": "Pastel horneado de masa suave de maíz amarillo, leche, mantequilla y huevo, relleno de un sabroso guiso criollo.",
    "imagen": "grupo_andes/img/polenta_criolla.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_andes/polenta_criolla_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_andes/audio/polenta_criolla_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/polenta_criolla_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/polenta_criolla_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de harina de maíz amarillo",
      "4 tazas de leche",
      "6 cdas. de mantequilla o margarina derretida",
      "4 huevos a medio batir",
      "2 cdas. de azúcar y sal al gusto",
      "3 tazas de guiso de carne (res, pollo, cochino o pescado) no muy húmedo"
    ],
    "preparacion": [
      "Bata la leche, la sal y la harina de maíz amarillo hasta integrar; añada el azúcar, la mantequilla derretida y los huevos hasta obtener una mezcla suave.",
      "En un molde engrasado vierta una capa de masa, coloque el guiso encima y cubra con el resto de la masa.",
      "Hornee a 180 °C por 1 hora hasta que un cuchillo salga limpio. Repose 15 minutos antes de cortar."
    ],
    "etiquetas": [
      "carne",
      "maiz",
      "guiso",
      "horno",
      "almuerzo",
      "cena",
      "andes"
    ]
  },
  {
    "id": "currunchete_citrico",
    "categoriaSlug": "andes",
    "categoriaNombre": "Región Los Andes",
    "titulo": "Currunchete cítrico",
    "descripcion": "Postre andino tibio y reconfortante que combina cubos de queso blanco fresco con un melado espeso de papelón, jugo de naranja y clavos.",
    "imagen": "grupo_andes/img/currunchete_citrico.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_andes/currunchete_citrico_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_andes/audio/currunchete_citrico_introduccion.mp3",
      "ingredientes": "grupo_andes/audio/currunchete_citrico_ingredientes.mp3",
      "preparacion": "grupo_andes/audio/currunchete_citrico_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de papelón rallado",
      "1 taza de jugo de naranja recién exprimido",
      "1 taza de queso blanco fresco duro en cubos (1 a 2 cm)",
      "1 cdta. de esencia de vainilla",
      "6 clavos de olor"
    ],
    "preparacion": [
      "Derrita el papelón en el jugo de naranja a fuego medio removiendo constantemente.",
      "Incorpore los clavos de olor y la vainilla y deje espesar a punto de jarabe espeso.",
      "Retire del fuego, mezcle los cubos de queso blanco uniformemente y sirva caliente."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "queso",
      "papelon",
      "naranja",
      "vegetariana",
      "andes"
    ]
  },
  {
    "id": "palo_a_pique",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Palo a pique",
    "descripcion": "Plato típico llanero abundante y aromático que reúne frijoles, arroz, cochino adobado, auyama y cambures verdes en aceite onotado.",
    "imagen": "grupo_llanos/img/palo_a_pique.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/palo_a_pique_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/palo_a_pique_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/palo_a_pique_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/palo_a_pique_instrucciones.mp3"
    },
    "ingredientes": [
      "1 taza de arroz blanco cocido",
      "250 g de frijoles o caraotas cocidas con algo de caldo",
      "½ kg de pulpa de cochino en cubos",
      "150 g de auyama cocida con concha en cubos y 2 cambures verdes cocidos en cubos",
      "1 cebolla pequeña picada, 2 dientes de ajo machacados y 1 rama de cebollín picada",
      "½ pimentón pintón picado, 2 ajíes dulces con semillas picados y 1 ramo de cilantro picado",
      "Jugo de 1 limón, 2 cdtas. de salsa inglesa y 2 cdtas. de mostaza",
      "3 cdas. de aceite onotado, comino, orégano y sal al gusto"
    ],
    "preparacion": [
      "Adobe el cochino con limón, salsa inglesa, mostaza, orégano y sal por al menos media hora.",
      "Sofría en aceite onotado la cebolla, ajo, cebollín, pimentón y ají dulce; agregue el cochino y sofría hasta dorar.",
      "Incorpore los cambures, la auyama, el arroz y los granos; mezcle bien, sazone con comino y sal, y cocine tapado a fuego mínimo por 5 minutos cuidando que mantenga algo de líquido. Añada cilantro y sirva caliente."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "arroz",
      "frijoles",
      "caraotas",
      "auyama",
      "platano",
      "cambur",
      "guiso",
      "onoto",
      "llanos"
    ]
  },
  {
    "id": "sopa_auyama_zanahoria",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Sopa de auyama con zanahoria",
    "descripcion": "Crema suave y ligeramente dulce de auyama y zanahorias horneadas, perfumada con canela, salvia y nuez moscada.",
    "imagen": "grupo_llanos/img/sopa_auyama_zanahoria.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/sopa_auyama_zanahoria_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/sopa_auyama_zanahoria_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/sopa_auyama_zanahoria_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/sopa_auyama_zanahoria_instrucciones.mp3"
    },
    "ingredientes": [
      "1 auyama grande pelada en cubitos",
      "3 zanahorias en cubitos y ½ cebolla mediana picada",
      "2 a 3 tazas de caldo de pollo",
      "1 cda. de aceite",
      "¼ cda. (¾ cdta.) de canela, ¼ cdta. de salvia y ¼ cdta. de nuez moscada",
      "Sal y pimienta al gusto"
    ],
    "preparacion": [
      "Precaliente el horno a 200 °C. Coloque la auyama, zanahorias y cebolla en una bandeja forrada, rocíe con aceite y sal, y ase de 30 a 45 minutos hasta ablandar.",
      "Deje enfriar ligeramente y licúe con el caldo, canela, salvia, nuez moscada y pimienta durante 3 a 4 minutos hasta lograr una consistencia suave.",
      "Sirva caliente con un toque extra de canela encima."
    ],
    "etiquetas": [
      "sopa",
      "crema",
      "auyama",
      "zanahoria",
      "horno",
      "llanos"
    ]
  },
  {
    "id": "natilla_abuela",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Natilla de la abuela",
    "descripcion": "Postre cremoso y casero de leche entera infusionada con cáscara de limón, yemas de huevo, fécula de maíz y canela en polvo.",
    "imagen": "grupo_llanos/img/natilla_abuela.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/natilla_abuela_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/natilla_abuela_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/natilla_abuela_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/natilla_abuela_instrucciones.mp3"
    },
    "ingredientes": [
      "1 litro de leche entera",
      "½ taza de azúcar",
      "3 yemas de huevo (60 g)",
      "4 cdas. de fécula de maíz",
      "Cáscara de 1 limón y canela en polvo para servir"
    ],
    "preparacion": [
      "Caliente la mayor parte de la leche con el azúcar y la cáscara de limón hasta romper el hervor.",
      "Aparte, mezcle el resto de la leche fría con la fécula de maíz y las yemas. Al hervir, incorpore esta mezcla sin dejar de revolver para evitar grumos y cocine hasta punto nape (que cubra el dorso de la cuchara sin correrse).",
      "Cuele, deje enfriar, refrigere y sirva espolvoreada con canela."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "leche",
      "huevo",
      "canela",
      "vegetariana",
      "llanos"
    ]
  },
  {
    "id": "sopa_picadillo",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Sopa de picadillo",
    "descripcion": "Tradicional hervido llanero de carne y pata de res cortada en trocitos con plátano verde, topochos, yuca y cilantro fresco.",
    "imagen": "grupo_llanos/img/sopa_picadillo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/sopa_picadillo_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/sopa_picadillo_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/sopa_picadillo_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/sopa_picadillo_instrucciones.mp3"
    },
    "ingredientes": [
      "½ kg de carne de res para guisar y 1 pata de res rebanada y lavada",
      "½ cebolla picada, 1 rama de cebollín picada y 5 dientes de ajo machacados",
      "1 pimentón pintón picado, 4 ajíes dulces con semillas picados y 1 rama de apioespaña picada",
      "1 ramo de cilantro picado",
      "1 plátano verde en cuadritos, 2 topochos verdes en cuadritos y 2 tazas de yuca en trozos",
      "2 hojas de laurel, 1 cda. de adobo completo y sal al gusto"
    ],
    "preparacion": [
      "Cocine la carne y la pata de res en 3 litros de agua con 1 cda. de sal; espume al hervir, agregue el laurel y cocine 1 hora y media a fuego medio hasta ablandar.",
      "Retire la carne, deje enfriar y píquela en trozos pequeños.",
      "En el caldo cocine los plátanos, topochos, yuca, aliños, adobo y la carne picada por unos 45 minutos hasta ablandar las verduras. Retire el laurel, rectifique sal, agregue cilantro y sirva caliente."
    ],
    "etiquetas": [
      "carne",
      "res",
      "sopa",
      "sancocho",
      "platano",
      "topocho",
      "yuca",
      "almuerzo",
      "llanos"
    ]
  },
  {
    "id": "pisillo_chiguire",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Pisillo de chigüire",
    "descripcion": "Clásico llanero de Semana Santa: carne de chigüire desalada, sancochada, finamente desmechada y tostada con sofrito onotado.",
    "imagen": "grupo_llanos/img/pisillo_chiguire.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/pisillo_chiguire_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/pisillo_chiguire_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/pisillo_chiguire_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/pisillo_chiguire_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de chigüire desalado en trozos y 3 litros de agua",
      "4 tomates maduros picados y 1 cebolla picada",
      "4 dientes de ajo machacados y 1 rama de cebollín picada",
      "½ pimentón verde picado y 4 ajíes dulces picados",
      "1 rama de apioespaña picada y 1 ramo de cilantro picado",
      "4 cdas. de aceite onotado y 4 hojas de laurel",
      "Comino, orégano y sal al gusto"
    ],
    "preparacion": [
      "Cocine el chigüire en el agua con laurel y un poco de sal destapado por al menos 1 hora y 30 minutos hasta ablandar; escurra, deje enfriar y desmeche finamente.",
      "Sofría en aceite onotado la cebolla, ajos, cebollín, pimentón, ajíes y apioespaña. Incorpore el chigüire por 5 minutos.",
      "Añada los tomates, cilantro, comino, orégano y sal. Cocine removiendo hasta obtener una consistencia seca y ligeramente tostada."
    ],
    "etiquetas": [
      "carne",
      "chiguire",
      "guiso",
      "onoto",
      "almuerzo",
      "llanos"
    ]
  },
  {
    "id": "dulce_topocho_queso",
    "categoriaSlug": "llanos",
    "categoriaNombre": "Región Los Llanos",
    "titulo": "Dulce de topocho con queso",
    "descripcion": "Rodajas de topocho maduro caramelizadas en melado especiado de papelón, coronadas con cubos frescos de queso de mano.",
    "imagen": "grupo_llanos/img/dulce_topocho_queso.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_llanos/dulce_topocho_queso_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_llanos/audio/dulce_topocho_queso_introduccion.mp3",
      "ingredientes": "grupo_llanos/audio/dulce_topocho_queso_ingredientes.mp3",
      "preparacion": "grupo_llanos/audio/dulce_topocho_queso_instrucciones.mp3"
    },
    "ingredientes": [
      "3 topochos maduros en rodajas de 3 cm",
      "½ kg de queso de mano en cubos",
      "1 ½ tazas de papelón rallado y 1 ½ tazas de agua",
      "1 raja de canela y 6 clavos de olor"
    ],
    "preparacion": [
      "Hierva el agua con el papelón, la canela y los clavos de olor a fuego medio.",
      "Al romper el hervor, agregue los topochos y cocine por 30 minutos hasta que el melado espese y los topochos queden bien caramelizados.",
      "Repose 10 minutos y sirva con los cubos de queso de mano encima."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "platano",
      "topocho",
      "queso",
      "papelon",
      "vegetariana",
      "llanos"
    ]
  },
  {
    "id": "arepitas_dulces",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Arepitas dulces",
    "descripcion": "Delgadas, doradas y abombadas arepitas fritas perfumadas con anís dulce, papelón y un toque de queso blanco rallado.",
    "imagen": "grupo_occidental/img/arepitas_dulces.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/arepitas_dulces_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/arepitas_dulces_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/arepitas_dulces_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/arepitas_dulces_instrucciones.mp3"
    },
    "ingredientes": [
      "240 g de harina de maíz",
      "50 g de queso blanco rallado",
      "5 g (1 cdta.) de anís dulce",
      "30 g (2 cdas.) de azúcar o papelón",
      "Agua tibia necesaria para amasar",
      "120 cc (½ taza) de aceite para freír"
    ],
    "preparacion": [
      "Prepare una masa suave con la harina de maíz y agua tibia; integre el anís dulce, el queso blanco rallado y el papelón o azúcar y amase nuevamente hasta homogeneizar.",
      "Forme arepitas lo más delgadas posible con las palmas.",
      "Fríalas en aceite bien caliente hasta dorar e inflarse por ambos lados y escúrralas sobre papel absorbente."
    ],
    "etiquetas": [
      "dulce",
      "arepa",
      "maiz",
      "papelon",
      "anis",
      "queso",
      "desayuno",
      "merienda",
      "vegetariana",
      "occidental"
    ]
  },
  {
    "id": "croquetas_auyama",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Croquetas de auyama",
    "descripcion": "Crujientes bolitas empanizadas con centro suave y cremoso de puré de auyama sofrita, queso rallado y nuez moscada.",
    "imagen": "grupo_occidental/img/croquetas_auyama.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/croquetas_auyama_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/croquetas_auyama_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/croquetas_auyama_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/croquetas_auyama_instrucciones.mp3"
    },
    "ingredientes": [
      "550 g de auyama troceada",
      "1 cebolla tierna (80 g) y 2 dientes de ajo",
      "150 g de queso rallado",
      "1 huevo y pan rallado para empanizar",
      "Pimienta negra, nuez moscada, sal y aceite para freír"
    ],
    "preparacion": [
      "Cocine la auyama hasta ablandar. Sofría la cebolla y el ajo finamente picados hasta dorar; añada la auyama cocida, sal, pimienta y nuez moscada, revolviendo hasta integrar.",
      "Agregue el queso rallado hasta formar una masa espesa. Extienda en una bandeja, cubra con papel film y deje enfriar por completo.",
      "Forme bolitas, páselas por huevo batido y pan rallado, fría en aceite caliente hasta dorar y escurra sobre papel absorbente."
    ],
    "etiquetas": [
      "auyama",
      "queso",
      "huevo",
      "vegetariana",
      "merienda",
      "cena",
      "occidental"
    ]
  },
  {
    "id": "sopa_garbanzos_espinacas",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Sopa con garbanzos y espinacas",
    "descripcion": "Sopa nutritiva y ligera a base de tomates y ajos dorados licuados, terminada con garbanzos tiernos y espinacas frescas.",
    "imagen": "grupo_occidental/img/sopa_garbanzos_espinacas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/sopa_garbanzos_espinacas_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/sopa_garbanzos_espinacas_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/sopa_garbanzos_espinacas_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/sopa_garbanzos_espinacas_instrucciones.mp3"
    },
    "ingredientes": [
      "2 cdas. de aceite y 4 a 6 dientes de ajo en trozos",
      "6 tomates grandes en trozos y ½ pimentón rojo asado (opcional)",
      "4 a 6 tazas de agua o caldo de verduras",
      "3 tazas de garbanzos cocidos",
      "4 puños de espinacas frescas",
      "1 cdta. de sal y pimienta al gusto"
    ],
    "preparacion": [
      "Dore los ajos y tomates en una olla con aceite. Agregue 4 tazas de agua, sal y el pimentón asado y cocine 15 minutos hasta hervir.",
      "Licúe todo muy bien, devuelva a la olla, agregue los garbanzos cocidos y las espinacas, ajuste el líquido si hace falta y sazone con sal y pimienta.",
      "Cocine 5 minutos más hasta que las espinacas estén tiernas y sirva caliente."
    ],
    "etiquetas": [
      "sopa",
      "garbanzos",
      "espinacas",
      "tomate",
      "vegetariana",
      "vegana",
      "almuerzo",
      "occidental"
    ]
  },
  {
    "id": "tungos",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Tungos",
    "descripcion": "Bollos aromáticos cocidos en hoja de plátano con masa de maíz blanco, suero de vaca o cabra, quesos, aceitunas y alcaparras.",
    "imagen": "grupo_occidental/img/tungos.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/tungos_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/tungos_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/tungos_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/tungos_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de harina de maíz blanco precocida",
      "1 ½ tazas de caldo de pollo o agua tibia y 1 ½ tazas de suero cremoso de vaca o cabra",
      "½ taza de queso de cabra duro rallado y ½ taza de queso amarillo rallado",
      "1 pimentón pintón en trozos y 4 ajíes dulces",
      "2 cdas. de aceitunas en rodajas y 1 cda. de alcaparras picadas",
      "4 cdas. de manteca de cochino o aceite onotado (mitad para masa, mitad para hojas)",
      "20 hojas de plátano, 20 tiras de pabilo y sal al gusto"
    ],
    "preparacion": [
      "Licúe el caldo tibio con el pimentón y los ajíes. Amase la harina con este licuado, el suero, los quesos, aceitunas, alcaparras, 2 cdas. de grasa onotada y sal hasta lograr una masa blanda. Forme 20 bolas.",
      "Unte cada hoja de plátano con grasa onotada, coloque una bola, doble en forma de bollo rectangular y amarre con pabilo.",
      "Cocine en 3 litros de agua hirviendo con 1 cda. de sal tapado por 45 minutos. Escurra y sirva calientes."
    ],
    "etiquetas": [
      "maiz",
      "queso",
      "onoto",
      "hoja de platano",
      "desayuno",
      "cena",
      "occidental"
    ]
  },
  {
    "id": "pira_verde",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Pira verde",
    "descripcion": "Tradicional guiso campesino de vegetales tiernos, vainitas, cambur verde, auyama, hojas criollas y flores de auyama espesado con masa de maíz.",
    "imagen": "grupo_occidental/img/pira_verde.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/pira_verde_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/pira_verde_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/pira_verde_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/pira_verde_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de vainitas picadas y 2 cambures verdes en rodajas",
      "1 chayota en trozos, 1 taza de auyama con concha en trozos y 1 taza de calabacín en trozos",
      "1 taza de masa de maíz pilado (o ½ taza de harina de maíz disuelta en ½ taza de agua con sal)",
      "1 manojo de cada cogollo u hojas tiernas: yuca, guaje, ocumo, apio y bledo",
      "4 flores de auyama troceadas y 6 hojas de culantro picado",
      "1 cebolla picada, 4 dientes de ajo machacados, 1 rama de cebollín picada y 1 pimentón pintón picado",
      "4 cdas. de aceite onotado, 1 cdta. de comino, 1 cdta. de orégano y sal al gusto"
    ],
    "preparacion": [
      "Cocine en 2 litros de agua con 1 cda. de sal las vainitas, cambures verdes, chayota y masa de maíz durante 10 minutos desde el hervor.",
      "Agregue la auyama, calabacín, todos los cogollos, flores de auyama y culantro, y cocine 20 minutos más.",
      "Aparte, sofría en aceite onotado el comino, cebolla, cebollín, ajos y pimentón; vierta en la olla, sazone con orégano, rectifique sal y retire al ablandar las verduras."
    ],
    "etiquetas": [
      "sopa",
      "guiso",
      "auyama",
      "platano",
      "cambur",
      "maiz",
      "vegetariana",
      "vegana",
      "onoto",
      "occidental"
    ]
  },
  {
    "id": "chivo_mechado",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Chivo mechado",
    "descripcion": "Especialidad falconiana y larense: carne tierna de chivo desmechada y guisada en salsa intensa de tomate, aceite onotado y orégano orejón.",
    "imagen": "grupo_occidental/img/chivo_mechado.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/chivo_mechado_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/chivo_mechado_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/chivo_mechado_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/chivo_mechado_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de pernil o paleta de chivo troceado y 1 limón",
      "1 cebolla picada y 1 rama de cebollín picada",
      "6 dientes de ajo machacados y 4 ajíes dulces con semillas picados",
      "2 tomates maduros licuados o rallados",
      "6 hojas de orégano orejón y 2 cdtas. de orégano común",
      "1 cdta. de comino, 4 cdas. de aceite onotado y sal al gusto"
    ],
    "preparacion": [
      "Frote el chivo con limón y cocínelo en 3 litros de agua con 1 cda. de sal a fuego alto; espume al hervir, agregue el orégano orejón y cocine destapado 1 hora hasta ablandar. Deje enfriar y desmeche eliminando huesos y grasa.",
      "Sofría en aceite onotado el comino, cebolla, cebollín, ajos y ajíes; agregue los tomates, la carne desmechada y el orégano común.",
      "Cocine tapado a fuego mínimo por 15 minutos, rectifique sal y sirva caliente."
    ],
    "etiquetas": [
      "carne",
      "chivo",
      "guiso",
      "onoto",
      "almuerzo",
      "occidental"
    ]
  },
  {
    "id": "pavitos",
    "categoriaSlug": "occidental",
    "categoriaNombre": "Región Occidental",
    "titulo": "Pavitos",
    "descripcion": "Deliciosos rollitos horneados de masa especiada de papelón rellenos con una mermelada casera de plátano maduro y canela.",
    "imagen": "grupo_occidental/img/pavitos.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_occidental/pavitos_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_occidental/audio/pavitos_introduccion.mp3",
      "ingredientes": "grupo_occidental/audio/pavitos_ingredientes.mp3",
      "preparacion": "grupo_occidental/audio/pavitos_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Masa",
        "items": [
          "2 tazas de papelón rallado y 1 taza de agua",
          "6 clavos de olor y 6 guayabitas",
          "2 tazas de harina de trigo cernida y 1 cdta. de bicarbonato de sodio",
          "2 cdas. de mantequilla o margarina derretida",
          "Grasa y harina para la bandeja"
        ]
      },
      {
        "subtitulo": "Relleno",
        "items": [
          "3 plátanos maduros triturados",
          "1 taza de azúcar y 1 taza de agua",
          "1 cdta. de canela"
        ]
      }
    ],
    "preparacion": [
      "Hierva el agua, papelón, clavos y guayabitas hasta derretir; cuele y refrigere al menos 2 horas. Mezcle este melado con la mantequilla, harina y bicarbonato; amase sobre mesa enharinada formando una bola y repose 1 hora tapada.",
      "Aparte, cocine los plátanos maduros con agua, azúcar y canela destapado por 30 minutos hasta obtener una mermelada espesa y deje enfriar.",
      "Extienda la masa en un cuadrado de ½ cm de espesor, unte la mermelada y enrolle como brazo gitano aplanado. Hornee sobre bandeja engrasada y enharinada a 180 °C (350 °F) por 25 minutos hasta dorar ligeramente. Deje enfriar y corte en trozos de 5 cm."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "merienda",
      "platano",
      "papelon",
      "horno",
      "vegetariana",
      "occidental"
    ]
  },
  {
    "id": "platanos_rellenos_carne",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Plátanos rellenos de carne molida",
    "descripcion": "Plátanos maduros horneados con mantequilla hasta caramelizar, rellenos con carne molida guisada en salsa de tomate y queso fundido.",
    "imagen": "grupo_zuliana/img/platanos_rellenos_carne.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/platanos_rellenos_carne_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/platanos_rellenos_carne_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/platanos_rellenos_carne_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/platanos_rellenos_carne_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Plátanos",
        "items": [
          "4 plátanos maduros",
          "2 cdas. de mantequilla derretida",
          "4 rebanadas de queso mozzarella (opcional) y cilantro fresco"
        ]
      },
      {
        "subtitulo": "Relleno",
        "items": [
          "½ kg de carne molida",
          "1 cda. de aceite de oliva",
          "½ taza de cebolla picada y 3 dientes de ajo picados",
          "1 cda. de comino molido y 1 cdta. de adobo",
          "1 taza de salsa de tomate y ¼ taza de caldo de carne",
          "Sal y pimienta al gusto"
        ]
      }
    ],
    "preparacion": [
      "Pele los plátanos maduros, úntelos con mantequilla derretida y hornéelos a 180 °C por 15 minutos; voltéelos y hornee 10 minutos más hasta que estén suaves y dorados.",
      "Aparte, sofría la cebolla y el ajo en aceite. Sazone la carne con comino, adobo, sal y pimienta; agréguela a la olla junto con el caldo y la salsa de tomate y cocine 20 minutos.",
      "Abra los plátanos a lo largo, rellene con la carne guisada, agregue queso mozzarella si desea para gratinar y decore con cilantro fresco."
    ],
    "etiquetas": [
      "carne",
      "res",
      "carne molida",
      "platano",
      "queso",
      "horno",
      "almuerzo",
      "zuliana"
    ]
  },
  {
    "id": "sopa_rabo",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Sopa de rabo",
    "descripcion": "Sustanciosa sopa zuliana de rabo de res dorado y cocido a fuego lento con tomate perita, papas, zanahorias, ocumo y apio.",
    "imagen": "grupo_zuliana/img/sopa_rabo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/sopa_rabo_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/sopa_rabo_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/sopa_rabo_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/sopa_rabo_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de rabo de res en pedazos y 3 litros de agua",
      "120 g de cebolla en rebanadas y 8 g de ajos machacados",
      "240 g de tomates perita rallados y 16 g de ajíes rojos o 1 pimentón",
      "400 g de papas en cubos y 300 g de zanahorias en rodajas",
      "200 g de ocumo (opcional)",
      "3 a 4 ramas de apio (celery) y 3 hojas de laurel",
      "4 cdtas. de aceite, sal y pimienta al gusto"
    ],
    "preparacion": [
      "Dore el rabo en 2 cdtas. de aceite dentro de la olla, agregue el agua y lleve a ebullición.",
      "Aparte, sofría en el resto del aceite la cebolla, ajíes y ajos; añada el tomate rallado hasta mermar un poco y vierta en la olla.",
      "Cocine hasta ablandar bien la carne, agregue las papas, zanahorias, ocumo, apio y laurel, y continúe cocinando hasta que las verduras estén blandas. Sazone con sal y pimienta."
    ],
    "etiquetas": [
      "carne",
      "res",
      "rabo",
      "sopa",
      "sancocho",
      "papa",
      "zanahoria",
      "almuerzo",
      "zuliana"
    ]
  },
  {
    "id": "ensalada_platano_verde",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Ensalada de plátano verde",
    "descripcion": "Fresca y original ensalada zuliana de plátano verde sancochado y rallado, mezclado con vegetales picados en vinagreta.",
    "imagen": "grupo_zuliana/img/ensalada_platano_verde.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/ensalada_platano_verde_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/ensalada_platano_verde_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/ensalada_platano_verde_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/ensalada_platano_verde_instrucciones.mp3"
    },
    "ingredientes": [
      "1 plátano verde (400 g)",
      "1 cebolla (60 g) y 1 pimentón (20 g)",
      "4 ajíes dulces (20 g) y 1 ramita de apioespaña (10 g)",
      "3 cdas. de aceite, 2 cdas. de vinagre y sal al gusto"
    ],
    "preparacion": [
      "Pele y sancoche el plátano verde en agua hasta ablandar; deje enfriar y rállelo por el lado grueso.",
      "Pique la cebolla, el pimentón, los ajíes dulces y el apioespaña en cuadros pequeños y mézclelos con el plátano rallado.",
      "Prepare una vinagreta con el aceite, el vinagre y la sal y viértala sobre la ensalada antes de servir."
    ],
    "etiquetas": [
      "platano",
      "platano verde",
      "ensalada",
      "vegetariana",
      "vegana",
      "zuliana"
    ]
  },
  {
    "id": "mandocas",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Mandocas",
    "descripcion": "Irresistibles rosquillas marabinas crujientes hechas con plátano maduro, harina de maíz, papelón, canela y queso blanco rallado.",
    "imagen": "grupo_zuliana/img/mandocas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/mandocas_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/mandocas_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/mandocas_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/mandocas_instrucciones.mp3"
    },
    "ingredientes": [
      "2 plátanos maduros pero firmes en trozos",
      "1 litro de agua (para cocinar los plátanos) y ½ taza de agua (para el papelón)",
      "1 taza de harina de maíz precocida",
      "150 g de papelón en trozos",
      "2 tazas de queso blanco duro rallado fino",
      "½ cdta. de canela molida",
      "1 taza de aceite vegetal para freír"
    ],
    "preparacion": [
      "Cocine los plátanos en 1 litro de agua hirviendo por 20 minutos hasta ablandar. Aparte, derrita el papelón en ½ taza de agua a fuego bajo.",
      "Triture los plátanos, mezcle con el papelón derretido, la canela y el queso rallado, e incorpore la harina de maíz poco a poco amasando hasta suavizar (agregue un poco de agua si hace falta).",
      "Repose 10 minutos, forme cilindros de 15 a 18 cm y una las puntas en forma de lágrima. Fría en aceite a fuego medio hasta dorar parejo y escurra."
    ],
    "etiquetas": [
      "dulce",
      "platano",
      "maiz",
      "papelon",
      "queso",
      "desayuno",
      "merienda",
      "vegetariana",
      "zuliana"
    ]
  },
  {
    "id": "macarronada",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Macarronada",
    "descripcion": "Famoso pastel horneado de pasta en capas con pollo en salsa de tomate natural, jamón, huevo duro, papas y queso de año gratinado.",
    "imagen": "grupo_zuliana/img/macarronada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/macarronada_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/macarronada_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/macarronada_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/macarronada_instrucciones.mp3"
    },
    "ingredientes": [
      "½ kg de pollo cocido sin piel y desmenuzado",
      "1 litro de salsa de tomate natural",
      "½ kg de macarrones cocidos",
      "200 g de queso blanco fresco rallado y 50 g de queso de año rallado",
      "2 cdas. de mantequilla derretida más 1 cda. para engrasar",
      "1 taza de leche con una pizca de sal y 2 huevos batidos",
      "2 huevos duros en rodajas, 2 papas medianas cocidas en rodajas y 150 g de jamón en cuadros"
    ],
    "preparacion": [
      "Mezcle la salsa de tomate con el pollo desmenuzado; aparte bata la leche con los huevos y mezcle los macarrones con la mantequilla derretida.",
      "En un molde engrasado alterne capas de macarrones, salsa con pollo, huevo duro, papa, jamón y queso blanco rallado.",
      "Vierta la mezcla de leche y huevos encima y espolvoree queso de año. Hornee tapado con aluminio a 180 °C por 25 minutos, destape y dore 5 minutos más. Repose 5 minutos antes de servir."
    ],
    "etiquetas": [
      "pollo",
      "pasta",
      "queso",
      "huevo",
      "papa",
      "horno",
      "almuerzo",
      "zuliana"
    ]
  },
  {
    "id": "mojito_pescado_coco",
    "categoriaSlug": "zuliana",
    "categoriaNombre": "Región Zuliana",
    "titulo": "Mojito de pescado en coco",
    "descripcion": "Tradicional guiso cremoso zuliano de pescado blanco desmenuzado en leche de coco, aceite onotado, ají dulce y cilantro.",
    "imagen": "grupo_zuliana/img/mojito_pescado_coco.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_zuliana/mojito_pescado_coco_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_zuliana/audio/mojito_pescado_coco_introduccion.mp3",
      "ingredientes": "grupo_zuliana/audio/mojito_pescado_coco_ingredientes.mp3",
      "preparacion": "grupo_zuliana/audio/mojito_pescado_coco_instrucciones.mp3"
    },
    "ingredientes": [
      "2 filetes de pescado blanco (250 g cada uno) en trozos",
      "1 cebolla picada, 2 dientes de ajo machacados y 3 ajíes dulces picados",
      "1 rama de cebollín picada y 2 cdas. de cilantro picado",
      "1 limón, 1 cda. rasa de mostaza y 1 cdta. de salsa de soya",
      "1 taza de leche de coco y 1 taza de caldo de pescado",
      "2 cdas. de aceite onotado, 1 cdta. de comino, ¼ cdta. de pimienta o adobo y sal al gusto"
    ],
    "preparacion": [
      "Sazone el pescado con limón, mostaza, soya, comino y sal. Sofría en aceite onotado la cebolla y el ajo; agregue cebollín y ajíes.",
      "Incorpore la leche de coco y el caldo de pescado y cocine 5 minutos.",
      "Añada el pescado, pimienta y sal, y cocine a fuego vivo de 5 a 10 minutos desmenuzando la carne con paleta de madera. Agregue cilantro fresco antes de servir."
    ],
    "etiquetas": [
      "pescado",
      "coco",
      "guiso",
      "onoto",
      "almuerzo",
      "zuliana"
    ]
  },
  {
    "id": "bola_platano_chicharron",
    "categoriaSlug": "afrovenezolana",
    "categoriaNombre": "Región Afrovenezolana",
    "titulo": "Bola de plátano con chicharrón",
    "descripcion": "Tradicional preparación de puré rústico de plátano verde pilado y mezclado a mano con chicharrón crujiente triturado.",
    "imagen": "grupo_afrovenezolana/img/bola_platano_chicharron.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_afrovenezolana/bola_platano_chicharron_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_afrovenezolana/audio/bola_platano_chicharron_introduccion.mp3",
      "ingredientes": "grupo_afrovenezolana/audio/bola_platano_chicharron_ingredientes.mp3",
      "preparacion": "grupo_afrovenezolana/audio/bola_platano_chicharron_instrucciones.mp3"
    },
    "ingredientes": [
      "2 plátanos verdes pelados en rodajas gruesas (conservados en agua con jugo de 1 limón)",
      "1 taza de chicharrón triturado o borona",
      "Sal al gusto"
    ],
    "preparacion": [
      "Cocine los plátanos en 2 litros de agua hirviendo con 1 cdta. de sal por 30 minutos hasta ablandar.",
      "Escurra bien y tritúrelos en un pilón o mortero hasta formar un puré uniforme.",
      "Mezcle a mano con el chicharrón, rectifique sal y forme bolas regulares. Caliente al vapor o al baño de María antes de servir."
    ],
    "etiquetas": [
      "platano",
      "platano verde",
      "carne",
      "cerdo",
      "cochino",
      "chicharron",
      "afrovenezolana"
    ]
  },
  {
    "id": "funche_fororo",
    "categoriaSlug": "afrovenezolana",
    "categoriaNombre": "Región Afrovenezolana",
    "titulo": "Funche de fororo",
    "descripcion": "Reconfortante polenta criolla de harina de maíz tostado (fororo) cocida con sofrito onotado y caldo, ideal con queso blanco y ajicero.",
    "imagen": "grupo_afrovenezolana/img/funche_fororo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_afrovenezolana/funche_fororo_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_afrovenezolana/audio/funche_fororo_introduccion.mp3",
      "ingredientes": "grupo_afrovenezolana/audio/funche_fororo_ingredientes.mp3",
      "preparacion": "grupo_afrovenezolana/audio/funche_fororo_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de fororo (harina de maíz tostado)",
      "4 tazas de caldo (res, pollo o verduras)",
      "½ cebolla picada, 1 rama de cebollín picada y 1 rama de apioespaña picada",
      "2 ajíes dulces con semillas picados",
      "4 cdas. de aceite onotado, 1 cda. de grasa para el molde y sal al gusto"
    ],
    "preparacion": [
      "Sofría en aceite onotado la cebolla, cebollín, ajíes y apioespaña. Agregue el fororo y mezcle bien.",
      "Vierta el caldo batiendo con batidor de alambre para evitar grumos y cocine a fuego mínimo removiendo hasta que al pasar la paleta se vea el fondo firme.",
      "Repose 10 minutos, vierta en un molde engrasado y deje cuajar 15 minutos antes de cortar. Sirva con mantequilla, queso blanco y ajicero."
    ],
    "etiquetas": [
      "maiz",
      "fororo",
      "onoto",
      "desayuno",
      "cena",
      "afrovenezolana"
    ]
  },
  {
    "id": "sacuso",
    "categoriaSlug": "afrovenezolana",
    "categoriaNombre": "Región Afrovenezolana",
    "titulo": "Sacuso",
    "descripcion": "Pescados de río sazonados y horneados lentamente dentro de hojas de plátano con vegetales en ruedas, culantro y grasa onotada.",
    "imagen": "grupo_afrovenezolana/img/sacuso.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_afrovenezolana/sacuso_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_afrovenezolana/audio/sacuso_introduccion.mp3",
      "ingredientes": "grupo_afrovenezolana/audio/sacuso_ingredientes.mp3",
      "preparacion": "grupo_afrovenezolana/audio/sacuso_instrucciones.mp3"
    },
    "ingredientes": [
      "2 pescados de río limpios y «relajados» (con cortes diagonales cercanos)",
      "1 cebolla en rodajas y 4 dientes de ajo laminados",
      "1 pimentón en ruedas y 4 ajíes dulces con semillas en ruedas",
      "4 hojas de culantro o 1 ramo de cilantro picado y 1 limón",
      "4 cdas. de manteca de cochino o aceite onotado",
      "1 cdta. de comino, 1 cdta. de orégano y sal al gusto",
      "8 hojas de plátano grandes"
    ],
    "preparacion": [
      "Sazone los pescados por dentro y por fuera con limón, comino, orégano y sal.",
      "Sobre una hoja de plátano untada con grasa onotada haga una cama con mitad de los vegetales, coloque un pescado, cubra con vegetales y grasa, y envuelva asegurándolo con otra hoja. Repita con el otro pescado.",
      "Hornee a 180 °C (350 °F) por 30 minutos sobre la rejilla superior (con una bandeja con agua debajo) y sirva caliente."
    ],
    "etiquetas": [
      "pescado",
      "horno",
      "onoto",
      "hoja de platano",
      "almuerzo",
      "afrovenezolana"
    ]
  },
  {
    "id": "mojo_semilla_auyama",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Mojo de semilla de auyama",
    "descripcion": "Condimento artesanal tostado y pulverizado a base de semillas de auyama y orégano, ideal para dar sabor a sopas, arroces y ensaladas.",
    "imagen": "grupo_complementarias/img/mojo_semilla_auyama.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/mojo_semilla_auyama_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/mojo_semilla_auyama_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/mojo_semilla_auyama_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/mojo_semilla_auyama_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de semillas de auyama lavadas y secas",
      "1 cdta. de orégano en hojas triturado",
      "Sal al gusto"
    ],
    "preparacion": [
      "Tueste las semillas de auyama lentamente en una sartén a fuego mínimo removiendo sin dejar quemar.",
      "Deje enfriar, pulverice en una licuadora seca, cierna por un colador fino y mezcle con el orégano y la sal. Guarde en un frasco de vidrio seco."
    ],
    "etiquetas": [
      "auyama",
      "salsa",
      "condimento",
      "vegetariana",
      "vegana",
      "complementaria"
    ]
  },
  {
    "id": "salsa_tomate_natural",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Salsa de tomate natural",
    "descripcion": "Salsa base casera de tomates perita maduros, cebolla, ajo, laurel, albahaca y orégano cocida lentamente hasta espesar.",
    "imagen": "grupo_complementarias/img/salsa_tomate_natural.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/salsa_tomate_natural_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/salsa_tomate_natural_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/salsa_tomate_natural_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/salsa_tomate_natural_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de tomates perita maduros picados",
      "1 cebolla grande picada y 1 cabeza de ajos machacados",
      "4 hojas de laurel",
      "1 manojo de albahaca fresca picada (o ½ cda. seca)",
      "1 cda. de orégano entero",
      "6 cdas. de aceite vegetal y sal al gusto"
    ],
    "preparacion": [
      "Sofría la cebolla y el ajo en aceite vegetal hasta dorar ligeramente.",
      "Agregue los tomates aplastándolos con un pisapuré y sazone con laurel, albahaca, orégano y sal.",
      "Al hervir, tape, baje el fuego al mínimo y cocine 1 hora hasta espesar."
    ],
    "etiquetas": [
      "salsa",
      "tomate",
      "base",
      "vegetariana",
      "vegana",
      "complementaria"
    ]
  },
  {
    "id": "consome_patas_pollo",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Consomé de patas de pollo",
    "descripcion": "Caldo nutritivo y reconfortante lleno de colágeno natural, cocido lentamente con patas de pollo, aliños criollos y cilantro fresco.",
    "imagen": "grupo_complementarias/img/consome_patas_pollo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/consome_patas_pollo_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/consome_patas_pollo_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/consome_patas_pollo_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/consome_patas_pollo_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de patas de pollo limpias sin uñas y 1 limón",
      "1 cebolla grande picada, 1 rama de cebollín picada y 1 cabeza de ajos machacados",
      "4 ajíes dulces picados, 1 rama de apioespaña picada y ½ rama de ajoporro picada",
      "1 ramo de cilantro picado",
      "4 hojas de laurel, 1 cdta. de comino, 1 cdta. de semillas de cilantro machacadas y sal al gusto"
    ],
    "preparacion": [
      "Frote las patas de pollo con limón y marine durante 10 minutos.",
      "Cocínelas en 3 litros de agua hirviendo con 1 cda. de sal, espume y agregue todos los aliños y especias excepto el cilantro.",
      "Cocine destapado a fuego medio por 1 hora. Rectifique sal, agregue cilantro fresco y sirva bien caliente."
    ],
    "etiquetas": [
      "pollo",
      "sopa",
      "consome",
      "caldo",
      "complementaria"
    ]
  },
  {
    "id": "mojito_proteina_soya",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Mojito de proteína de soya",
    "descripcion": "Guiso económico, sabroso y 100 % vegetal de soya texturizada hidratada en sofrito criollo de tomate, onoto y ajíes dulces.",
    "imagen": "grupo_complementarias/img/mojito_proteina_soya.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/mojito_proteina_soya_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/mojito_proteina_soya_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/mojito_proteina_soya_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/mojito_proteina_soya_instrucciones.mp3"
    },
    "ingredientes": [
      "1 taza de proteína de soya texturizada (remojada 15 min. en 1 taza de agua)",
      "1 cebolla pequeña picada, 1 rama de cebollín picada y 4 dientes de ajo machacados",
      "½ pimentón verde picado y 2 ajíes dulces picados",
      "2 tomates maduros picados y 1 ramo de cilantro o perejil picado",
      "4 cdas. de aceite onotado, 1 cdta. de comino, 1 cdta. de orégano y sal al gusto"
    ],
    "preparacion": [
      "Escurra y pique finamente la soya hidratada.",
      "Sofría en aceite onotado la cebolla, cebollín, ajos, pimentón y ajíes. Agregue la soya, luego los tomates, comino, orégano y sal.",
      "Cocine destapado a fuego mínimo por 20 minutos hasta formar una salsa ligera, añada cilantro o perejil y sirva caliente."
    ],
    "etiquetas": [
      "guiso",
      "soya",
      "tomate",
      "onoto",
      "vegetariana",
      "vegana",
      "complementaria"
    ]
  },
  {
    "id": "asadura_pollo",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Asadura de higadillos y corazones de pollo",
    "descripcion": "Guiso criollo aromático de higadillos y corazones de pollo marinados en limón y salteados en salsa de tomate, soya y mostaza.",
    "imagen": "grupo_complementarias/img/asadura_pollo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/asadura_pollo_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/asadura_pollo_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/asadura_pollo_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/asadura_pollo_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de higadillos y corazones de pollo limpios (corazones cortados a lo largo)",
      "Jugo de 1 limón",
      "1 cebolla picada, 1 rama de cebollín picada y 4 dientes de ajo machacados",
      "4 ajíes dulces picados y 1 rama de apioespaña picada",
      "1 tomate grande rallado o licuado y 1 ramo de cilantro picado",
      "1 cdta. de mostaza, 1 cdta. de salsa de soya, 4 cdas. de aceite onotado, 1 cdta. de comino y sal al gusto"
    ],
    "preparacion": [
      "Marine los higadillos y corazones con el jugo de limón en la nevera.",
      "Sofría en aceite onotado la cebolla, cebollín, ajos, ajíes y apioespaña. Agregue las vísceras con su limón, incorpore el tomate, soya, mostaza, comino y sal.",
      "Cocine 20 minutos removiendo ocasionalmente, agregue cilantro y sirva caliente."
    ],
    "etiquetas": [
      "pollo",
      "guiso",
      "onoto",
      "almuerzo",
      "complementaria"
    ],
    "nota": "También puede licuarse una vez cocida para disfrutarla fría como paté casero."
  },
  {
    "id": "chicha_pasta",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Chicha de pasta",
    "descripcion": "Bebida dulce, espesa y helada muy popular en Venezuela, hecha con pasta cocida licuada con leche, azúcar, clavos y canela.",
    "imagen": "grupo_complementarias/img/chicha_pasta.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/chicha_pasta_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/chicha_pasta_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/chicha_pasta_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/chicha_pasta_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de pasta cocida y escurrida",
      "½ litro de agua",
      "½ litro de leche (o agua)",
      "4 cdas. de azúcar",
      "4 clavos de olor",
      "½ cdta. de canela molida"
    ],
    "preparacion": [
      "Licúe todos los ingredientes juntos (en dos tandas si es necesario) hasta obtener una bebida completamente uniforme y cremosa.",
      "Cuele si lo prefiere, sirva con abundante hielo o refrigere una hora antes de consumir."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "bebida",
      "chicha",
      "pasta",
      "leche",
      "canela",
      "merienda",
      "vegetariana",
      "complementaria"
    ]
  },
  {
    "id": "ajicero",
    "categoriaSlug": "complementarias",
    "categoriaNombre": "Recetas Complementarias",
    "titulo": "Ajicero",
    "descripcion": "Clásico picante criollo venezolano en conserva de aceite onotado, ajíes chireles, ajíes dulces, vinagre y hierbas frescas.",
    "imagen": "grupo_complementarias/img/ajicero.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_complementarias/ajicero_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_complementarias/audio/ajicero_introduccion.mp3",
      "ingredientes": "grupo_complementarias/audio/ajicero_ingredientes.mp3",
      "preparacion": "grupo_complementarias/audio/ajicero_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas del agua de cocción de pasta",
      "½ cebolla picada, 1 rama de cebollín picada y 2 dientes de ajo machacados",
      "6 ajíes dulces con semillas picados y 12 ajíes chireles con semillas picados",
      "1 rama de apioespaña picada y 1 ramo de perejil picado",
      "1 cda. de vinagre blanco y 3 tazas de aceite onotado",
      "½ cdta. de orégano, 1 pizca de comino y sal al gusto"
    ],
    "preparacion": [
      "Sofría en aceite onotado la cebolla, cebollín, ajos, ajíes dulces y chireles, apioespaña y perejil sin dejar que se marchiten en exceso.",
      "Sazone con orégano y comino, vierta el agua de cocción de pasta y el vinagre blanco y cocine 15 minutos.",
      "Sale al gusto, deje enfriar a temperatura ambiente, envase en frasco limpio y refrigere."
    ],
    "etiquetas": [
      "salsa",
      "picante",
      "aji",
      "onoto",
      "vegetariana",
      "vegana",
      "complementaria"
    ]
  },
  {
    "id": "masa_base_arepa",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Masa base de arepa",
    "descripcion": "La receta esencial de toda cocina venezolana: arepas doradas por fuera, suaves por dentro y listas para cualquier relleno tradicional.",
    "imagen": "grupo_arepas/img/masa_base_arepa.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/masa_base_arepa_preparacion.mp4?v=3",
    "audios": {
      "introduccion": "grupo_arepas/audio/masa_base_arepa_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/masa_base_arepa_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/masa_base_arepa_instrucciones.mp3"
    },
    "ingredientes": [
      "2 tazas de harina de maíz precocida (blanca o amarilla)",
      "2 ½ tazas de agua tibia",
      "1 cdta. de sal"
    ],
    "preparacion": [
      "Coloque el agua tibia y la sal en un bol; agregue la harina poco a poco en forma de lluvia mientras mezcla con los dedos para evitar grumos. Deje reposar 3 minutos y amase suavemente hasta obtener una masa lisa, húmeda y manejable que no se agriete en los bordes.",
      "Divida en 6 a 8 porciones, forme bolas y aplánelas con las palmas dando forma redonda de unos 1,5 cm de grosor. Cocine en un budare o plancha caliente ligeramente engrasada durante 5 minutos por cada lado hasta formar costra.",
      "Puede terminarlas al horno a 180 °C por 10 a 15 minutos hasta que suenen huecas al golpearlas, o freírlas en aceite caliente si desea arepas fritas. Ábralas por un borde aún calientes, retire un poco de masa interna si prefiere, unte mantequilla y rellene."
    ],
    "etiquetas": [
      "arepa",
      "maiz",
      "harina de maiz",
      "desayuno",
      "cena",
      "vegetariana",
      "sin gluten",
      "base"
    ]
  },
  {
    "id": "arepa_reina_pepiada",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Reina Pepiada",
    "descripcion": "Una de las arepas más célebres de Venezuela: relleno cremoso de pechuga de pollo desmechada con aguacate maduro, mayonesa, cilantro y un toque de limón.",
    "imagen": "grupo_arepas/img/arepa_reina_pepiada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_reina_pepiada_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_reina_pepiada_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_reina_pepiada_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_reina_pepiada_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes (ver Masa base de arepa)",
      "2 tazas de pechuga de pollo sancochada y desmechada",
      "1 aguacate maduro triturado",
      "3 cdas. de mayonesa",
      "¼ taza de cebolla finamente picada",
      "Cilantro fresco picado",
      "Jugo de ½ limón",
      "Sal y pimienta al gusto"
    ],
    "preparacion": [
      "En un bol mezcle el pollo sancochado y desmechado con el aguacate maduro triturado, la mayonesa, la cebolla finamente picada, el cilantro fresco y el jugo de ½ limón.",
      "Sazone con sal y pimienta al gusto e integre todo suavemente hasta formar una ensalada cremosa y uniforme.",
      "Abra las arepas calientes, unte un toque de mantequilla si desea y rellene generosamente con la mezcla de Reina Pepiada."
    ],
    "etiquetas": [
      "arepa",
      "pollo",
      "aguacate",
      "mayonesa",
      "cilantro",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_pelua",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Pelúa",
    "descripcion": "Combinación irresistible de abundante carne mechada guisada bien caliente coronada con queso amarillo rallado fino.",
    "imagen": "grupo_arepas/img/arepa_pelua.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_pelua_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_pelua_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_pelua_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_pelua_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Abundante carne mechada guisada (como la del pabellón criollo)",
      "Queso amarillo rallado fino al gusto"
    ],
    "preparacion": [
      "Caliente muy bien la carne mechada guisada para que esté jugosa y humeante.",
      "Abra la arepa caliente, rellénela con abundante carne mechada y corone de inmediato con queso amarillo rallado fino para que se funda con el calor."
    ],
    "etiquetas": [
      "arepa",
      "carne",
      "res",
      "carne mechada",
      "queso",
      "queso amarillo",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_catira",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Catira",
    "descripcion": "Clásico relleno criollo de pollo desmechado guisado con sofrito venezolano y una generosa porción de queso amarillo rallado.",
    "imagen": "grupo_arepas/img/arepa_catira.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_catira_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_catira_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_catira_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_catira_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Pollo sancochado y desmechado",
      "Cebolla, ajo, ají dulce, pimentón y tomate para el sofrito",
      "Aceite, sal y pimienta al gusto",
      "Abundante queso amarillo rallado"
    ],
    "preparacion": [
      "Prepare un sofrito en aceite con cebolla, ajo, ají dulce, pimentón y tomate picados hasta ablandar y perfumar.",
      "Incorpore el pollo desmechado, sazone con sal y pimienta y guise unos minutos hasta que quede jugoso.",
      "Rellene las arepas calientes con el pollo guisado y corone con abundante queso amarillo rallado."
    ],
    "etiquetas": [
      "arepa",
      "pollo",
      "queso",
      "queso amarillo",
      "guiso",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_domino",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Dominó",
    "descripcion": "El clásico contraste blanco y negro de la mesa venezolana: caraotas negras espesas y queso blanco duro rallado en partes iguales.",
    "imagen": "grupo_arepas/img/arepa_domino.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_domino_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_domino_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_domino_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_domino_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Caraotas negras guisadas y espesas",
      "Queso blanco duro rallado en partes iguales"
    ],
    "preparacion": [
      "Caliente las caraotas negras asegurándose de que estén bien espesas para que mantengan firme la arepa.",
      "Abra las arepas calientes y rellénelas con caraotas negras y queso blanco duro rallado en partes iguales. Sirva de inmediato."
    ],
    "etiquetas": [
      "arepa",
      "caraotas",
      "queso",
      "queso blanco",
      "vegetariana",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_pabellon",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Pabellón",
    "descripcion": "Todo el sabor del plato nacional dentro de una arepa: carne mechada, caraotas negras, tajadas de plátano maduro frito y queso blanco duro rallado.",
    "imagen": "grupo_arepas/img/arepa_pabellon.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_pabellon_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_pabellon_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_pabellon_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_pabellon_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Carne mechada guisada",
      "Caraotas negras espesas",
      "Tajadas de plátano maduro frito",
      "Queso blanco duro rallado"
    ],
    "preparacion": [
      "Caliente la carne mechada, las caraotas negras espesas y tenga recién fritas las tajadas de plátano maduro.",
      "Abra la arepa caliente y combine en su interior la carne mechada, las caraotas negras, las tajadas de plátano y una buena porción de queso blanco duro rallado."
    ],
    "etiquetas": [
      "arepa",
      "carne",
      "res",
      "caraotas",
      "platano",
      "tajadas",
      "queso",
      "queso blanco",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_perico",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa de Perico",
    "descripcion": "El desayuno más hogareño de Venezuela: huevos revueltos suaves y jugosos con sofrito de cebolla, tomate y ají dulce.",
    "imagen": "grupo_arepas/img/arepa_perico.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_perico_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_perico_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_perico_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_perico_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "½ cebolla picada en cuadritos",
      "2 ajíes dulces picados en cuadritos",
      "2 tomates maduros picados en cuadritos",
      "4 huevos ligeramente batidos",
      "Aceite o mantequilla, sal y pimienta al gusto"
    ],
    "preparacion": [
      "Sofría en aceite o mantequilla la cebolla, los ajíes dulces y los tomates picados en cuadritos hasta que ablanden.",
      "Agregue los 4 huevos ligeramente batidos con sal y pimienta, y revuelva a fuego medio hasta que cuajen suaves y jugosos.",
      "Rellene las arepas calientes de inmediato y sirva."
    ],
    "etiquetas": [
      "arepa",
      "huevo",
      "huevos",
      "tomate",
      "vegetariana",
      "desayuno",
      "cena",
      "rapida"
    ]
  },
  {
    "id": "arepa_sifrina",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Sifrina",
    "descripcion": "La famosa mezcla cremosa de Reina Pepiada coronada con una capa generosa de queso amarillo rallado.",
    "imagen": "grupo_arepas/img/arepa_sifrina.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_sifrina_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_sifrina_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_sifrina_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_sifrina_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Mezcla de Reina Pepiada (pollo desmechado, aguacate, mayonesa, cebolla, cilantro y limón)",
      "Abundante queso amarillo rallado"
    ],
    "preparacion": [
      "Abra las arepas calientes y rellénelas generosamente con la mezcla cremosa de Reina Pepiada.",
      "Agregue una capa abundante de queso amarillo rallado por encima y sirva de inmediato."
    ],
    "etiquetas": [
      "arepa",
      "pollo",
      "aguacate",
      "queso",
      "queso amarillo",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_llanera",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Llanera",
    "descripcion": "Sabores del llano en cada bocado: tiras de carne de res asada a la plancha, tomate fresco, aguacate y suave queso guayanés.",
    "imagen": "grupo_arepas/img/arepa_llanera.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_llanera_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_llanera_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_llanera_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_llanera_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Tiras finas de carne de res",
      "Sal y pimienta al gusto",
      "Rodajas de tomate fresco",
      "Tajadas de aguacate maduro",
      "Queso guayanés fresco"
    ],
    "preparacion": [
      "Sazone las tiras finas de carne de res con sal y pimienta y áselas en una plancha o parrilla bien caliente hasta dorar dejándolas jugosas.",
      "Rellene la arepa caliente con la carne recién asada, rodajas de tomate fresco, tajadas de aguacate y queso guayanés."
    ],
    "etiquetas": [
      "arepa",
      "carne",
      "res",
      "queso",
      "queso guayanes",
      "aguacate",
      "tomate",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_cazon",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa de Cazón Oriental",
    "descripcion": "Orgullo del oriente venezolano: cazón fresco desmechado y sofrito en aceite onotado con cebolla, cebollín, ajo y ají dulce.",
    "imagen": "grupo_arepas/img/arepa_cazon.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_cazon_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_cazon_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_cazon_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_cazon_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Cazón fresco",
      "Aceite onotado",
      "Cebolla, cebollín, ajo y ají dulce picados",
      "Sal y pimienta al gusto"
    ],
    "preparacion": [
      "Sancoche el cazón fresco en agua con sal, déjelo enfriar y desméchelo eliminando piel y cartílagos.",
      "Sofríalo en aceite onotado con cebolla, cebollín, ajo, ají dulce y un toque de sal y pimienta hasta obtener un guiso seco y aromático.",
      "Rellene las arepas calientes con el guiso de cazón y sirva enseguida."
    ],
    "etiquetas": [
      "arepa",
      "pescado",
      "cazon",
      "onoto",
      "guiso",
      "oriental",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "arepa_rumbera",
    "categoriaSlug": "arepas",
    "categoriaNombre": "Arepas Venezolanas",
    "titulo": "Arepa Rumbera",
    "descripcion": "Clásico festivo venezolano: jugoso pernil de cerdo horneado en tiras o trozos con abundante queso amarillo rallado.",
    "imagen": "grupo_arepas/img/arepa_rumbera.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_arepas/arepa_rumbera_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_arepas/audio/arepa_rumbera_introduccion.mp3",
      "ingredientes": "grupo_arepas/audio/arepa_rumbera_ingredientes.mp3",
      "preparacion": "grupo_arepas/audio/arepa_rumbera_instrucciones.mp3"
    },
    "ingredientes": [
      "Arepas recién hechas y calientes",
      "Pernil de cerdo horneado con un poco de su jugo",
      "Abundante queso amarillo rallado"
    ],
    "preparacion": [
      "Corte el pernil de cerdo horneado en tiras o trozos pequeños y caliéntelo con un poco de su propio jugo para mantenerlo bien jugoso.",
      "Sírvalo caliente dentro de la arepa y corone con abundante queso amarillo rallado."
    ],
    "etiquetas": [
      "arepa",
      "carne",
      "cerdo",
      "cochino",
      "pernil",
      "queso",
      "queso amarillo",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "pabellon_criollo",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Pabellón criollo",
    "descripcion": "El plato nacional por excelencia de Venezuela: carne mechada jugosa, caraotas negras aromáticas, arroz blanco suelto y tajadas dulces de plátano maduro.",
    "imagen": "grupo_emblematicos/img/pabellon_criollo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/pabellon_criollo_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/pabellon_criollo_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/pabellon_criollo_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/pabellon_criollo_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Carne mechada",
        "items": [
          "1 kg de falda de res",
          "1 cebolla grande picada",
          "1 pimentón rojo picado",
          "4 ajíes dulces picados",
          "4 dientes de ajo machacados",
          "2 tomates maduros rallados",
          "1 rama de cebollín picada",
          "3 cdas. de aceite onotado",
          "1 cdta. de comino",
          "1 cda. de salsa inglesa",
          "Sal y pimienta al gusto"
        ]
      },
      {
        "subtitulo": "Caraotas negras",
        "items": [
          "500 g de caraotas negras remojadas desde la noche anterior",
          "1 cebolla mediana picada",
          "4 ajíes dulces picados",
          "3 dientes de ajo machacados",
          "½ pimentón picado",
          "1 cdta. de comino",
          "2 cdas. de aceite",
          "1 cda. de papelón rallado o azúcar (opcional)",
          "Cilantro fresco y sal al gusto"
        ]
      },
      {
        "subtitulo": "Arroz blanco y tajadas",
        "items": [
          "2 tazas de arroz blanco y 4 tazas de agua",
          "2 cdas. de aceite, 1 diente de ajo machacado y sal al gusto",
          "2 plátanos maduros pelados y cortados en lonjas diagonales",
          "Aceite vegetal para freír"
        ]
      }
    ],
    "preparacion": [
      "Carne mechada: Cocine la falda en abundante agua con sal hasta que esté muy blanda (1 hora en olla de presión o 2 horas en olla tradicional). Deje enfriar y desmeche en hebras finas. En un caldero con aceite onotado sofría cebolla, cebollín, ajo, pimentón y ajíes; agregue el tomate, comino, salsa inglesa, sal, pimienta y la carne desmechada junto con ½ taza del caldo de cocción. Cocine a fuego bajo 15 minutos hasta que quede jugosa.",
      "Caraotas negras: Escurra las caraotas remojadas y cocínelas en agua fresca abundante hasta ablandar. Aparte, sofría en aceite la cebolla, ajo, pimentón y ajíes con comino; incorpore el sofrito a las caraotas, añada sal, papelón (si desea) y cilantro, y cocine a fuego bajo hasta que el caldo espese ligeramente.",
      "Arroz y tajadas: Sofría el ajo en aceite, agregue el arroz y el agua con sal; tape al secar y cocine a fuego mínimo 15 minutos. Fría las lonjas de plátano en aceite caliente hasta dorar por ambos lados y escurra. Sirva los cuatro componentes juntos en el plato."
    ],
    "etiquetas": [
      "carne",
      "res",
      "caraotas",
      "arroz",
      "platano",
      "tajadas",
      "onoto",
      "almuerzo",
      "tradicional",
      "emblematico"
    ],
    "nota": "Puede coronarse con un huevo frito encima para servir el clásico «pabellón a caballo»."
  },
  {
    "id": "hallacas_navidenas",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Hallacas navideñas",
    "descripcion": "El alma de la Navidad venezolana: masa suave de maíz teñida con onoto, rellena de un guiso festivo de tres carnes y adornos, envuelta en hojas de plátano.",
    "imagen": "grupo_emblematicos/img/hallacas_navidenas.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/hallacas_navidenas_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/hallacas_navidenas_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/hallacas_navidenas_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/hallacas_navidenas_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Guiso",
        "items": [
          "1 kg de carne de res, 1 kg de pulpa de cerdo y 1 kg de pechuga de gallina o pollo (en cubos pequeños)",
          "2 cebollas grandes picadas y 1 cabeza de ajo machacada",
          "2 ramas de ajoporro picadas y 1 manojo de cebollín picado",
          "2 pimentones rojos picados y 10 ajíes dulces picados",
          "4 tomates maduros rallados",
          "½ taza de alcaparras y ½ taza de encurtidos en vinagre picados",
          "1 taza de vino dulce de cocina y 100 g de papelón rallado",
          "½ taza de aceite onotado",
          "2 cdas. de salsa inglesa y 1 cda. de comino",
          "3 cdas. de harina de maíz (para espesar)",
          "Sal y pimienta al gusto"
        ]
      },
      {
        "subtitulo": "Masa",
        "items": [
          "1 kg de harina de maíz precocida",
          "5 tazas de caldo de gallina tibio",
          "½ taza de aceite onotado",
          "Sal al gusto"
        ]
      },
      {
        "subtitulo": "Adornos y armado",
        "items": [
          "2 cebollas en aros y 2 pimentones rojos en tiras",
          "Aceitunas rellenas, pasas, tocino cocido en tiras y almendras (opcional)",
          "50 hojas de plátano limpias y cortadas",
          "Aceite onotado para engrasar las hojas y rollo de hilo pabilo"
        ]
      }
    ],
    "preparacion": [
      "Guiso: En un caldero grande con aceite onotado sofría la cebolla, ajoporro, cebollín, ajo, pimentón y ajíes. Agregue los tomates, las carnes, el vino, salsa inglesa, papelón, comino, alcaparras, encurtidos, sal y pimienta. Cocine a fuego medio-bajo por 1 hora y 30 minutos hasta ablandar las carnes. Disuelva las 3 cdas. de harina de maíz en ½ taza de caldo y agréguela para espesar. Deje enfriar por completo (idealmente de un día para otro).",
      "Masa y armado: Amase la harina de maíz con el caldo tibio, la sal y el aceite onotado hasta obtener una masa suave y uniforme. Unte el centro de una hoja de plátano con aceite onotado, extienda una bola de masa en un círculo delgado, coloque 2 a 3 cucharadas de guiso en el centro y distribuya encima los adornos (aros de cebolla, tiras de pimentón, aceitunas, pasas y tocino). Doble la hoja formando un paquete rectangular, envuelva con una hoja faja y amarre firmemente con pabilo.",
      "Cocción: Introduzca las hallacas en una olla grande con abundante agua hirviendo y sal, y cocine por 1 hora. Retire, escurra en posición vertical y deje reposar antes de servir."
    ],
    "etiquetas": [
      "carne",
      "res",
      "cerdo",
      "cochino",
      "pollo",
      "gallina",
      "maiz",
      "guiso",
      "navidad",
      "onoto",
      "hoja de platano",
      "emblematico"
    ]
  },
  {
    "id": "asado_negro",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Asado negro",
    "descripcion": "Corte cilíndrico de res (muchacho redondo) dorado en papelón quemado y cocido lentamente en una salsa oscura, espesa y ligeramente dulce.",
    "imagen": "grupo_emblematicos/img/asado_negro.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/asado_negro_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/asado_negro_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/asado_negro_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/asado_negro_instrucciones.mp3"
    },
    "ingredientes": [
      "1 pieza de muchacho redondo (1,5 a 2 kg), limpio de grasa externa",
      "250 g de papelón rallado (panela)",
      "1 taza de aceite vegetal",
      "2 cebollas grandes, 6 dientes de ajo, 1 pimentón rojo, 2 ramas de cebollín y 3 ajíes dulces (licuados o finamente picados)",
      "1 taza de vino tinto seco y 2 tazas de caldo de res o agua",
      "1 cda. de salsa inglesa, sal, pimienta negra y comino al gusto"
    ],
    "preparacion": [
      "Adobo: Marina la carne el día anterior con los aliños licuados, salsa inglesa, sal, pimienta y comino. Reserva los jugos del adobo.",
      "Sellado: En un caldero grueso a fuego medio-alto, calienta el aceite y agrega el papelón. Cuando burbujee y tome un color marrón muy oscuro (sin quemarse al punto de amargar), introduce la carne escurrida y dórala uniformemente por todos sus lados hasta formar una costra negra.",
      "Cocción: Añade los aliños reservados, el vino tinto y el caldo. Tapa y cocina a fuego bajo durante 2 horas y media a 3 horas, volteando la carne ocasionalmente y agregando más líquido si se seca, hasta que esté muy tierna.",
      "Salsa: Retira la carne, déjala reposar 15 minutos y rebánala. Licúa o cuela la salsa del caldero para dejarla tersa y baña las ruedas de carne antes de servir."
    ],
    "etiquetas": [
      "carne",
      "res",
      "asado negro",
      "muchacho redondo",
      "papelon",
      "guiso",
      "almuerzo",
      "emblematico",
      "tradicional"
    ]
  },
  {
    "id": "sopa_mondongo",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Sopa de mondongo",
    "descripcion": "Sopa espesa y sustanciosa a base de panza de res, pata de ganado, garbanzos, tubérculos, plátano maduro y jojotos.",
    "imagen": "grupo_emblematicos/img/sopa_mondongo.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/sopa_mondongo_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/sopa_mondongo_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/sopa_mondongo_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/sopa_mondongo_instrucciones.mp3"
    },
    "ingredientes": [
      "1,5 kg de mondongo (panza de res) bien limpio y 1 pata de res picada en trozos",
      "Jugo de 3 limones y bicarbonato para lavar",
      "½ kg de papas, ½ kg de yuca, ½ kg de ocumo y ½ kg de auyama (calabaza)",
      "2 plátanos maduros y 2 jojotos (mazorcas de maíz) en ruedas",
      "1 taza de garbanzos remojados desde la víspera",
      "Sofrito: 2 cebollas, 1 pimentón rojo, 5 dientes de ajo, 4 ajíes dulces, 1 rama de ajoporro (puerro), cebollín, cilantro y perejil",
      "2 cdas. de aceite onotado (achiotado), 1 cda. de alcaparras, sal, pimienta y comino"
    ],
    "preparacion": [
      "Limpieza: Frota el mondongo con limón y bicarbonato, enjuaga bien con agua tibia y córtalo en cuadros pequeños.",
      "Cocción base: Hierve la pata de res y los garbanzos en una olla grande con abundante agua durante 1 hora. Agrega el mondongo y cocina 1 hora más (o 40 minutos en olla de presión) hasta que ablanden.",
      "Verduras: Incorpora los jojotos, el ocumo, la yuca, las papas, la auyama y los plátanos en trozos medianos.",
      "Sofrito: Aparte, sofríe en aceite onotado todos los aliños picados junto con las alcaparras. Viértelo en la sopa, ajusta sal, pimienta y comino, y cocina 25 minutos más hasta que la auyama espese el caldo. Termina con cilantro fresco picado."
    ],
    "etiquetas": [
      "carne",
      "res",
      "mondongo",
      "sopa",
      "sancocho",
      "garbanzos",
      "yuca",
      "auyama",
      "papa",
      "platano",
      "jojoto",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "pernil_cochino",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Pernil de cochino",
    "descripcion": "Pierna de cerdo horneada lentamente con un adobo cítrico y especiado hasta quedar jugosa por dentro y con la piel dorada y crujiente.",
    "imagen": "grupo_emblematicos/img/pernil_cochino.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/pernil_cochino_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/pernil_cochino_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/pernil_cochino_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/pernil_cochino_instrucciones.mp3"
    },
    "ingredientes": [
      "1 pernil de cochino (4 a 5 kg) con su piel y capa de grasa",
      "1 cabeza de ajo machacada, 2 cebollas grandes y 1 pimentón rojo licuados",
      "1 taza de jugo de naranja agria (o mezcla de naranja dulce y limón) y ½ taza de vino tinto o cerveza negra",
      "3 cdas. de salsa inglesa y 2 cdas. de mostaza",
      "1 cda. de orégano seco, 1 cdta. de comino, sal gruesa y pimienta negra recién molida"
    ],
    "preparacion": [
      "Preparación de la pieza: Haz cortes superficiales en forma de rombos sobre el cuero del pernil y pincha profundamente la carne con un cuchillo fino.",
      "Marinado: Mezcla todos los condimentos y unta vigorosamente el pernil, introduciendo adobo en las incisiones. Cubre y refrigera por 24 a 48 horas, volteándolo un par de veces.",
      "Horneado lento: Precalienta el horno a 160 °C. Coloca el pernil en una bandeja con la piel hacia arriba, vierte el líquido del marinado, cubre con papel aluminio y hornea a razón de 45 a 50 minutos por kilo (aprox. 3 horas y media a 4 horas), bañándolo cada hora con sus propios jugos.",
      "Dorado: Retira el papel aluminio, sube la temperatura a 220 °C y hornea 30 a 40 minutos más hasta que la piel quede crujiente y dorada. Deja reposar 20 minutos antes de rebanar."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "pernil",
      "horno",
      "navidad",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "sanguche_pernil",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Sándwich de pernil",
    "descripcion": "Bocadillo callejero clásico venezolano preparado con pan canilla tostado, jugoso pernil horneado, su jugo concentrado, tomate y salsa de ajo.",
    "imagen": "grupo_emblematicos/img/sanguche_pernil.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/sanguche_pernil_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/sanguche_pernil_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/sanguche_pernil_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/sanguche_pernil_instrucciones.mp3"
    },
    "ingredientes": [
      "4 panes tipo canilla (baguette suave) o pan francés grande",
      "600 g de pernil de cochino horneado, rebanado fino o desmechado",
      "1 taza del jugo concentrado de la cocción del pernil (desgrasado parcialmente)",
      "2 tomates maduros en rodajas finas y hojas de lechuga fresca",
      "Salsa de ajo o mayonesa con ajo, mostaza y salsa picante al gusto"
    ],
    "preparacion": [
      "Calentado: Calienta las lonjas o hebras de pernil en una plancha o sartén junto con el jugo de cocción hasta que queden jugosas y ligeramente doradas en los bordes.",
      "Armado: Abre el pan longitudinalmente sin separarlo del todo y tuéstalo ligeramente por dentro en la plancha.",
      "Montaje: Unta ambas tapas con salsa de ajo y un toque de mostaza. Coloca una cama generosa de pernil caliente, baña con dos cucharadas de su jugo sobre la miga del pan, corona con tomate, lechuga y picante al gusto."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "pernil",
      "sandwich",
      "sanguche",
      "pan",
      "tomate",
      "cena",
      "emblematico"
    ]
  },
  {
    "id": "tequenos",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Tequeños",
    "descripcion": "El pasapalo rey de las fiestas venezolanas: deditos de queso blanco semiduro envueltos en masa crujiente de harina de trigo y fritos hasta dorar.",
    "imagen": "grupo_emblematicos/img/tequenos.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/tequenos_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/tequenos_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/tequenos_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/tequenos_instrucciones.mp3"
    },
    "ingredientes": [
      "500 g de harina de trigo todo uso y 100 g de mantequilla o manteca vegetal fría",
      "1 huevo, ½ cdta. de sal, 1 cdta. de azúcar y ½ taza de agua fría (aproximadamente)",
      "500 g de queso blanco semiduro (tipo queso llanero, palmita o paisa) cortado en bastones de 7 × 1,5 cm",
      "Abundante aceite vegetal para freír"
    ],
    "preparacion": [
      "Masa: Haz un volcán con la harina, la sal y el azúcar. Agrega la mantequilla fría en cubos y frota con los dedos hasta obtener una textura arenosa. Añade el huevo y el agua poco a poco amasando hasta lograr una masa lisa, elástica y que no se pegue. Deja reposar tapada 30 minutos.",
      "Formado: Estira la masa con rodillo hasta un grosor de 2 mm formando un rectángulo y corta tiras de 2 cm de ancho.",
      "Enrollado: Toma un bastón de queso, cubre primero los extremos superiores e inferiores con masa y luego enrolla la tira en espiral de abajo hacia arriba, superponiendo ligeramente cada vuelta para sellar bien y evitar que el queso se escape al freír.",
      "Fritura: Fríe en aceite caliente (175 °C) en tandas pequeñas durante 2 a 3 minutos hasta que estén dorados y crujientes. Escurre sobre papel absorbente."
    ],
    "etiquetas": [
      "queso",
      "queso blanco",
      "tequenos",
      "pasapalo",
      "merienda",
      "desayuno",
      "vegetariana",
      "emblematico"
    ]
  },
  {
    "id": "pan_de_jamon",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Pan de jamón",
    "descripcion": "Infaltable de la mesa navideña venezolana: pan suave enrollado y relleno con jamón ahumado, tocineta, aceitunas verdes y uvas pasas.",
    "imagen": "grupo_emblematicos/img/pan_de_jamon.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/pan_de_jamon_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/pan_de_jamon_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/pan_de_jamon_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/pan_de_jamon_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Masa",
        "items": [
          "500 g de harina de trigo fuerza",
          "10 g de levadura seca instantánea y 200 ml de leche tibia",
          "60 g de azúcar y 60 g de mantequilla derretida",
          "1 huevo y 1 cdta. de sal"
        ]
      },
      {
        "subtitulo": "Relleno y barniz",
        "items": [
          "400 g de jamón ahumado en lonjas y 150 g de tocineta (panceta) ahumada en tiras",
          "100 g de aceitunas verdes rellenas de pimentón y 80 g de uvas pasas negras",
          "2 cdas. de papelón rallado (opcional)",
          "Barniz: 1 yema de huevo batida con 1 cda. de leche y 1 cdta. de papelón"
        ]
      }
    ],
    "preparacion": [
      "Leudado inicial: Disuelve la levadura y una pizca de azúcar en la leche tibia; deja espumar 10 minutos. Mezcla con harina, azúcar restante, sal, huevo y mantequilla. Amasa 10 minutos hasta que esté elástica. Forma una bola, tapa y deja levar 1 hora hasta duplicar volumen.",
      "Armado: Desgasifica la masa y estírala en un rectángulo de 40 × 30 cm y 4 mm de grosor. Coloca una hilera de aceitunas en el borde superior. Cubre el resto con capas de jamón, la tocineta previamente dorada a medias, las pasas y un toque de papelón rallado.",
      "Enrollado: Enrolla firmemente desde el borde de las aceitunas hacia abajo, doblando los extremos laterales hacia adentro para sellar. Coloca en una bandeja engrasada con el cierre hacia abajo, pincha la superficie con un tenedor y deja levar 40 minutos más.",
      "Horneado: Barniza con la mezcla de yema y hornea a 180 °C durante 30 a 35 minutos hasta que tome un color dorado brillante."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "jamon",
      "pan",
      "pan de jamon",
      "papelon",
      "horno",
      "navidad",
      "emblematico"
    ]
  },
  {
    "id": "chupe_gallina",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Chupe (Chupe de gallina o pollo)",
    "descripcion": "Sopa cremosa y reconfortante de origen andino con pollo o gallina desmechada, papas tiernas, maíz dulce, queso blanco y crema de leche.",
    "imagen": "grupo_emblematicos/img/chupe_gallina.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/chupe_gallina_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/chupe_gallina_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/chupe_gallina_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/chupe_gallina_instrucciones.mp3"
    },
    "ingredientes": [
      "1 pechuga grande de pollo o gallina cocida y desmechada (reservar 1,5 litros de su caldo)",
      "500 g de papas blancas picadas en cubos pequeños y 2 jojotos desgranados (maíz dulce)",
      "1 cebolla blanca, 2 ramas de cebollín, 3 dientes de ajo, 1 rama de cilantro y 1 ramita de guascas (opcional)",
      "250 ml de leche líquida y 150 ml de crema de leche (nata)",
      "200 g de queso blanco fresco en cubitos",
      "2 cdas. de mantequilla, sal y pimienta blanca"
    ],
    "preparacion": [
      "Sofrito: En una olla, derrite la mantequilla y sofríe la cebolla, el cebollín y el ajo finamente picados hasta transparentar.",
      "Base: Añade el caldo de pollo caliente, los granos de jojoto y las papas. Cocina a fuego medio durante 20 minutos hasta que las papas estén muy blandas y ayuden a espesar el caldo (puedes pisar algunas contra la pared de la olla).",
      "Cremosidad: Incorpora el pollo desmechado, la leche y el cilantro picado. Cocina 5 minutos a fuego bajo sin que hierva a borbotones.",
      "Acabado: Retira del fuego, agrega la crema de leche y los cubos de queso blanco para que se fundan ligeramente con el calor residual. Rectifica sal y pimienta."
    ],
    "etiquetas": [
      "pollo",
      "gallina",
      "sopa",
      "crema",
      "chupe",
      "papa",
      "jojoto",
      "maiz",
      "queso",
      "leche",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "mute_andino",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Mute (Mute andino)",
    "descripcion": "Sopa espesa y tradicional de los Andes venezolanos preparada con callos, pata de res, carne de cerdo, maíz pelado, garbanzos y abundantes verduras.",
    "imagen": "grupo_emblematicos/img/mute_andino.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/mute_andino_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/mute_andino_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/mute_andino_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/mute_andino_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de callos (mondongo) limpios y picados en cuadros, 1 pata de res troceada y 250 g de carne de cerdo magra en trozos",
      "1 taza de maíz pelado cocido o mote y 1 taza de garbanzos previamente remojados",
      "500 g de papas, 300 g de auyama, 250 g de apio (arracacha) o yuca, 1 taza de repollo picado y 1 zanahoria en cubos",
      "Sofrito: 2 cebollas, 4 dientes de ajo, 3 ramas de cebollín, 1 pimentón, cilantro, perejil, comino, onoto, sal y pimienta"
    ],
    "preparacion": [
      "Cocción de carnes: Cocina en abundante agua la pata de res y los garbanzos por 1 hora. Agrega los callos y el cerdo, y cocina hasta que todo esté blando.",
      "Granos y verduras: Incorpora el maíz pelado, la zanahoria, el repollo, la yuca o apio, las papas y la auyama en cubos pequeños. Cocina hasta que las verduras se deshagan parcialmente y espesen el caldo.",
      "Sazón: Prepara un sofrito con todos los aliños picados en aceite con onoto y comino; incorpóralo a la olla 15 minutos antes de apagar. Sirve bien caliente con cilantro fresco y picante criollo."
    ],
    "etiquetas": [
      "carne",
      "res",
      "cerdo",
      "cochino",
      "mondongo",
      "mute",
      "sopa",
      "sancocho",
      "garbanzos",
      "maiz",
      "papa",
      "auyama",
      "yuca",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "carne_en_vara",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Carne en vara",
    "descripcion": "Tradición llanera de punta trasera o solomo ensartado en varas y asado lentamente alrededor de las brasas con sal gruesa y ajo.",
    "imagen": "grupo_emblematicos/img/carne_en_vara.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/carne_en_vara_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/carne_en_vara_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/carne_en_vara_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/carne_en_vara_instrucciones.mp3"
    },
    "ingredientes": [
      "2 kg de punta trasera (picaña), solomo de cuerito o falda de res en tiras gruesas de 6 a 8 cm de ancho",
      "Sal gruesa (parrillera) al gusto",
      "4 dientes de ajo machacados",
      "2 cdas. de aceite vegetal y pimienta negra recién molida (opcional)"
    ],
    "preparacion": [
      "Ensartado: Inserta las tiras de carne longitudinalmente en las varas limpias (tradicionalmente madera de guayabo o hierro inoxidable), dejando la capa de grasa hacia un mismo lado.",
      "Condimentado: Frota la carne con el ajo machacado y el aceite, y cubre generosamente con sal gruesa justo antes de llevar al fuego.",
      "Asado: Clava o apoya las varas de forma inclinada alrededor de brasas de leña o carbón (calor indirecto o medio, nunca llama directa), dejando unos 30 a 40 cm de distancia.",
      "Cocción: Asa durante 1 hora y media a 2 horas, girando las varas periódicamente para que la grasa se derrita y bañe la carne, quedando dorada por fuera y jugosa por dentro. Rebana directamente desde la vara."
    ],
    "etiquetas": [
      "carne",
      "res",
      "parrilla",
      "asado",
      "llanos",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "lisa_rellena_camarones",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Lisa rellena de camarones",
    "descripcion": "Pescado entero abierto en mariposa, horneado y relleno con un cremoso guiso costero de camarones, vino blanco, ají dulce y leche de coco o crema.",
    "imagen": "grupo_emblematicos/img/lisa_rellena_camarones.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/lisa_rellena_camarones_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/lisa_rellena_camarones_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/lisa_rellena_camarones_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/lisa_rellena_camarones_instrucciones.mp3"
    },
    "ingredientes": [
      "1 lisa entera grande (1,5 kg aprox.), escamada, limpia y abierta por el lomo (tipo mariposa, sin espinazo central)",
      "400 g de camarones limpios y pelados",
      "1 cebolla morada, 1 pimentón rojo, 3 ajíes dulces, 3 dientes de ajo, cebollín y cilantro picados",
      "100 ml de vino blanco seco y 100 ml de crema de leche o leche de coco",
      "2 cdas. de mantequilla, jugo de 1 limón, sal, pimienta y 1 cdta. de aceite onotado"
    ],
    "preparacion": [
      "Pescado: Salpimienta la lisa por dentro y por fuera, rocía con jugo de limón y colócala abierta sobre una bandeja engrasada.",
      "Relleno: Sofríe en mantequilla y aceite onotado la cebolla, el ajo, el pimentón, el ají dulce y el cebollín. Agrega los camarones salpimentados, saltea 2 minutos, desglasa con vino blanco y añade la crema de leche o leche de coco y el cilantro. Cocina 2 minutos más hasta que espese ligeramente.",
      "Horneado: Rellena el centro de la lisa con el guiso de camarones, cierra parcialmente los bordes o déjala abierta según el corte, pincela la piel con mantequilla y hornea a 190 °C durante 25 a 30 minutos."
    ],
    "etiquetas": [
      "pescado",
      "mariscos",
      "camarones",
      "lisa",
      "coco",
      "horno",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "lebranche_asado",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Lebranche asado",
    "descripcion": "Pescado de mar asado entero a las brasas o plancha con adobo criollo de ajo, limón, orégano y aceite onotado.",
    "imagen": "grupo_emblematicos/img/lebranche_asado.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/lebranche_asado_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/lebranche_asado_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/lebranche_asado_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/lebranche_asado_instrucciones.mp3"
    },
    "ingredientes": [
      "1 lebranche entero fresco (1,5 a 2 kg), escamado y eviscerado (con o sin cabeza)",
      "5 dientes de ajo machacados y jugo de 2 limones",
      "4 cdas. de aceite de oliva o aceite onotado",
      "1 cda. de sal gruesa, pimienta negra y 1 cdta. de orégano molido"
    ],
    "preparacion": [
      "Cortes: Realiza 3 o 4 cortes diagonales profundos en ambos costados del pescado para que penetre el calor y el adobo.",
      "Adobo: Mezcla el ajo, el jugo de limón, el aceite, la sal, la pimienta y el orégano. Frota todo el pescado por dentro, por fuera y dentro de los cortes. Deja reposar 30 minutos.",
      "Asado: Coloca el pescado sobre una parrilla bien caliente y engrasada a fuego medio-alto (brasas blancas). Cocina de 12 a 15 minutos por cada lado sin moverlo demasiado hasta que la piel esté tostada y la carne se desprenda fácilmente de la espina. Sirve con limón fresco y guasacaca."
    ],
    "etiquetas": [
      "pescado",
      "lebranche",
      "parrilla",
      "asado",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "lapa_guisada",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Lapa guisada",
    "descripcion": "Estofado tradicional de carne de lapa marinada en cítricos y cocida lentamente en vino tinto, papelón, alcaparras y sofrito criollo.",
    "imagen": "grupo_emblematicos/img/lapa_guisada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/lapa_guisada_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/lapa_guisada_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/lapa_guisada_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/lapa_guisada_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Carne y marinado",
        "items": [
          "1,5 kg de carne de lapa troceada en presas medianas",
          "Jugo de 3 limones o naranjas agrias y 1 cabeza de ajo machacada",
          "2 cdas. de salsa inglesa, comino, orégano, sal y pimienta"
        ]
      },
      {
        "subtitulo": "Guiso",
        "items": [
          "2 cebollas, 1 pimentón rojo, 5 ajíes dulces y 3 tomates maduros rallados",
          "1 rama de ajoporro, cebollín, cilantro y 2 cdas. de alcaparras",
          "1 taza de vino tinto, 2 cdas. de papelón rallado y 3 cdas. de aceite onotado"
        ]
      }
    ],
    "preparacion": [
      "Limpieza y adobo: Lava la carne con agua y limón. Marina con los ingredientes del marinado durante al menos 6 horas en refrigeración.",
      "Sellado: Escurre las presas y séllalas en un caldero con el aceite onotado caliente hasta dorar. Retira y reserva.",
      "Guiso: En el mismo caldero, sofríe los aliños picados durante 10 minutos. Agrega el tomate rallado, las alcaparras y el papelón.",
      "Cocción lenta: Devuelve la carne al caldero, incorpora el vino tinto y agua suficiente para cubrir a ras. Tapa y cocina a fuego bajo durante 1 hora y media a 2 horas hasta que la carne esté tierna y la salsa espesa."
    ],
    "etiquetas": [
      "carne",
      "lapa",
      "guiso",
      "papelon",
      "onoto",
      "almuerzo",
      "emblematico"
    ],
    "nota": "El aprovechamiento y consumo de lapa está sujeto a normativas ambientales y períodos de veda vigentes."
  },
  {
    "id": "chivo_tarkari",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Chivo al tarkarí",
    "descripcion": "Guiso aromático de herencia indio-caribeña típico de Paria y Sucre, preparado con carne de chivo, curry, cúrcuma, jengibre y leche de coco.",
    "imagen": "grupo_emblematicos/img/chivo_tarkari.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/chivo_tarkari_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/chivo_tarkari_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/chivo_tarkari_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/chivo_tarkari_instrucciones.mp3"
    },
    "ingredientes": [
      "1,5 kg de carne de chivo (cabrito) cortada en trozos y jugo de 2 limones para lavar la carne",
      "2 cdas. de polvo de curry (masala) de buena calidad, 1 cdta. de cúrcuma y ½ cdta. de comino",
      "2 cebollas grandes, 6 dientes de ajo, 1 pimentón rojo, 4 ajíes dulces, 2 ramas de cebollín y 1 trozo de jengibre fresco rallado (2 cm)",
      "1 taza de leche de coco espesa y 1 taza de caldo o agua",
      "3 cdas. de aceite, cilantro fresco, sal y pimienta"
    ],
    "preparacion": [
      "Preparación: Lava el chivo con limón y agua, escúrrelo bien y sazónalo con sal, pimienta, la mitad del curry y el comino. Deja reposar 1 hora.",
      "Sofrito: En un caldero grande, calienta el aceite y sofríe la cebolla, el ajo, el jengibre, el pimentón, el ají dulce y el cebollín finamente picados. Añade el resto del curry y la cúrcuma, removiendo 1 minuto para activar las especias.",
      "Cocción: Agrega la carne de chivo y dórala mezclando con el sofrito durante 10 minutos. Vierte el caldo, tapa y cocina a fuego lento por 1 hora y 15 minutos hasta que ablande.",
      "Toque final: Incorpora la leche de coco y cocina destapado 15 minutos más hasta obtener una salsa cremosa y especiada. Termina con cilantro picado."
    ],
    "etiquetas": [
      "carne",
      "chivo",
      "tarkari",
      "curry",
      "coco",
      "guiso",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "chicharronada",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Chicharronada",
    "descripcion": "Trozos dorados y sumamente crujientes de panceta de cerdo con piel y carne, fritos lentamente en su propia grasa con ajo y sal.",
    "imagen": "grupo_emblematicos/img/chicharronada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/chicharronada_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/chicharronada_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/chicharronada_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/chicharronada_instrucciones.mp3"
    },
    "ingredientes": [
      "1,5 kg de panceta de cerdo (tocino con piel y carne) cortada en tiras o cubos de 3 cm",
      "1 taza de agua y 1 cda. de sal",
      "½ cdta. de bicarbonato de sodio (opcional, para mayor crocancia)",
      "4 dientes de ajo machacados y pimienta negra al gusto"
    ],
    "preparacion": [
      "Cocción inicial: Coloca los trozos de cerdo en un caldero profundo junto con el agua, la sal, el ajo y el bicarbonato. Cocina a fuego medio-alto destapado.",
      "Extracción de grasa: El agua se evaporará por completo y el cerdo comenzará a soltar su propia manteca. Reduce a fuego medio y remueve constantemente para que no se pegue.",
      "Fritura: Continúa cocinando en su propia grasa derretida durante 30 a 40 minutos hasta que la carne esté tierna por dentro y la piel haya reventado en burbujas doradas y muy crujientes. Escurre en colador metálico y sirve con yuca sancochada o arepas."
    ],
    "etiquetas": [
      "carne",
      "cerdo",
      "cochino",
      "chicharron",
      "chicharronada",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "sopa_mariscos",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Sopa de mariscos",
    "descripcion": "Caldo marino claro y aromático preparado con fumet casero, variedad de frutos del mar, pescado blanco, vino blanco y cilantro fresco.",
    "imagen": "grupo_emblematicos/img/sopa_mariscos.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/sopa_mariscos_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/sopa_mariscos_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/sopa_mariscos_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/sopa_mariscos_instrucciones.mp3"
    },
    "ingredientes": [
      "1 kg de mariscos surtidos (camarones, calamares en aros, mejillones, almejas, pulpo precocido) y 300 g de pescado blanco en cubos",
      "1,5 litros de fumet (caldo hecho con cabezas de pescado y cáscaras de camarón)",
      "2 papas en cubos y 1 zanahoria en rodajas finas",
      "1 cebolla, 1 pimentón rojo, 3 dientes de ajo, 3 ajíes dulces, 2 ramas de cebollín y cilantro fresco",
      "½ taza de vino blanco, 2 cdas. de aceite onotado, sal y pimienta"
    ],
    "preparacion": [
      "Base: Sofríe en aceite onotado la cebolla, el ajo, el pimentón, el ají dulce y el cebollín picados. Desglasa con el vino blanco y deja evaporar el alcohol 2 minutos.",
      "Caldo y verduras: Agrega el fumet caliente, las papas y la zanahoria. Cocina 15 minutos hasta que las papas estén tiernas.",
      "Mariscos: Incorpora primero los calamares y el pulpo; 3 minutos después añade el pescado, los camarones, los mejillones y las almejas. Cocina solo 4 a 5 minutos más para evitar que los mariscos se endurezcan. Rectifica sal y añade abundante cilantro picado."
    ],
    "etiquetas": [
      "pescado",
      "mariscos",
      "camarones",
      "sopa",
      "papa",
      "zanahoria",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "fosforera",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Fosforera",
    "descripcion": "Sopa costera emblemática de Margarita: caldo rojo intenso y concentrado de cabezas de pescado, tomate y abundante variedad de mariscos.",
    "imagen": "grupo_emblematicos/img/fosforera.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/fosforera_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/fosforera_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/fosforera_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/fosforera_instrucciones.mp3"
    },
    "ingredientes": [
      "1,2 kg de mezcla de mariscos (camarones, pepitonas o mejillones, chipichipi, calamares, pulpo y carne de cangrejo o jaiba)",
      "500 g de cabezas y espinazos de pescado para el caldo",
      "4 tomates maduros pelados y licuados (sin semillas)",
      "1 cebolla grande, 5 ajíes dulces, 1 pimentón rojo, 5 dientes de ajo, 1 rama de ajoporro, cebollín, cilantro y perejil",
      "½ taza de vino blanco, 3 cdas. de aceite onotado, sal, pimienta negra y un toque de picante"
    ],
    "preparacion": [
      "Fumet concentrado: Hierve las cabezas de pescado y las cáscaras de camarón con trozos de cebolla, ajoporro y cilantro en 1,5 litros de agua por 25 minutos. Cuela presionando bien.",
      "Sofrito rojo: En una olla grande con aceite onotado, sofríe la cebolla, el ajo, el pimentón, los ajíes dulces y el cebollín finamente picados. Agrega el tomate licuado y cocina 10 minutos hasta concentrar.",
      "Cocción: Vierte el fumet colado y el vino blanco; deja hervir 10 minutos. Añade los mariscos (los más firmes primero y los camarones y el cangrejo al final) y cocina por 5 a 7 minutos. Sirve bien caliente con cilantro fresco picado y casabe o pan tostado."
    ],
    "etiquetas": [
      "pescado",
      "mariscos",
      "camarones",
      "chipichipi",
      "fosforera",
      "sopa",
      "tomate",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "asopado_mariscos",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Asopado de mariscos",
    "descripcion": "Plato caldoso y marino a medio camino entre una sopa espesa y un arroz guisado, repleto de camarones, calamares, mejillones, pulpo y pescado.",
    "imagen": "grupo_emblematicos/img/asopado_mariscos.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/asopado_mariscos_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/asopado_mariscos_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/asopado_mariscos_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/asopado_mariscos_instrucciones.mp3"
    },
    "ingredientes": [
      "1 taza de arroz blanco (preferiblemente grano medio o largo)",
      "800 g de mariscos variados (camarones, calamares, mejillones, pulpo, vieiras) y 250 g de pescado firme en trozos",
      "1,5 litros de caldo de pescado y mariscos caliente y ½ taza de vino blanco seco",
      "3 tomates maduros rallados o licuados, 1 cebolla, 1 pimentón rojo, 4 ajíes dulces, 4 dientes de ajo, cebollín, 1 cda. de alcaparras y cilantro fresco",
      "3 cdas. de aceite onotado, sal, pimienta y 1 cdta. de salsa inglesa"
    ],
    "preparacion": [
      "Sofrito: En un caldero amplio con aceite onotado, sofríe a fuego medio la cebolla, el ajo, el pimentón, el ají dulce y el cebollín picados hasta pochar. Añade el tomate rallado y las alcaparras, cocinando 8 minutos.",
      "Nacarado del arroz: Agrega el arroz crudo al sofrito y remueve por 2 minutos. Vierte el vino blanco y deja reducir.",
      "Cocción caldosa: Incorpora el caldo caliente y la salsa inglesa. Cocina a fuego medio-alto durante 12 minutos removiendo ocasionalmente para que el arroz suelte su almidón y espese el líquido (debe quedar siempre bien caldoso; agrega más caldo si hace falta).",
      "Mariscos: Añade todos los mariscos y el pescado salpimentados, cocina durante 5 minutos más hasta que el arroz esté en su punto y los mariscos cocidos. Retira del fuego, incorpora cilantro picado y sirve de inmediato antes de que el arroz absorba todo el caldo."
    ],
    "etiquetas": [
      "pescado",
      "mariscos",
      "camarones",
      "arroz",
      "asopado",
      "sopa",
      "guiso",
      "onoto",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "pasticho_venezolano",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Pasticho venezolano",
    "descripcion": "El pasticho venezolano tradicional intercala láminas delgadas de pasta con salsa boloñesa, salsa bechamel, lonjas de jamón cocido y abundante queso fundido.",
    "porciones": "6 a 8 porciones",
    "imagen": "grupo_emblematicos/img/pasticho_venezolano.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/pasticho_venezolano_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/pasticho_venezolano_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/pasticho_venezolano_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/pasticho_venezolano_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Para la salsa de carne (boloñesa)",
        "items": [
          "750 g a 1 kg de carne molida (de res o mitad res y mitad cerdo)",
          "1 cebolla grande picada y 1 pimentón rojo picado",
          "1 zanahoria rallada y 1 rama de apio (céleri) picada",
          "3 dientes de ajo picados",
          "500 g de tomate triturado (o perita en lata procesado) y 2 cdas. de pasta de tomate",
          "2 cdas. de aceite y ½ taza de vino tinto o caldo de carne",
          "1 hoja de laurel, 1 cdta. de orégano seco, sal y pimienta al gusto",
          "1 cda. de salsa inglesa (opcional)"
        ]
      },
      {
        "subtitulo": "Para la salsa bechamel",
        "items": [
          "1 litro de leche entera",
          "80 a 100 g de mantequilla y 80 a 100 g de harina de trigo todo uso",
          "Sal, pimienta negra y ¼ cdta. de nuez moscada rallada"
        ]
      },
      {
        "subtitulo": "Para el armado",
        "items": [
          "1 paquete (aprox. 500 g) de láminas para pasticho/lasaña (preferiblemente precocidas)",
          "250 a 300 g de jamón cocido en lonjas",
          "300 g de queso mozzarella rallado y 100 a 150 g de queso parmesano rallado"
        ]
      }
    ],
    "preparacion": [
      "Calienta el aceite en una olla o sartén profunda a fuego medio y sofríe la cebolla, el ajo, el pimentón, el apio y la zanahoria durante unos 5 minutos hasta que estén tiernos.",
      "Sube un poco el fuego, incorpora la carne molida y desmenúzala con cuchara de madera hasta que pierda el color rosado.",
      "Añade el tomate triturado, la pasta de tomate, el vino o caldo, el laurel, el orégano, la salsa inglesa (si usas), sal y pimienta. Baja el fuego al mínimo, tapa parcialmente y cocina de 25 a 30 minutos hasta que espese sin quedar seca.",
      "Para la bechamel, derrite la mantequilla en una cacerola a fuego medio-bajo, agrega toda la harina de golpe y revuelve con batidor de alambre durante 2 minutos hasta formar una pasta suave y dorada. Incorpora la leche (preferiblemente tibia) poco a poco sin dejar de batir y cocina de 5 a 8 minutos hasta obtener consistencia cremosa. Retira del fuego y sazona con sal, pimienta y nuez moscada.",
      "Precalienta el horno a 180 °C. Si tus láminas de pasta no son directas al horno, hiérvelas 2 minutos menos de lo que indica el envase y enfríalas en agua fría para cortar la cocción.",
      "Cubre el fondo de una fuente apta para horno (aprox. 23 x 33 cm) con una capa fina de bechamel y un poco de salsa de carne. Coloca láminas de pasta sin encimarlas demasiado, cubre con salsa de carne, jamón cocido, mozzarella y un chorrito de bechamel. Repite hasta completar 3 o 4 pisos.",
      "Termina con una capa de pasta cubierta por completo con la bechamel restante y abundante mozzarella y parmesano por encima. Tapa con papel aluminio y hornea de 30 a 35 minutos; luego retira el papel aluminio y gratina 10 a 15 minutos más hasta dorar y burbujear. Deja reposar 10 a 15 minutos antes de cortar para que las capas tomen firmeza."
    ],
    "etiquetas": [
      "pasticho",
      "lasana",
      "lasagna",
      "pasta",
      "carne",
      "bolonesa",
      "bechamel",
      "jamon",
      "queso",
      "mozzarella",
      "parmesano",
      "horno",
      "almuerzo",
      "emblematico"
    ]
  },
  {
    "id": "torta_tres_leches",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Torta de tres leches",
    "descripcion": "Clásico bizcocho aireado tipo genovés embebido en una mezcla cremosa de leche condensada, crema de leche y leche evaporada o entera, coronado con merengue suizo o crema chantilly y canela.",
    "porciones": "Molde de 24 a 26 cm o fuente rectangular",
    "imagen": "grupo_emblematicos/img/torta_tres_leches.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/torta_tres_leches_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/torta_tres_leches_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/torta_tres_leches_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/torta_tres_leches_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Para el bizcocho",
        "items": [
          "6 huevos a temperatura ambiente",
          "180 g (aprox. 1 taza) de azúcar blanca",
          "180 g (aprox. 1 taza y media) de harina de trigo todo uso sin leudante",
          "1 cdta. de polvo de hornear, 1 cdta. de esencia de vainilla y 1 pizca de sal"
        ]
      },
      {
        "subtitulo": "Para el baño de tres leches",
        "items": [
          "1 lata (395 g) de leche condensada",
          "250 ml (1 taza) de crema de leche",
          "300 ml (1 taza y cuarto) de leche evaporada o leche entera (si no consigues evaporada, usa leche entera directamente o reduce 600 ml de leche entera a fuego lento hasta la mitad)"
        ]
      },
      {
        "subtitulo": "Para la cobertura (opcionales clásicos)",
        "items": [
          "Crema chantilly: 300 ml de crema de leche fría batida con 2 o 3 cdas. de azúcar pulverizada",
          "O merengue suizo: 3 claras batidas a baño María con 180 g de azúcar hasta lograr picos firmes",
          "Canela en polvo o frutas frescas (fresas o cerezas) para terminar"
        ]
      }
    ],
    "preparacion": [
      "Precalienta el horno a 170–180 °C y enmantequilla y enharina un molde profundo (idealmente la misma fuente donde la servirás).",
      "Coloca los huevos enteros, el azúcar, la vainilla y la pizca de sal en un bol grande y bate con batidora eléctrica a velocidad media-alta durante 8 a 10 minutos, hasta triplicar el volumen y alcanzar punto letra (mezcla pálida y espumosa).",
      "Tamiza la harina con el polvo de hornear e incorpórala en tres partes con espátula y movimientos envolventes suaves para no perder el aire.",
      "Vierte en el molde y hornea de 30 a 35 minutos, o hasta que al insertar un palillo en el centro salga limpio. Deja enfriar por completo antes de pinchar.",
      "Mezcla bien en un bol o jarra la leche condensada, la crema de leche y la leche evaporada o entera (puedes añadir un chorrito de vainilla o ron).",
      "Pincha toda la superficie del bizcocho frío hasta el fondo con un tenedor o palillo, vierte las tres leches poco a poco y de manera pareja mojando bien los bordes, tapa con papel film y refrigera al menos 4 horas (idealmente de un día para otro).",
      "Justo antes de servir, cubre la torta fría con merengue suizo o crema chantilly, espolvorea con canela en polvo y corta en porciones cuadradas."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "torta",
      "tres leches",
      "bizcocho",
      "bizcochuelo",
      "leche condensada",
      "leche evaporada",
      "merengue",
      "chantilly",
      "canela",
      "horno",
      "vegetariana",
      "emblematico"
    ]
  },
  {
    "id": "torta_pina_volteada",
    "categoriaSlug": "emblematicos",
    "categoriaNombre": "Platos Nacionales Emblemáticos",
    "titulo": "Torta de piña volteada",
    "descripcion": "Torta tradicional muy húmeda que combina un bizcocho esponjoso preparado con almíbar de piña y una cubierta brillante de caramelo con rodajas de piña y cerezas al marrasquino.",
    "porciones": "Molde de 24 a 26 cm",
    "imagen": "grupo_emblematicos/img/torta_pina_volteada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_emblematicos/torta_pina_volteada_preparacion.mp4",
    "audios": {
      "introduccion": "grupo_emblematicos/audio/torta_pina_volteada_introduccion.mp3",
      "ingredientes": "grupo_emblematicos/audio/torta_pina_volteada_ingredientes.mp3",
      "preparacion": "grupo_emblematicos/audio/torta_pina_volteada_instrucciones.mp3"
    },
    "ingredientes": [
      {
        "subtitulo": "Para el caramelo y la decoración",
        "items": [
          "200 g (1 taza) de azúcar blanca o rubia",
          "3 cdas. de agua o jugo de piña (opcional)",
          "1 lata de rodajas de piña en almíbar (reservar el jugo)",
          "Cerezas al marrasquino (opcional)"
        ]
      },
      {
        "subtitulo": "Para el bizcocho",
        "items": [
          "150 g de mantequilla a temperatura ambiente y 200 g (1 taza) de azúcar",
          "3 huevos grandes a temperatura ambiente y 1 cdta. de esencia de vainilla",
          "250 g (2 tazas) de harina leudante (o harina todo uso + 2 cdtas. de polvo de hornear)",
          "1 pizca de sal y 150 ml (aprox. ¾ de taza) del almíbar reservado de la piña"
        ]
      }
    ],
    "preparacion": [
      "Coloca los 200 g de azúcar (y las 3 cdas. de agua o jugo si usas) en un molde metálico no desmontable a fuego medio-bajo. Mueve el molde suavemente sin revolver con cuchara hasta formar un caramelo dorado, espárcelo por toda la base y un poco por las paredes, y deja enfriar hasta endurecer.",
      "Seca ligeramente las rodajas de piña con papel absorbente, distribúyelas sobre el caramelo frío formando una flor y coloca una cereza en el centro de cada rodaja.",
      "Precalienta el horno a 180 °C. En un bol, bate la mantequilla blanda con el azúcar durante 3 a 4 minutos hasta obtener una crema pálida. Agrega los huevos uno a uno batiendo bien tras cada adición e incorpora la esencia de vainilla.",
      "Tamiza la harina (con el polvo de hornear y la sal) e intégrala en tres partes alternando con el almíbar de piña, mezclando con movimientos envolventes o velocidad baja solo hasta que no queden grumos.",
      "Vierte la masa con cuidado sobre las rodajas de piña, empareja la superficie y hornea de 40 a 50 minutos, o hasta que un palillo insertado en el centro salga limpio.",
      "Retira del horno y deja reposar de 10 a 15 minutos. Pasa un cuchillo fino por todo el borde interior, apoya el plato encima y voltea con un movimiento firme y rápido mientras aún esté tibia para que el caramelo no se endurezca ni pegue la fruta al molde."
    ],
    "etiquetas": [
      "dulce",
      "postre",
      "torta",
      "torta de pina",
      "pina",
      "pina volteada",
      "anana",
      "caramelo",
      "cerezas",
      "marrasquino",
      "bizcocho",
      "horno",
      "vegetariana",
      "emblematico"
    ]
  },
  {
    "id": "masa_base_cachapa",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa de budare tradicional (Base de jojoto)",
    "descripcion": "La base clásica de la cachapa venezolana: maíz tierno molido y tostado en el budare con mantequilla, lista para recibir cualquier relleno salado, cremoso o ahumado.",
    "porciones": "4 cachapas grandes",
    "imagen": "grupo_cachapas/img/masa_base_cachapa.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_base_jojoto_preparacion.mp4?v=2",
    "audios": {
      "introduccion": "grupo_cachapas/audio/masa_base_cachapa_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/masa_base_cachapa_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/masa_base_cachapa_instrucciones.mp3"
    },
    "ingredientes": [
      "4 tazas de granos de maíz tierno (jojoto desgranado)",
      "2 cucharadas de azúcar (ajustar según el dulzor del maíz)",
      "1 cucharadita de sal",
      "¼ de taza de leche (opcional, si el maíz está muy seco)",
      "2 cucharadas de mantequilla derretida (y un poco más para el budare)"
    ],
    "preparacion": [
      "Licúa o muele el maíz tierno con el azúcar, la sal y la leche hasta obtener una mezcla espesa pero fluida.",
      "Engrasa un budare o sartén amplio a fuego medio con mantequilla y vierte un cucharón grande de mezcla formando un disco de unos 18 a 20 cm.",
      "Cocina de 3 a 4 minutos hasta que salgan burbujas en la superficie y los bordes se doren.",
      "Voltea, cocina 3 minutos más, unta con mantequilla caliente, coloca el relleno de tu preferencia en una mitad y dobla en media luna."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz",
      "maiz tierno",
      "budare",
      "desayuno",
      "cena",
      "vegetariana",
      "base"
    ]
  },
  {
    "id": "cachapa_queso_mano",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con queso de mano",
    "descripcion": "La combinación más emblemática de Venezuela: el calor de la cachapa recién salida del budare funde ligeramente el queso de mano sin deshacerlo por completo.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_queso_mano.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_queso_mano_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_queso_mano_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_queso_mano_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_queso_mano_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "1 rueda gruesa (150 a 200 g) de queso de mano fresco",
      "1 cucharada de mantequilla con sal",
      "Opcional: 1 cucharada de nata criolla o suero de leche"
    ],
    "preparacion": [
      "Apenas voltees la cachapa en el budare y falte 1 minuto para retirarla, úntala generosamente con mantequilla.",
      "Coloca la rueda entera de queso de mano sobre una mitad de la cachapa, dobla la otra mitad encima y deja reposar 30 segundos en el budare apagado para que el queso se temple y suelte su suero lácteo. Añade nata criolla o suero si deseas."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "queso",
      "queso de mano",
      "nata",
      "desayuno",
      "cena",
      "vegetariana"
    ]
  },
  {
    "id": "cachapa_queso_guayanes",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con queso guayanés o telita y nata",
    "descripcion": "Ideal para quienes prefieren un relleno ultra cremoso que se funde y se desborda al cortarla.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_queso_guayanes.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_queso_guayanes_nata_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_queso_guayanes_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_queso_guayanes_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_queso_guayanes_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "180 g de queso guayanés (o queso telita bien fresco) en lonjas gruesas",
      "2 cucharadas de nata criolla espesa",
      "1 cucharadita de mantequilla"
    ],
    "preparacion": [
      "Unta la cachapa caliente con mantequilla y extiende una capa generosa de nata criolla.",
      "Acomoda las lonjas de queso guayanés o telita y dobla de inmediato para que el calor residual derrita el queso formando una crema suave junto con la nata."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "queso",
      "queso guayanes",
      "telita",
      "nata",
      "desayuno",
      "cena",
      "vegetariana"
    ]
  },
  {
    "id": "cachapa_queso_llanero",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con queso llanero rallado",
    "descripcion": "La versión más intensa y salada, tradicional de los llanos venezolanos, contrastando con el dulzor del jojoto.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_queso_llanero.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_queso_llanero_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_queso_llanero_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_queso_llanero_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_queso_llanero_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "1 taza (120 g) de queso blanco duro llanero rallado grueso",
      "1 ½ cucharadas de mantequilla"
    ],
    "preparacion": [
      "Unta abundante mantequilla sobre toda la superficie interna de la cachapa bien caliente.",
      "Espolvorea el queso llanero rallado por toda la cara interna antes de doblarla para que el queso se adhiera a la mantequilla fundida."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "queso",
      "queso llanero",
      "queso blanco",
      "desayuno",
      "cena",
      "vegetariana"
    ]
  },
  {
    "id": "cachapa_jamon_doble_queso",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con jamón y doble queso",
    "descripcion": "Una opción muy popular en desayunos y cenas rápidas que combina jamón dorado en budare con queso blanco suave y queso amarillo fundido.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_jamon_doble_queso.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_jamon_doble_queso_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_jamon_doble_queso_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_jamon_doble_queso_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_jamon_doble_queso_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "2 lonjas gruesas de jamón cocido (o jamón ahumado)",
      "100 g de queso amarillo (tipo Gouda o Edam) en lonjas",
      "100 g de queso blanco suave (telita, mozzarella o de mano)",
      "1 cucharada de mantequilla"
    ],
    "preparacion": [
      "Pasa las lonjas de jamón 30 segundos por el budare caliente para dorarlas ligeramente.",
      "Unta la cachapa con mantequilla, coloca primero el queso blanco, luego el jamón caliente y por último el queso amarillo.",
      "Dobla y deja 40 segundos en el budare hasta que el queso amarillo se funda."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "jamon",
      "doble queso",
      "queso",
      "queso amarillo",
      "telita",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "cachapa_cochino_frito",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con cochino frito y queso de mano",
    "descripcion": "El plato estrella de las cachaperas de carretera de Miranda, Aragua y Guárico: chicharrón carnudo crujiente acompañado de queso de mano.",
    "porciones": "4 cachapas",
    "imagen": "grupo_cachapas/img/cachapa_cochino_frito.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_cochino_frito_queso_mano_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_cochino_frito_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_cochino_frito_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_cochino_frito_instrucciones.mp3"
    },
    "ingredientes": [
      "4 cachapas calientes recién hechas",
      "600 g de panceta o costilla carnuda de cerdo cortada en trozos medianos",
      "2 dientes de ajo machacados y jugo de ½ limón",
      "Sal, pimienta al gusto y ½ taza de agua",
      "4 ruedas de queso de mano y mantequilla para untar"
    ],
    "preparacion": [
      "Sazona el cerdo con ajo, limón, sal y pimienta y deja reposar 20 minutos.",
      "Colócalo en un caldero con el agua a fuego medio-alto. Cuando se evapore el agua, el cerdo soltará su propia grasa; fríelo en esa grasa removiendo hasta que quede dorado y crujiente por fuera pero jugoso por dentro, y escurre sobre papel absorbente.",
      "Unta cada cachapa con mantequilla, coloca una rueda de queso de mano y una buena porción de cochino frito caliente."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "carne",
      "cerdo",
      "cochino",
      "cochino frito",
      "chicharron",
      "chicharron carnudo",
      "queso",
      "queso de mano",
      "almuerzo",
      "cena"
    ]
  },
  {
    "id": "cachapa_carne_mechada",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con carne mechada y queso",
    "descripcion": "El guiso criollo jugoso de carne mechada se absorbe ligeramente en la miga tierna del maíz, acompañado de queso venezolano.",
    "porciones": "4 cachapas",
    "imagen": "grupo_cachapas/img/cachapa_carne_mechada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_carne_mechada_queso_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_carne_mechada_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_carne_mechada_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_carne_mechada_instrucciones.mp3"
    },
    "ingredientes": [
      "4 cachapas calientes recién hechas",
      "500 g de falda de res sancochada y desmechada (reservando ½ taza de su caldo)",
      "1 cebolla grande, ½ pimentón rojo, 4 ajíes dulces y 3 dientes de ajo, todo picado fino",
      "2 tomates maduros rallados (o 2 cucharadas de pasta de tomate)",
      "1 cucharadita de comino, 1 cucharadita de onoto (achiote) en polvo o aceite onotado y 1 cucharada de salsa inglesa",
      "Sal y pimienta al gusto",
      "Queso blanco rallado o queso de mano para acompañar y mantequilla para untar"
    ],
    "preparacion": [
      "Sofríe la cebolla, el ajo, el pimentón y los ajíes dulces en aceite onotado hasta que transparenten.",
      "Incorpora el tomate, el comino, la salsa inglesa, sal y pimienta, y cocina 5 minutos.",
      "Agrega la carne desmechada y el caldo reservado, y cocina a fuego bajo de 12 a 15 minutos hasta que quede jugosa sin exceso de líquido.",
      "Rellena las cachapas calientes con mantequilla, queso y la carne mechada."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "carne",
      "res",
      "carne mechada",
      "queso",
      "queso de mano",
      "onoto",
      "almuerzo",
      "cena"
    ]
  },
  {
    "id": "cachapa_pernil_horneado",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con pernil horneado y queso amarillo",
    "descripcion": "Una combinación clásica de temporada decembrina y fuentes de soda con jugoso pernil de cerdo horneado y queso fundido.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_pernil_horneado.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_pernil_queso_amarillo_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_pernil_horneado_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_pernil_horneado_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_pernil_horneado_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "150 g de pernil de cerdo horneado, rebanado fino o desmenuzado, calentado en su propio jugo",
      "2 lonjas de queso amarillo (o queso de mano)",
      "1 cucharada de mantequilla"
    ],
    "preparacion": [
      "Calienta el pernil en una plancha con un chorrito de su salsa de cocción para que tome brillo y bordes dorados.",
      "Unta la cachapa caliente con mantequilla, coloca el queso y encima el pernil jugoso antes de doblar."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "carne",
      "cerdo",
      "cochino",
      "pernil",
      "queso",
      "queso amarillo",
      "almuerzo",
      "cena"
    ]
  },
  {
    "id": "cachapa_reina_pepiada",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa Reina Pepiada",
    "descripcion": "La famosa ensalada cremosa de pollo desmechado y aguacate adaptada sobre la base dulce y tibia del maíz tierno.",
    "porciones": "4 cachapas",
    "imagen": "grupo_cachapas/img/cachapa_reina_pepiada.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_reina_pepiada_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_reina_pepiada_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_reina_pepiada_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_reina_pepiada_instrucciones.mp3"
    },
    "ingredientes": [
      "4 cachapas calientes recién hechas",
      "400 g de pechuga de pollo sancochada y desmechada",
      "1 aguacate grande maduro y 2 cucharadas de mayonesa",
      "½ cebolla pequeña rallada y 1 diente de ajo pequeño triturado",
      "Cilantro picado, sal y pimienta al gusto",
      "Opcional: queso amarillo rallado o queso guayanés, y mantequilla para untar"
    ],
    "preparacion": [
      "Tritura medio aguacate con la mayonesa, la cebolla, el ajo, la sal y la pimienta hasta hacer una crema; corta la otra mitad en cubos.",
      "Mezcla el pollo desmechado con la crema, los cubos de aguacate y el cilantro fresco.",
      "Unta cada cachapa con un toque de mantequilla y rellena con la ensalada de pollo y aguacate (sumando queso si lo deseas)."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "reina pepiada",
      "pollo",
      "aguacate",
      "mayonesa",
      "queso",
      "desayuno",
      "cena"
    ]
  },
  {
    "id": "cachapa_chorizo_morcilla",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa con chorizo criollo o morcilla y queso",
    "descripcion": "Muy popular en parrilleras y ventas criollas: embutido asado a la plancha con queso fresco derretido y nata o guasacaca.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_chorizo_morcilla.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_chorizo_morcilla_queso_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_chorizo_morcilla_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_chorizo_morcilla_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_chorizo_morcilla_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa caliente recién hecha",
      "1 chorizo criollo (o chorizo carupanero / de ajo) o 1 morcilla criolla",
      "150 g de queso de mano o queso telita",
      "1 cucharada de nata o guasacaca criolla para acompañar"
    ],
    "preparacion": [
      "Asa el chorizo o la morcilla en plancha o parrilla hasta que esté bien cocido y dorado, y córtalo en ruedas diagonales.",
      "Coloca el queso dentro de la cachapa caliente, agrega las ruedas de chorizo o morcilla y corona con un toque de nata o guasacaca."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "carne",
      "cerdo",
      "cochino",
      "chorizo",
      "chorizo criollo",
      "carupanero",
      "morcilla",
      "queso",
      "queso de mano",
      "telita",
      "nata",
      "guasacaca",
      "cena"
    ]
  },
  {
    "id": "cachapa_pabellon",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa Pabellón",
    "descripcion": "Versión full equipo que reúne los cuatro elementos del plato nacional sobre una cachapa grande y dorada.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_pabellon.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_pabellon_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_pabellon_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_pabellon_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_pabellon_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa grande recién hecha",
      "100 g de carne mechada jugosa",
      "3 cucharadas de caraotas negras refritas (espesas, con un toque de papelón y comino)",
      "4 tajadas de plátano maduro frito",
      "80 g de queso blanco llanero rallado (o queso de mano)",
      "1 cucharada de nata criolla y mantequilla para untar"
    ],
    "preparacion": [
      "Extiende una base de queso sobre la cachapa caliente untada con mantequilla.",
      "Coloca en franjas paralelas las caraotas negras bien espesas (para no humedecer de más la masa), la carne mechada caliente y las tajadas de plátano maduro.",
      "Corona con queso blanco rallado y nata criolla antes de doblar."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "pabellon",
      "carne",
      "res",
      "carne mechada",
      "caraotas",
      "platano",
      "tajadas",
      "queso",
      "queso llanero",
      "nata",
      "almuerzo",
      "cena"
    ]
  },
  {
    "id": "cachapa_llanera_mixta",
    "categoriaSlug": "cachapas",
    "categoriaNombre": "Cachapas Venezolanas",
    "titulo": "Cachapa Llanera Mixta",
    "descripcion": "La versión más contundente de los restaurantes campestres: carne asada estilo carne en vara, cochino frito, queso de mano, nata y guasacaca.",
    "porciones": "1 cachapa",
    "imagen": "grupo_cachapas/img/cachapa_llanera_mixta.webp",
    "videoPreparacion": "https://pub-6d653a78141b4292995f82676a4d98b1.r2.dev/comida_venezolana/grupo_cachapas/cachapa_llanera_mixta_preparacion.mp4?v=1",
    "audios": {
      "introduccion": "grupo_cachapas/audio/cachapa_llanera_mixta_introduccion.mp3",
      "ingredientes": "grupo_cachapas/audio/cachapa_llanera_mixta_ingredientes.mp3",
      "preparacion": "grupo_cachapas/audio/cachapa_llanera_mixta_instrucciones.mp3"
    },
    "ingredientes": [
      "1 cachapa grande recién hecha",
      "100 g de punta trasera o solomo asado (estilo carne en vara) cortado en tiras finas",
      "80 g de cochino frito en trozos pequeños",
      "1 rueda de queso de mano",
      "1 cucharada de nata criolla, guasacaca al gusto y mantequilla para untar"
    ],
    "preparacion": [
      "Coloca la rueda de queso de mano sobre la cachapa caliente untada con mantequilla.",
      "Agrega las tiras de carne asada y los trozos de cochino frito.",
      "Finaliza con nata criolla por encima y sirve acompañada de guasacaca de aguacate."
    ],
    "etiquetas": [
      "cachapa",
      "jojoto",
      "maiz tierno",
      "llanera mixta",
      "carne",
      "res",
      "punta trasera",
      "solomo",
      "cerdo",
      "cochino",
      "cochino frito",
      "queso",
      "queso de mano",
      "nata",
      "guasacaca",
      "almuerzo",
      "cena"
    ]
  }
];

  const CATEGORIAS_POR_SLUG = {};
  CATEGORIAS.forEach((c) => { CATEGORIAS_POR_SLUG[c.slug] = c; });

  const RECETAS_POR_ID = {};
  const RECETAS_POR_CATEGORIA = {};
  RECETAS.forEach((r) => {
    RECETAS_POR_ID[r.id] = r;
    if (!RECETAS_POR_CATEGORIA[r.categoriaSlug]) {
      RECETAS_POR_CATEGORIA[r.categoriaSlug] = [];
    }
    RECETAS_POR_CATEGORIA[r.categoriaSlug].push(r);
  });

  window.RecetarioDatos = {
    CATEGORIAS,
    RECETAS,
    obtenerCategoria: (slug) => CATEGORIAS_POR_SLUG[slug] || null,
    obtenerReceta: (id) => RECETAS_POR_ID[id] || null,
    obtenerRecetasPorCategoria: (slug) => RECETAS_POR_CATEGORIA[slug] || []
  };
})();
