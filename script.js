if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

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
    screeningInfo: "19 ENE · 18:30 · C.C. Clara Campoamor",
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
    screeningDurationNumber:"98 mins",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Tres jóvenes amigos —Vinz, Hubert y Saïd— pasan un día en los suburbios de París tras una noche de disturbios provocados por la brutalidad policial. En una ciudad marcada por la tensión social, la violencia y la discriminación, los tres recorren las calles mientras intentan encontrar su lugar en una sociedad que parece haberlos condenado de antemano. Una historia sobre la marginalidad, la desigualdad y el círculo de violencia.",
    readMore: "Leer más",
    readLess: "Leer menos",
    /////////
    trailer: "TRAILER",
    tickets: "ENTRADAS",
    aboutDescription01:"Somos una iniciativa de cine comunitario nacida en los barrios de Barakaldo.",
    aboutDescription02:"Buscamos crear espacios de encuentro a través de una programación cuidada que apuesta por el cine de culto, independiente y de autor, así como de cinematografías menos representadas, poniendo el foco en la diversidad cultural, de género y lingüística.",
    aboutDescription03:"Queremos hacer del cine una experiencia colectiva, accesible e inclusiva. Por ello, más allá de proyecciones, promovemos encuentros y actividades que fomentan la creación y la participación activa del vecindario en la vida cultural del municipio.",
    aboutDescription04:"Asimismo, tenemos como objetivo impulsar el talento local, dar visibilidad a cineastas emergentes y establecer vínculos con otras asociaciones y entidades culturales, con el fin de contribuir al fortalecimiento del tejido social de Barakaldo y su entorno.",
    aboutDescription05:"Creemos en el cine como una herramienta para explorar otras realidades, generar conversaciones y construir comunidad.",
    aboutDescription06:"xoxoxo Cineclub Barakaldo",
    contact: "CONTACTO",
  },

  eu: {
    navProgram: "Egitaraua",
    navArchive: "Artxiboa",
    navAbout: "Klub",
    navTakePart: "Parte hartu",
    heroButton: "GORDE ZURE SARRERA",
    nextTag: "HURRENGO SAIOA",
    /////////
    movieTitle: "LA HAINE",
    screeningInfo: "URT 19 · 18:30 · C.C. Clara Campoamor",
    screeningTitle: "Jatorrizko izenburua:",
    screeningTitleName: "La Haine (Hate)",
    screeningYear: "Urtea:",
    screeningYearNumber: "1995",
    screeningCountry: "Herrialdea:",
    screeningCountryName:"Frantzia",
    screeningDirector:"Zuzendaritza:",
    screeningDirectorName:"Mathieu Kassovitz",
    screeningWriter:"Gidoia:",
    screeningWriterName:"Mathieu Kassovitz",
    screeningCast:"Aktoreen zerrenda:",
    screeningCastNames:"Vincent Cassel, Hubert Koundé, Saïd Taghmaoui...",
    screeningGenre:"Generoa:",
    screeningGenreName:"Drama",
    screeningDuration:"Iraupena:",
    screeningDurationNumber:"98 mins",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Hiru lagun gazte — Vinz, Hubert eta Saïd — egun bat igarotzen ari dira Parisko aldirietan, poliziaren basakeriak eragindako istilu-gau baten ondoren. Tentsio sozialak, indarkeriak eta diskriminazioak markatutako hiri batean, hirurak kalez kale ibiltzen dira, aldez aurretik kondenatu bide dituen gizarte batean beren lekua aurkitzen saiatzen diren bitartean. Marjinalitateari, desberdintasunari eta indarkeriaren zirkuluari buruzko istorioa da.",
    readMore: "Gehiago irakurri",
    readLess: "Gutxiago irakurri",
    /////////
    trailer: "TRAILERRA",
    tickets: "SARRERAK",
    aboutDescription01:"Barakaldoko auzoetan sortutako zinema komunitarioko ekimena da gurea.",
    aboutDescription02:"Kultuzko zinema independentearen eta egile-zinemaren alde egingo duen elkarguneak sortu nahi ditugu, kultura, hizkuntza zein genero aniztasuna erdigunean jarriko duen programazio baten bidez.",
    aboutDescription03:"Esperientzia zinematografikoa kolektiboa, irisgarria eta inklusiboa izatea nahi dugu. Horregatik, proiekzioez gain, herriko ekimen kulturaletan ekarpena egin nahi dugu, parte-hartze aktiboa eta sormena hauspotuko duten topaketa eta jarduerak bultzatuz.",
    aboutDescription04:"Hori horrela, tokian tokiko talentuak sustatu nahi ditugu, zinemagile berriei ikusgarritasuna eman eta inguruko elkarte zein erakunde kulturalekin elkarlana zabaldu nahi dugu, bide horretan Barakaldoko eta inguruko saretze sozialaren indartzean ekarpena egiteko.",
    aboutDescription05:"Zinema errealitate desberdinak esploratzeko, elkarrizketak sortzeko eta komunitatea eraikitzeko tresna gisa ulertzen dugu.",
    aboutDescription06:"xoxoxo Cineclub Barakaldo",
    contact: "KONTAKTUA",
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



// PARALLAX EFFECT

const floatingSections = document.querySelectorAll(
  ".screening, .about"
);

function updateParallax() {
  floatingSections.forEach((section) => {
    const rect = section.getBoundingClientRect();

    const isScreening = section.classList.contains("screening");

    const speed = isScreening ? 0.11 : 0.07;
    const maxMovement = isScreening ? 50 : 30;

    const progress = Math.max(
      0,
      window.innerHeight - rect.top
    );

    const movement = Math.min(
      progress * speed,
      maxMovement
    );

    const target = section.querySelector(
      isScreening ? ".screening__content" : ".about__content"
    );

    if (target) {
      target.style.setProperty(
        "--parallax-y",
        `${-movement}px`
      );
    }
  });
}

let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateParallax();
        ticking = false;
      });

      ticking = true;
    }
  },
  { passive: true }
);

window.addEventListener("resize", updateParallax);

updateParallax();