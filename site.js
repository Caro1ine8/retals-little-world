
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

let language = localStorage.getItem("retal-language") || null;
let stage = 1;

const $ = id => document.getElementById(id);

function chooseLanguage(lang) {
  language = lang;
  localStorage.setItem("retal-language", lang);

  const screen = $("language-screen");
  if (screen) screen.style.display = "none";

  const cover = $("cover");
  if (cover) cover.style.display = "flex";

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  updateCover();
}

function updateCover() {
  const t = translations[language || "en"];

  const welcome = $("welcome-title");
  const subtitle = $("welcome-subtitle");
  const open = $("open-surprise");
  const ready = $("ready-text");
  const start = $("start-button");

  if (welcome) welcome.textContent = t.welcome;
  if (subtitle) subtitle.textContent = t.subtitle;
  if (open) open.textContent = t.open;
  if (ready) ready.textContent = t.ready;
  if (start) start.textContent = t.start;
}

function startGame() {
  stage = 2;
  renderStage();
}

function renderStage() {
  const t = translations[language || "en"];

  const cover = $("cover");
  const scene = $("scene");
  const hud = $("hud");

  if (cover) cover.style.display = "none";
  if (hud) hud.style.display = "flex";

  if (scene) {
    scene.innerHTML = `
      <div class="stage-content">
        <h1>${t.stages[stage - 1]}</h1>
        <p>${language === "ar" ? "استمتعي بمغامرتك!" : "Enjoy your adventure!"}</p>
        <div class="stage-number">${stage} / 7</div>
        <button id="next-stage">${t.next}</button>
        ${stage > 2 ? `<button id="back-stage">${t.back}</button>` : ""}
      </div>
    `;

    $("next-stage").addEventListener("click", nextStage);

    const back = $("back-stage");
    if (back) back.addEventListener("click", previousStage);
  }

  const progress = $("progress");
  if (progress) progress.style.width = `${(stage / 7) * 100}%`;

  const stageTitle = $("stage-title");
  if (stageTitle) stageTitle.textContent = t.stages[stage - 1];
}

function nextStage() {
  if (stage < 7) {
    stage++;
    renderStage();
  } else {
    stage = 1;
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
  const next = language === "ar" ? "en" : "ar";
  language = next;
  localStorage.setItem("retal-language", next);

  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";

  if (stage === 1) updateCover();
  else renderStage();
}

document.addEventListener("DOMContentLoaded", () => {
  const arabic = $("arabic-button");
  const english = $("english-button");

  if (arabic) arabic.addEventListener("click", () => chooseLanguage("ar"));
  if (english) english.addEventListener("click", () => chooseLanguage("en"));

  const start = $("start-button");
  if (start) start.addEventListener("click", startGame);

  if (language) {
    const screen = $("language-screen");
    if (screen) screen.style.display = "none";

    const cover = $("cover");
    if (cover) cover.style.display = "flex";

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    updateCover();
  } else {
    const screen = $("language-screen");
    if (screen) screen.style.display = "flex";
  }
});
