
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
    screeningCastNames:"Vincent Cassel, Hubert Koundé, Saïd Taghmaoui, Abdel Ahmed Ghili, Solo Dicko...",
    screeningGenre:"Género:",
    screeningGenreName:"Drama",
    screeningDuration:"Duración:",
    screeningDurationNumber:"98 min.",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Tres jóvenes amigos —Vinz, Hubert y Saïd— pasan un día en los suburbios de París tras una noche de disturbios provocados por la brutalidad policial. En una ciudad marcada por la tensión social, la violencia y la discriminación, los tres recorren las calles mientras intentan encontrar su lugar en una sociedad que parece haberlos condenado de antemano. Una historia sobre la marginalidad, la desigualdad y el círculo de violencia.",
    /////////
    trailer: "TRAILER ↗",
    aboutDescription:
      "Somos un cineclub independiente de Barakaldo. Creemos en el cine como espacio de encuentro, reflexión y cultura.",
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
    screeningCastNames:"Vincent Cassel, Hubert Koundé, Saïd Taghmaoui, Abdel Ahmed Ghili, Solo Dicko...",
    screeningGenre:"Genero:",
    screeningGenreName:"Drama",
    screeningDuration:"Iraupena:",
    screeningDurationNumber:"98 min.",
    screeningSinopsis:"Sinopsis:",
    screeningSinopsisName:"Hiru lagun gazte —Vinz, Hubert eta Saïd— Parisko auzo periferikoetan bizi dira, poliziaren gehiegikeriek eragindako istiluen gau baten ondoren. Gizarte-tentsioak, indarkeriak eta diskriminazioak markatutako hirian, hirurak kaleetan barrena ibiliko dira, baztertuta sentitzen diren gizarte batean beren lekua aurkitu nahian. Marjinazioari, desberdintasunari eta indarkeriaren gurpil zoroari buruzko istorioa.",
    /////////
    trailer: "TRAILER ↗",
    aboutDescription:
      "Barakaldoko zinema-klub independentea gara. Zinema topagune, hausnarketarako eta kulturarako espazio gisa ulertzen dugu.",
    contact: "KONTAKTUA ↗",
  },
};

function changeLanguage(language) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = translations[language][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  document.documentElement.lang = language;

  document.querySelectorAll(".lang-btn").forEach((button) => {
    const isActive = button.dataset.lang === language;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });

  localStorage.setItem("preferredLanguage", language);
}

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => {
    changeLanguage(button.dataset.lang);
  });
});

const savedLanguage = localStorage.getItem("preferredLanguage") || "es";

changeLanguage(savedLanguage);
