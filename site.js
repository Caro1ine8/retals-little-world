
const translations = {
  en: {
    welcome: "WELCOME, BIRTHDAY GIRL",
    subtitle: "your own little birthday adventure",
    open: "OPEN YOUR BIRTHDAY SURPRISE",
    ready: "ARE YOU READY, RETAL?",
    start: "LET'S PLAY!",
    next: "NEXT LEVEL",
    back: "BACK",
    stages: [
      "THE ENTRANCE",
      "THE BIRTHDAY ROOM",
      "YOUR OWN LITTLE WORLD",
      "THE SECRET GARDEN",
      "THE THREE CHALLENGES",
      "THE LITTLE PAUSE",
      "THE FINAL SURPRISE"
    ]
  },
  ar: {
    welcome: "أهلًا بكِ يا صاحبة عيد الميلاد",
    subtitle: "مغامرتك الصغيرة الخاصة بعيد ميلادك",
    open: "افتحي مفاجأة عيد ميلادك",
    ready: "هل أنتِ مستعدة يا ريتال؟",
    start: "لنبدأ!",
    next: "المرحلة التالية",
    back: "رجوع",
    stages: [
      "البداية",
      "غرفة عيد الميلاد",
      "عالمك الخاص",
      "الحديقة السرية",
      "التحديات الثلاثة",
      "استراحة صغيرة",
      "المفاجأة الأخيرة"
    ]
  }
};

let language = localStorage.getItem("retal-language");
let stage = 1;

const $ = id => document.getElementById(id);

function chooseLanguage(lang) {
  language = lang;
  localStorage.setItem("retal-language", lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  if ($("language-screen")) $("language-screen").style.display = "none";
  if ($("cover")) $("cover").style.display = "flex";

  updateCover();
}

function updateCover() {
  const t = translations[language || "en"];

  if ($("welcome-title")) $("welcome-title").textContent = t.welcome;
  if ($("welcome-subtitle")) $("welcome-subtitle").textContent = t.subtitle;
  if ($("open-surprise")) $("open-surprise").textContent = t.open;
  if ($("ready-text")) $("ready-text").textContent = t.ready;
  if ($("start-button")) $("start-button").textContent = t.start;
}

function startGame() {
  stage = 2;
  renderStage();
}

function renderStage() {
  const t = translations[language || "en"];

  if ($("cover")) $("cover").style.display = "none";
  if ($("hud")) $("hud").style.display = "flex";

  if ($("stage-title")) {
    $("stage-title").textContent = t.stages[stage - 1];
  }

  if ($("progress")) {
    $("progress").style.width = `${(stage / 7) * 100}%`;
  }

  if ($("scene")) {
    $("scene").innerHTML = `
      <div class="stage-content">
        <h1>${t.stages[stage - 1]}</h1>
        <p>${language === "ar" ? "استمتعي بمغامرتك!" : "Enjoy your adventure!"}</p>
        <div class="stage-number">${stage} / 7</div>
        ${stage > 2 ? `<button id="back-stage">${t.back}</button>` : ""}
        <button id="next-stage">${t.next}</button>
      </div>
    `;

    $("next-stage").addEventListener("click", nextStage);

    if ($("back-stage")) {
      $("back-stage").addEventListener("click", previousStage);
    }
  }
}

function nextStage() {
  if (stage < 7) {
    stage++;
    renderStage();
  } else {
    stage = 2;
    renderStage();
  }
}

function previousStage() {
  if (stage > 2) {
    stage--;
    renderStage();
  }
}

function changeLanguage() {
  language = language === "ar" ? "en" : "ar";
  localStorage.setItem("retal-language", language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  if (stage === 1) {
    updateCover();
  } else {
    renderStage();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const arabicButton = $("arabic-button");
  const englishButton = $("english-button");

  if (arabicButton) {
    arabicButton.addEventListener("click", () => chooseLanguage("ar"));
  }

  if (englishButton) {
    englishButton.addEventListener("click", () => chooseLanguage("en"));
  }

  if ($("start-button")) {
    $("start-button").addEventListener("click", startGame);
  }

  if (language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    if ($("language-screen")) $("language-screen").style.display = "none";
    if ($("cover")) $("cover").style.display = "flex";

    updateCover();
  } else {
    if ($("language-screen")) $("language-screen").style.display = "flex";
    if ($("cover")) $("cover").style.display = "none";
  }
});
