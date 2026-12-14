
const $ = (id) => document.getElementById(id);

const translations = {
  en: {
    ready: "ARE YOU READY, RETAL?",
    play: "LET'S PLAY!",
    welcome: "WELCOME, BIRTHDAY GIRL",
    intro: "your own little birthday adventure",
    open: "OPEN YOUR BIRTHDAY SURPRISE",
    cake: "Tap the cake!",
    garden: "Find the hidden stars!",
    stars: "STARS",
    gifts: "Open all three gifts!",
    challenges: "Choose the correct path",
    pause: "Take a little moment for yourself.",
    continue: "CONTINUE",
    back: "BACK",
    next: "NEXT",
    help: "HELP",
    bag: "BAG",
    restart: "RESTART",
    collected: "You found a star!",
    allStars: "All stars collected!",
    gate: "THE GATE IS OPEN!",
    wrong: "Not quite! Try again.",
    completed: "LEVEL COMPLETED!",
    openLetter: "OPEN THE LETTER",
    letter: "A LITTLE LETTER FOR YOU",
    replay: "PLAY AGAIN",
    map: "THE MAGIC MAP",
    potion: "THE LUCKY POTION",
    key: "THE SECRET KEY",
    tools: "All tools collected!",
    hint: "Look for the sparkling details!",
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
    ready: "هل أنتِ مستعدة يا ريتال؟",
    play: "لنبدأ!",
    welcome: "أهلًا بكِ يا صاحبة العيد",
    intro: "مغامرتك الصغيرة الخاصة بعيد ميلادك",
    open: "افتحي مفاجأة عيد ميلادك",
    cake: "اضغطي على الكعكة!",
    garden: "اكتشفي النجوم المخفية!",
    stars: "نجوم",
    gifts: "افتحي الهدايا الثلاث!",
    challenges: "اختاري الطريق الصحيح",
    pause: "خذي لحظة صغيرة لنفسك.",
    continue: "متابعة",
    back: "السابق",
    next: "التالي",
    help: "مساعدة",
    bag: "الحقيبة",
    restart: "إعادة",
    collected: "لقد وجدتِ نجمة!",
    allStars: "جمعتِ كل النجوم!",
    gate: "البوابة مفتوحة!",
    wrong: "ليس هذا الاختيار الصحيح، حاولي مرة أخرى.",
    completed: "اكتملت المرحلة!",
    openLetter: "افتحي الرسالة",
    letter: "رسالة صغيرة لكِ",
    replay: "العبي مرة أخرى",
    map: "الخريطة السحرية",
    potion: "الجرعة المحظوظة",
    key: "المفتاح السري",
    tools: "جمعتِ كل الأدوات!",
    hint: "ابحثي عن التفاصيل المتلألئة!",
    stages: [
      "المدخل",
      "غرفة عيد الميلاد",
      "عالمك الخاص",
      "الحديقة السرية",
      "التحديات الثلاثة",
      "استراحة صغيرة",
      "المفاجأة الأخيرة"
    ]
  }
};

let language = localStorage.getItem("retal-language") || "en";
let stage = Number(localStorage.getItem("retal-stage") || 0);
let stars = JSON.parse(localStorage.getItem("retal-stars") || "[]");
let tools = JSON.parse(localStorage.getItem("retal-tools") || "[]");
let cakeDone = localStorage.getItem("retal-cake") === "true";
let challenges = JSON.parse(localStorage.getItem("retal-challenges") || "[]");
let toastTimer;

const stageNames = () => translations[language].stages;

function save() {
  localStorage.setItem("retal-language", language);
  localStorage.setItem("retal-stage", stage);
  localStorage.setItem("retal-stars", JSON.stringify(stars));
  localStorage.setItem("retal-tools", JSON.stringify(tools));
  localStorage.setItem("retal-cake", cakeDone);
  localStorage.setItem("retal-challenges", JSON.stringify(challenges));
}

