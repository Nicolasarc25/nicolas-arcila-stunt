/*
  DATOS DEL PORTAFOLIO — un solo sitio para todo.
  La portada, la timeline y el CV leen de aquí.
  Para cambiar algo, edita este archivo. Si un dato está vacío ("" o null), no se muestra.
*/
window.PROFILE = {
  name: "Nicolas Arcila",
  roleEs: "Stunt Performer · Fight Choreographer",
  roleEn: "Stunt Performer · Fight Choreographer",
  baseEs: "Barcelona, España",
  baseEn: "Barcelona, Spain",

  contact: {
    email: "Nico251001@outlook.com",
    whatsapp: "",           // Ej.: "34600111222" (con prefijo de país, sin + ni espacios)
    imdb: "https://www.imdb.com/name/nm13020055/",
    instagram: "https://www.instagram.com/nicolasarc25/",
    cv: { es: "assets/nicolas-arcila-cv-es.pdf", en: "assets/nicolas-arcila-cv-en.pdf" }
  },

  // Reel: pega aquí el ID de YouTube (lo que va después de "v=") o el enlace de Vimeo.
  reel: { youtubeId: "", vimeoId: "" },
  // Clips cortos por habilidad (opcional): { es: "Pelea", en: "Fight", youtubeId: "..." }
  clips: [],

  // Ficha rápida. Lo que esté vacío no aparece.
  stats: [
    { es: "Estatura", en: "Height", value: "1.74 m" },
    { es: "Peso", en: "Weight", value: "" },
    { es: "Calzado", en: "Shoe", value: "42 EU" },
    { es: "Talla camiseta", en: "Shirt", value: "" },
    { es: "Talla pantalón", en: "Pants", value: "" },
    { es: "Pelo", en: "Hair", value: "" },
    { es: "Ojos", en: "Eyes", value: "" },
    { es: "Edad en pantalla", en: "Playing age", value: "" },
    { es: "Idiomas", en: "Languages", value: "ES · EN" },
    { es: "Carnés", en: "Licences", value: "" },
    { es: "Permiso de trabajo", en: "Work permit", valueEs: "En regla", valueEn: "Valid" }
  ],
  measures: [
    { es: "Cabeza", en: "Head", value: "57 cm" },
    { es: "Cuello", en: "Neck", value: "37.5 cm" },
    { es: "Pecho", en: "Chest", value: "97 cm" },
    { es: "Bíceps", en: "Biceps", value: "32 cm" },
    { es: "Cintura", en: "Waist", value: "82 cm" },
    { es: "Muslo", en: "Thigh", value: "48 cm" }
  ],

  // level: "" | "Avanzado" ... (déjalo vacío si no quieres mostrar nivel)
  skills: [
    { es: "Combate y coreografía de pelea", en: "Fight & fight choreography", dEs: "Cuerpo a cuerpo, armas de utilería, precisión para cámara", dEn: "Hand-to-hand, prop weapons, camera-ready precision", levelEs: "", levelEn: "" },
    { es: "Caídas e impactos", en: "Falls & impacts", dEs: "Caídas controladas, escaleras, saltos, parkour", dEn: "Controlled falls, stairs, jumps, parkour", levelEs: "", levelEn: "" },
    { es: "Rigging y cables", en: "Rigging & wire work", dEs: "Trabajo aéreo asistido con cables", dEn: "Wire-assisted aerial work", levelEs: "", levelEn: "" },
    { es: "Acción en vehículos", en: "Vehicle action", dEs: "Escenas dentro y alrededor de vehículos", dEn: "Scenes in and around vehicles", levelEs: "", levelEn: "" },
    { es: "Moto", en: "Motorcycle", dEs: "Stunts en motocicleta", dEn: "Motorcycle stunts", levelEs: "", levelEn: "" },
    { es: "Agua", en: "Water", dEs: "Acción en agua y entornos húmedos", dEn: "Action in water and wet environments", levelEs: "", levelEn: "" },
    { es: "Fuego", en: "Fire", dEs: "Bajo supervisión especializada", dEn: "Under specialist supervision", levelEs: "", levelEn: "" },
    { es: "Seguridad en set", en: "On-set safety", dEs: "Protocolos y trabajo con coordinadores", dEn: "Protocols and work with coordinators", levelEs: "", levelEn: "" }
  ],

  /*
    CRÉDITOS. featured: true = sale en la portada y en el CV.
    coordinator: nombre del coordinador de stunts (si lo pones, se muestra).
  */
  credits: [
    { id: "sound-of-freedom", yearStart: 2023, yearEnd: 2023, type: "film", featured: true,
      title: "Sound of Freedom", platformEs: "Angel Studios", platformEn: "Angel Studios", episodes: 0, coordination: false,
      roleEs: "Stunts", roleEn: "Stunts", coordinator: "",
      descEs: "Acción física en largometraje internacional.", descEn: "Physical action for an international feature.",
      source: "https://www.imdb.com/title/tt7599146/fullcredits/" },
    { id: "echo-3", yearStart: 2022, yearEnd: 2023, type: "series", featured: true,
      title: "Echo 3", platformEs: "Apple TV+", platformEn: "Apple TV+", episodes: 10, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Los 10 episodios de la miniserie.", descEn: "All 10 episodes of the limited series.",
      source: "https://www.imdb.com/title/tt12762512/fullcredits/" },
    { id: "reina-del-sur", yearStart: 2022, yearEnd: 2023, type: "series", featured: true,
      title: "La Reina del Sur", platformEs: "Telemundo", platformEn: "Telemundo", episodes: 15, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "15 episodios entre 2022 y 2023.", descEn: "15 episodes across 2022 and 2023.",
      source: "https://www.imdb.com/title/tt1704637/fullcredits/" },
    { id: "el-olvido", yearStart: 2020, yearEnd: 2020, type: "film", featured: false,
      title: "El olvido que seremos", platformEs: "Largometraje", platformEn: "Feature film (Memories of My Father)", episodes: 0, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Equipo de stunts del largometraje.", descEn: "Stunt team on the feature.",
      source: "https://www.imdb.com/title/tt11385336/fullcredits/" },
    { id: "jack-ryan", yearStart: 2019, yearEnd: 2019, type: "series", featured: true,
      title: "Jack Ryan", platformEs: "Prime Video · T2", platformEn: "Prime Video · S2", episodes: 0, coordination: false,
      roleEs: "Stunts", roleEn: "Stunts", coordinator: "",
      descEs: "Combate e impactos en localizaciones reales.", descEn: "Fights and impacts on real locations.",
      source: "https://www.imdb.com/name/nm13020055/" },
    { id: "al-son", yearStart: 2019, yearEnd: 2019, type: "film", featured: true,
      title: "Al son que me toquen bailo", platformEs: "Largometraje", platformEn: "Feature film", episodes: 0, coordination: true,
      roleEs: "Coordinador de stunts", roleEn: "Stunt Coordinator", coordinator: "",
      descEs: "Diseño y coordinación de la acción y la seguridad en set.", descEn: "Designed and coordinated the action and on-set safety.",
      source: "https://www.imdb.com/title/tt12043600/fullcredits/" },
    { id: "gemini-man", yearStart: 2019, yearEnd: 2019, type: "film", featured: true,
      title: "Gemini Man", platformEs: "Paramount Pictures", platformEn: "Paramount Pictures", episodes: 0, coordination: false,
      roleEs: "Stunts", roleEn: "Stunts", coordinator: "",
      descEs: "Combate con timing preciso para VFX.", descEn: "Fight work with VFX-grade timing.",
      source: "https://www.imdb.com/title/tt1025100/fullcredits/" },
    { id: "triple-frontier", yearStart: 2019, yearEnd: 2019, type: "film", featured: true,
      title: "Triple Frontier", platformEs: "Netflix", platformEn: "Netflix", episodes: 0, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Acción táctica en exteriores.", descEn: "Tactical action in exteriors.",
      source: "https://www.imdb.com/title/tt1488606/fullcredits/" },
    { id: "distrito-salvaje", yearStart: 2018, yearEnd: 2019, type: "series", featured: false,
      title: "Distrito Salvaje", platformEs: "Netflix · T1–T2", platformEn: "Netflix · S1–S2", episodes: 0, coordination: false,
      roleEs: "Stunts", roleEn: "Stunts", coordinator: "",
      descEs: "Secuencias de acción para serie original de Netflix.", descEn: "Action sequences for a Netflix original series.",
      source: "https://www.imdb.com/name/nm13020055/" },
    { id: "mile-22", yearStart: 2018, yearEnd: 2018, type: "film", featured: false,
      title: "Mile 22", platformEs: "STX Entertainment", platformEn: "STX Entertainment", episodes: 0, coordination: false,
      roleEs: "Stunts · Equipo Colombia", roleEn: "Stunts · Colombian crew", coordinator: "",
      descEs: "Acción de alta intensidad para largometraje.", descEn: "High-intensity action for a feature.",
      source: "https://www.imdb.com/title/tt4560436/fullcredits/" },
    { id: "los-fierros", yearStart: 2018, yearEnd: 2018, type: "film", featured: false,
      title: "Los Fierros", platformEs: "Largometraje", platformEn: "Feature film", episodes: 0, coordination: true,
      roleEs: "Asistente de coordinación · Stunts", roleEn: "Assistant Stunt Coordinator · Stunts", coordinator: "",
      descEs: "Asistencia de coordinación y performance.", descEn: "Assistant coordination and performance.",
      source: "https://www.imdb.com/title/tt9853632/fullcredits/" },
    { id: "el-chapo", yearStart: 2017, yearEnd: 2018, type: "series", featured: false,
      title: "El Chapo", platformEs: "Netflix · Univision · T1–T3", platformEn: "Netflix · Univision · S1–S3", episodes: 0, coordination: false,
      roleEs: "Stunts", roleEn: "Stunts", coordinator: "",
      descEs: "Combate, caídas e impactos para televisión.", descEn: "Fights, falls and impacts for TV.",
      source: "https://www.imdb.com/name/nm13020055/" },
    { id: "loving-pablo", yearStart: 2017, yearEnd: 2017, type: "film", featured: false,
      title: "Loving Pablo", platformEs: "Largometraje", platformEn: "Feature film", episodes: 0, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Acción y combate en largometraje internacional.", descEn: "Action and fights on an international feature.",
      source: "https://www.imdb.com/title/tt4682788/fullcredits/" },
    { id: "doble", yearStart: 2017, yearEnd: 2017, type: "film", featured: false,
      title: "Doble", platformEs: "Largometraje", platformEn: "Feature film", episodes: 0, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Equipo de stunts del largometraje.", descEn: "Stunt team on the feature.",
      source: "https://www.imdb.com/title/tt6324302/fullcredits/" },
    { id: "malcriados", yearStart: 2016, yearEnd: 2016, type: "film", featured: false,
      title: "Malcriados", platformEs: "Largometraje", platformEn: "Feature film", episodes: 0, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "Performance y utility stunts.", descEn: "Performance and utility stunts.",
      source: "https://www.imdb.com/title/tt5058148/fullcredits/" },
    { id: "narcos", yearStart: 2015, yearEnd: 2017, type: "series", featured: true,
      title: "Narcos", platformEs: "Netflix · T2–T3", platformEn: "Netflix · S2–S3", episodes: 21, coordination: false,
      roleEs: "Performer & Utility Stunts", roleEn: "Performer & Utility Stunts", coordinator: "",
      descEs: "21 episodios: combate, caídas, rigging y acción en vehículos.", descEn: "21 episodes: fights, falls, rigging and vehicle action.",
      source: "https://www.imdb.com/title/tt2707408/fullcredits/" }
  ]
};

/* Idioma: ?lang=es / ?lang=en manda; si no, el del navegador (español → ES, resto → EN). */
window.pickLang = function () {
  var q = new URLSearchParams(location.search).get("lang");
  if (q === "es" || q === "en") return q;
  try { var saved = localStorage.getItem("na-lang"); if (saved === "es" || saved === "en") return saved; } catch (e) {}
  return (navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
};
window.saveLang = function (lang) {
  try { localStorage.setItem("na-lang", lang); } catch (e) {}
  var url = new URL(location.href); url.searchParams.set("lang", lang);
  history.replaceState({}, "", url);
};
