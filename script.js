
const translations = {
  es: {
    navProgram: "Programación",
    navArchive: "Archivo",
    navAbout: "Club",
    navTakePart: "Participa",
    heroButton: "RESERVA YA TU ENTRADA",
    nextTag: "PRÓXIMA SESIÓN",
    /////////
    movieTitle: "LA HAINE",
    screeningTitle: "Título original:",
    screeningTitleName: "La Haine (Hate)",
    screeningYear: "Año:",
    screeningYearNumber: "1995",
    screeningCountry: "País:",
    screeningCountryName:"Francia",
    screeningDirector:"Dirección:",
    screeningDirectorName:"Mathieu Kassovitz",
    screeningWriter:"Guión:",
    screeningWriterName:"Mathieu Kassovitz",
    screeningCast:"Reparto:",
    screeningCastNames:"Vincent Cassel, Hubert Koundé, Saïd Taghmaoui...",
    screeningGenre:"Género:",
    screeningGenreName:"Drama",
    screeningDuration:"Duración:",
    screeningDurationNumber:"98 min.",
    screeningPlace:"Lugar:",
    screeningPlaceName:"C.C. Clara Campoamor",
    screeningTime:"Fecha y hora:",
    screeningTimeNumber:"19 de enero - 18:30",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Tres jóvenes amigos —Vinz, Hubert y Saïd— pasan un día en los suburbios de París tras una noche de disturbios provocados por la brutalidad policial. En una ciudad marcada por la tensión social, la violencia y la discriminación, los tres recorren las calles mientras intentan encontrar su lugar en una sociedad que parece haberlos condenado de antemano. Una historia sobre la marginalidad, la desigualdad y el círculo de violencia.",
    readMore: "Leer más",
    readLess: "Leer menos",
    /////////
    trailer: "TRAILER ↗",
    tickets: "ENTRADAS ↗",
    aboutDescription01:"Somos una iniciativa de cine comunitario nacida en los barrios de Barakaldo.",
    aboutDescription02:"Buscamos crear espacios de encuentro a través de una programación cuidada que apuesta por el cine de culto, independiente y de autor, así como de cinematografías menos representadas, poniendo el foco en la diversidad cultural, de género y lingüística.",
    aboutDescription03:"Queremos hacer del cine una experiencia colectiva, accesible e inclusiva. Por ello, más allá de proyecciones, promovemos encuentros y actividades que fomentan la creación y la participación activa del vecindario en la vida cultural del municipio.",
    aboutDescription04:"Asimismo, tenemos como objetivo impulsar el talento local, dar visibilidad a cineastas emergentes y establecer vínculos con otras asociaciones y entidades culturales, contribuyendo al fortalecimiento del tejido social de Barakaldo y su entorno.",
    aboutDescription05:"Creemos en el cine como una herramienta para explorar otras realidades, generar conversaciones y construir comunidad.",
    aboutDescription06:"xoxoxo Cineclub Barakaldo",
    contact: "CONTACTO ↗",
  },

  eu: {
    navProgram: "Egitaraua",
    navArchive: "Artxiboa",
    navAbout: "Kluba",
    navTakePart: "Parte hartu",
    heroButton: "ERRESERBATU ZURE SARRERA",
    nextTag: "HURRENGO SAIOA",
    /////////
    movieTitle: "LA HAINE",
    screeningTitle: "Izenburua:",
    screeningTitleName: "La Haine (Hate)",
    screeningYear: "Urtea:",
    screeningYearNumber: "1995",
    screeningCountry: "Herrialdea:",
    screeningCountryName:"Frantzia",
    screeningDirector:"Zuzenbidea:",
    screeningDirectorName:"Mathieu Kassovitz",
    screeningWriter:"Gidoia:",
    screeningWriterName:"Mathieu Kassovitz",
    screeningCast:"Aktoreen zerrenda:",
    screeningCastNames:"Vincent Cassel, Hubert Koundé, Saïd Taghmaoui...",
    screeningGenre:"Genero:",
    screeningGenreName:"Drama",
    screeningDuration:"Iraupena:",
    screeningDurationNumber:"98 min.",
    screeningPlace:"Lekua",
    screeningPlaceName:"C.C. Clara Campoamor",
    screeningTime:"Data eta ordua",
    screeningTimeNumber:"Urtarrilak 19 - 18:30",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Hiru lagun gazte —Vinz, Hubert eta Saïd— Parisko auzo periferikoetan bizi dira, poliziaren gehiegikeriek eragindako istiluen gau baten ondoren. Gizarte-tentsioak, indarkeriak eta diskriminazioak markatutako hirian, hirurak kaleetan barrena ibiliko dira, baztertuta sentitzen diren gizarte batean beren lekua aurkitu nahian. Marjinazioari, desberdintasunari eta indarkeriaren gurpil zoroari buruzko istorioa.",
    readMore: "Gehiago irakurri",
    readLess: "Gutxiago irakurri",
    /////////
    trailer: "TRAILERRA ↗",
    tickets: "SARRERAK ↗",
    aboutDescription01:"Barakaldoko auzoetan jaiotako zinema komunitarioko ekimen bat gara",
    aboutDescription02:"Topaguneak sortu nahi ditugu programazio zaindu baten bidez, kultuzko zinemaren, zinema independentearen eta egile-zinemaren alde egiten duena, bai eta hain ordezkatuta ez dauden zinematografien alde ere, fokua kultura-, genero- eta hizkuntza-aniztasunean jarriz.",
    aboutDescription03:"Zinema esperientzia kolektibo, irisgarri eta inklusibo bihurtu nahi dugu. Horregatik, proiekzioez gain, udalerriko kultura-bizitzan auzotarren sorkuntza eta parte-hartze aktiboa sustatzen duten topaketak eta jarduerak sustatzen ditugu.",
    aboutDescription04:"Era berean, tokiko talentua bultzatzea, sortzen ari diren zinemagileei ikusgarritasuna ematea eta beste kultur elkarte eta erakunde batzuekin loturak ezartzea dugu helburu, Barakaldoko eta inguruko gizarte-ehuna indartzen lagunduz.",
    aboutDescription05:"Zinea beste errealitate batzuk aztertzeko, elkarrizketak sortzeko eta komunitatea eraikitzeko tresna gisa sinesten dugu.",
    aboutDescription06:"xoxoxo Cineclub Barakaldo",
    contact: "KONTAKTUA ↗",
  },
};