function chooseLanguage(lang) {
  language = lang;
  save();
  $("language").classList.add("hidden");
  $("game").classList.remove("hidden");
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  render();
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

function button(text, action, primary = false) {
  const btn = document.createElement("button");
  btn.textContent = text;
  if (primary) btn.classList.add("primary");
  btn.addEventListener("click", action);
  return btn;
}

function heading(text, tag = "h2") {
  const el = document.createElement(tag);
  el.textContent = text;
  $("ui").appendChild(el);
  return el;
}

function paragraph(text) {
  const el = document.createElement("p");
  el.textContent = text;
  $("ui").appendChild(el);
  return el;
}

function render() {
  const t = translations[language];
  $("stage-no").textContent = String(stage + 1).padStart(2, "0") + " / 07";
  $("stage-title").textContent = stageNames()[stage];
  $("progress").style.width = ((stage + 1) / 7 * 100) + "%";
  $("bag-count").textContent = tools.length;
  $("back").textContent = t.back;
  $("next").textContent = t.next;
  $("help").textContent = t.help;
  $("bag").firstChild.textContent = t.bag + " ";
  $("restart").textContent = t.restart;
  $("lang").textContent = language === "en" ? "العربية" : "English";

  $("art").innerHTML = "";
  $("ui").innerHTML = "";

  const scenes = [
    entrance,
    birthdayRoom,
    littleWorld,
    secretGarden,
    challengesScene,
    littlePause,
    finalSurprise
  ];

  scenes[stage]();
}

function entrance() {
  const t = translations[language];
  heading(t.welcome, "h1");
  paragraph(t.intro);
  $("ui").appendChild(button(t.open, () => {
    $("ui").innerHTML = "";
    heading(t.ready, "h1");
    $("ui").appendChild(button(t.play, () => goTo(1), true));
  }, true));
}

function birthdayRoom() {
  const t = translations[language];
  heading(t.stages[1], "h1");
  paragraph(t.cake);

  const cake = document.createElement("button");
  cake.className = "cake";
  cake.innerHTML = '<span class="cake-candles">🕯️ 🕯️ 🕯️</span><span class="cake-top">♡</span><span class="cake-middle"></span><span class="cake-bottom"></span>';
  cake.style.cssText = "font-size:65px;background:#f8c8d0;border:5px solid white;border-radius:28px;padding:25px;box-shadow:0 12px 30px #4e2a8422";
  cake.addEventListener("click", () => {
    cakeDone = true;
    save();
    cake.querySelector(".cake-candles").textContent = "✨ ✨ ✨";
    showToast("🎉 " + t.completed);
  });
  $("ui").appendChild(cake);
  $("ui").appendChild(button(t.next, () => {
    if (!cakeDone) return showToast(t.cake);
    goTo(2);
  }, true));
}

function littleWorld() {
  const t = translations[language];
  heading(t.stages[2], "h1");
  paragraph(t.garden);
  paragraph(`${stars.length}/5 ${t.stars}`);

  const characters = document.createElement("div");
  characters.style.cssText = "font-size:60px;display:flex;gap:20px;justify-content:center";
  characters.textContent = "🦄 🌼";
  $("ui").appendChild(characters);

  for (let i = 0; i < 5; i++) {
    if (!stars.includes(i)) {
      $("ui").appendChild(button("✦", () => {
        stars.push(i);
        save();
        showToast(t.collected);
        render();
      }));
    }
  }

  if (stars.length >= 5) {
    heading(t.allStars);
    $("ui").appendChild(button(t.gate, () => goTo(3), true));
  }
}

function secretGarden() {
  const t = translations[language];
  heading(t.stages[3], "h1");
  paragraph(t.gifts);

  const gifts = [
    {name: t.map, color: "#f8c8d0", icon: "🗺️"},
    {name: t.potion, color: "#95d2ec", icon: "🧪"},
    {name: t.key, color: "#cfa8ff", icon: "🗝️"}
  ];

  gifts.forEach((gift, index) => {
    const giftButton = button(gift.icon + " " + gift.name, () => {
      if (!tools.includes(index)) {
        tools.push(index);
        save();
        showToast(gift.name);
        render();
      }
    });
    giftButton.style.background = gift.color;
    $("ui").appendChild(giftButton);
    if (tools.includes(index)) paragraph("✓ " + gift.name);
  });

  if (tools.length === 3) {
    paragraph(t.tools);
    $("ui").appendChild(button(t.next, () => goTo(4), true));
  }
}

function challengesScene() {
  const t = translations[language];
  heading(t.stages[4], "h1");

  const tasks = [
    {label: t.challenges, answer: 1},
    {label: language === "ar" ? "اختاري الزهرة الصحيحة" : "Choose the correct flower", answer: 2},
    {label: language === "ar" ? "اختاري القفل الصحيح" : "Choose the correct lock", answer: 0}
  ];

  tasks.forEach((task, index) => {
    heading(task.label, "h3");
    if (!challenges.includes(index)) {
      const choices = document.createElement("div");
      choices.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
      for (let n = 0; n < 3; n++) {
        choices.appendChild(button(["A", "B", "C"][n], () => {
          if (n === task.answer) {
            challenges.push(index);
            save();
            showToast("✨ " + t.completed);
            render();
          } else {
            showToast(t.wrong);
          }
        }));
      }
      $("ui").appendChild(choices);
    } else {
      paragraph("✓");
    }
  });

  if (challenges.length === 3) {
    heading(t.completed);
    $("ui").appendChild(button(t.next, () => goTo(5), true));
  }
}

function littlePause() {
  const t = translations[language];
  heading(t.stages[5], "h1");
  paragraph(t.pause);
  const butterflies = document.createElement("div");
  butterflies.textContent = "🦋 ✨ 🦋 ✨";
  butterflies.style.fontSize = "42px";
  $("ui").appendChild(butterflies);
  $("ui").appendChild(button(t.continue, () => goTo(6), true));
}

function finalSurprise() {
  const t = translations[language];
  heading(t.stages[6], "h1");
  paragraph(t.letter);
  $("ui").appendChild(button(t.openLetter, () => {
    $("ui").innerHTML = "";
    heading(language === "ar" ? "إلى ريتال" : "Dear Retal", "h1");
    paragraph(language === "ar"
      ? "أتمنى أن يكون عامك الجديد مليئًا بالأيام الجميلة والضحكات واللحظات التي تستحق أن تبقى في الذاكرة. صممت لكِ هذا العالم الصغير بكل محبة، وأتمنى أن يجعلك سعيدة."
      : "I hope your new year is filled with beautiful days, laughter and memories worth keeping. I made this little world for you with love and I hope it makes you smile.");
    const photo = document.createElement("div");
    photo.textContent = "♡ YOUR PHOTO HERE ♡";
    photo.style.cssText = "width:min(75vw,300px);height:220px;display:grid;place-items:center;background:#fff;border:8px solid white;border-radius:20px;box-shadow:0 8px 25px #4e2a8422";
    $("ui").appendChild(photo);
    $("ui").appendChild(button(t.replay, () => {
      if (confirm(language === "ar" ? "هل تريدين البدء من جديد؟" : "Start again?")) {
        localStorage.clear();
        location.reload();
      }
    }, true));
  }, true));
}

function goTo(nextStage) {
  if (nextStage < 0 || nextStage > 6) return;
  stage = nextStage;
  save();
  render();
}

$("back").addEventListener("click", () => goTo(Math.max(0, stage - 1)));
$("next").addEventListener("click", () => {
  if (stage === 0) return showToast(translations[language].ready);
  if (stage < 6) goTo(stage + 1);
});
$("help").addEventListener("click", () => showToast(translations[language].hint));
$("bag").addEventListener("click", () => {
  const t = translations[language];
  const names = [t.map, t.potion, t.key];
  showToast(tools.length ? names.filter((_, i) => tools.includes(i)).join(" • ") : t.bag);
});
$("restart").addEventListener("click", () => {
  if (confirm(language === "ar" ? "هل تريدين إعادة اللعبة من البداية؟" : "Restart the game?")) {
    localStorage.clear();
    location.reload();
  }
});
$("lang").addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  save();
  document.body.dir = language === "ar" ? "rtl" : "ltr";
  render();
});

if (localStorage.getItem("retal-language")) {
  $("language").classList.add("hidden");
  $("game").classList.remove("hidden");
  document.body.dir = language === "ar" ? "rtl" : "ltr";
  render();
}