// CAMBIO DE IDIOMA

function changeLanguage(language) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = translations[language][key];

    if (translation !== undefined) {
      element.textContent = translation;
    }
  });

  document.documentElement.lang = language;

  updateLanguageButtons(language);

  localStorage.setItem("preferredLanguage", language);
}

function updateLanguageButtons(language) {
  document.querySelectorAll(".lang-btn").forEach((button) => {
    const isActive = button.dataset.lang === language;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });
}

function initLanguage() {
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
      changeLanguage(button.dataset.lang);
    });
  });

  const savedLanguage = localStorage.getItem("preferredLanguage") || "es";

  changeLanguage(savedLanguage);
}


// LEER MÁS / LEER MENOS

function toggleSynopsis(button) {
  const synopsis = button.closest(".screening__synopsis");
  const isExpanded = synopsis.classList.toggle("is-expanded");

  button.dataset.i18n = isExpanded ? "readLess" : "readMore";

  const language = document.documentElement.lang;
  button.textContent = translations[language][button.dataset.i18n];
}

function initReadMore() {
  document.querySelectorAll(".screening__read-more").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSynopsis(button);
    });
  });
}


// INICIALIZACIÓN

function init() {
  initLanguage();
  initReadMore();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// Parallax effect on scroll

const floatingSections = document.querySelectorAll(
  ".screening, .about"
);

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const scrollingDown = currentScrollY > lastScrollY;

  floatingSections.forEach((section) => {
    const rect = section.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      section.classList.add("is-visible");

      if (!scrollingDown) {
        section.classList.add("scrolling-up");
      } else {
        section.classList.remove("scrolling-up");
      }
    } else {
      section.classList.remove("is-visible");
      section.classList.remove("scrolling-up");
    }
  });

  lastScrollY = currentScrollY;
}, { passive: true });