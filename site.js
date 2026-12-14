
const languages = {
  en: {
    bag: "BAG", help: "HELP", back: "BACK", next: "NEXT",
    stages: ["THE ENTRANCE", "THE BIRTHDAY ROOM", "YOUR OWN LITTLE WORLD", "THE SECRET GARDEN", "THE THREE CHALLENGES", "THE LITTLE PAUSE", "THE FINAL SURPRISE"],
    titles: ["WELCOME, BIRTHDAY GIRL", "THE BIRTHDAY ROOM", "YOUR OWN LITTLE WORLD", "THE SECRET GARDEN", "THE THREE CHALLENGES", "THE LITTLE PAUSE", "THE FINAL SURPRISE"],
    descriptions: ["Your own little birthday adventure", "Tap the cake!", "Find the hidden stars!", "Choose your surprise!", "Choose the correct answers!", "Take a little moment for yourself.", "A little letter for you"],
    continue: "CONTINUE", completed: "LEVEL COMPLETED!",
    tools: ["THE MAGIC MAP", "THE LUCKY POTION", "THE SECRET KEY"],
    challenges: ["Choose the correct path", "Choose the correct flower", "Choose the correct lock"],
    choices: ["FIRST CHOICE", "SECOND CHOICE", "THIRD CHOICE"],
    retry: "That isn't the right choice. Try again!",
    hints: ["Look for the path with tiny sparkling stars.", "One flower is sparkling.", "One lock has the same symbol as your key."],
    open: "OPEN", letter: "OPEN THE LETTER", again: "PLAY AGAIN",
    stars: "STARS", found: "You found a star!", allStars: "All stars collected!", gate: "THE GATE IS OPEN!",
    gift: "GIFT", pause: "Take a little moment for yourself."
  },
  ar: {
    bag: "الحقيبة", help: "مساعدة", back: "رجوع", next: "التالي",
    stages: ["البداية", "غرفة عيد الميلاد", "عالمك الخاص", "الحديقة السرية", "التحديات الثلاثة", "استراحة صغيرة", "المفاجأة الأخيرة"],
    titles: ["أهلًا بكِ يا صاحبة عيد الميلاد", "غرفة عيد الميلاد", "عالمك الخاص", "الحديقة السرية", "التحديات الثلاثة", "استراحة صغيرة", "المفاجأة الأخيرة"],
    descriptions: ["مغامرتك الصغيرة الخاصة بعيد ميلادك", "اضغطي على الكعكة!", "اكتشفي النجوم المخفية!", "اختاري مفاجأتك!", "اختاري الإجابات الصحيحة!", "خذي لحظة صغيرة لنفسك.", "رسالة صغيرة لكِ"],
    continue: "متابعة", completed: "اكتملت المرحلة!",
    tools: ["الخريطة السحرية", "الجرعة المحظوظة", "المفتاح السري"],
    challenges: ["اختاري الطريق الصحيح", "اختاري الزهرة الصحيحة", "اختاري القفل الصحيح"],
    choices: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث"],
    retry: "ليس هذا الاختيار الصحيح، حاولي مرة أخرى.",
    hints: ["ابحثي عن الطريق الذي تتلألأ عليه النجوم الصغيرة.", "تأملي الأزهار جيدًا؛ إحداها تتلألأ قليلًا.", "أحد الأقفال يحمل الرمز نفسه الموجود على مفتاحك."],
    open: "افتحي", letter: "افتحي الرسالة", again: "العبي مرة أخرى",
    stars: "نجوم", found: "لقد وجدتِ نجمة!", allStars: "جمعتِ كل النجوم!", gate: "البوابة مفتوحة!",
    gift: "هدية", pause: "خذي لحظة صغيرة لنفسك."
  }
};

let lang = localStorage.getItem("retal-language") || "en";
let stage = Number(localStorage.getItem("retal-stage") || 0);
let stars = JSON.parse(localStorage.getItem("retal-stars") || "[]");
let tools = JSON.parse(localStorage.getItem("retal-tools") || "[]");
let completed = JSON.parse(localStorage.getItem("retal-completed") || "[]");
let challenge = 0;

const $ = id => document.getElementById(id);
const tr = () => languages[lang];

function save() {
  localStorage.setItem("retal-language", lang);
  localStorage.setItem("retal-stage", stage);
  localStorage.setItem("retal-stars", JSON.stringify(stars));
  localStorage.setItem("retal-tools", JSON.stringify(tools));
  localStorage.setItem("retal-completed", JSON.stringify(completed));
}

function chooseLanguage(value) {
  lang = value;
  save();
  $("language-screen").classList.remove("active");
  $("cover-screen").classList.add("active");
  updateCover();
}

function updateCover() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
}

function toggleLanguage() {
  lang = lang === "en" ? "ar" : "en";
  save();
  updateCover();
  render();
}

function startGame() {
  $("cover-screen").classList.remove("active");
  $("hud").classList.remove("hidden");
  $("game-screen").classList.remove("hidden");
  $("game-footer").classList.remove("hidden");
  render();
}

function updateHUD() {
  $("stage-number").textContent = `${stage + 1} / 7`;
  $("stage-name").textContent = tr().stages[stage];
  $("progress-fill").style.width = `${((stage + 1) / 7) * 100}%`;
  $("bag-button").textContent = tr().bag;
  $("hint-button").textContent = tr().help;
  $("back-button").textContent = tr().back;
  $("next-button").textContent = tr().next;
  $("language-button").textContent = "AR / EN";
  $("inventory-items").innerHTML = tools.map(i => `<span>${tr().tools[i]}</span>`).join("");
}

function button(text, action) {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = action;
  return b;
}

function render() {
  updateHUD();
  const scene = $("scene");
  scene.innerHTML = "";

  const title = document.createElement("h1");
  title.textContent = tr().titles[stage];
  scene.appendChild(title);

  const description = document.createElement("p");
  description.textContent = tr().descriptions[stage];
  scene.appendChild(description);

  if (stage === 0) entrance(scene);
  if (stage === 1) birthday(scene);
  if (stage === 2) world(scene);
  if (stage === 3) garden(scene);
  if (stage === 4) challenges(scene);
  if (stage === 5) pause(scene);
  if (stage === 6) finalStage(scene);

  $("next-button").disabled = stage === 6;
}

function entrance(scene) {
  scene.appendChild(button(tr().continue, () => goTo(1)));
}

function birthday(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  card.innerHTML = `<h2>${lang === "ar" ? "كعكة عيد الميلاد" : "BIRTHDAY CAKE"}</h2>
  <div style="font-size:90px;color:#c58bdc">♡</div>
  <p>${lang === "ar" ? "أطفئي الشموع" : "Blow out the candles"}</p>`;
  card.appendChild(button(lang === "ar" ? "إطفاء الشموع" : "BLOW OUT CANDLES", () => {
    card.querySelector("p").textContent = lang === "ar" ? "أصبحت الشموع مطفأة!" : "The candles are out!";
  }));
  scene.appendChild(card);
  scene.appendChild(button("NEXT LEVEL", () => goTo(2)));
}

function world(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  card.innerHTML = `<h2>${lang === "ar" ? "ابحثي عن خمس نجوم" : "FIND FIVE STARS"}</h2>
  <p>${stars.length}/5 ${tr().stars}</p>`;
  for (let i = 0; i < 5; i++) {
    card.appendChild(button(stars.includes(i) ? "★" : "✧", () => {
      if (!stars.includes(i)) {
        stars.push(i);
        save();
        render();
        toast(tr().found);
      }
    }));
  }
  scene.appendChild(card);
  if (stars.length === 5) scene.appendChild(button(tr().gate, () => goTo(3)));
}

function garden(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  const colors = ["#F8C8D0", "#95D2EC", "#CFA8FF"];
  colors.forEach((color, i) => {
    const gift = button(tr().gift, () => {
      if (!tools.includes(i)) {
        tools.push(i);
        save();
        render();
        popup(tr().tools[i]);
      }
    });
    gift.style.background = color;
    card.appendChild(gift);
  });
  scene.appendChild(card);
  if (tools.length === 3) scene.appendChild(button(tr().continue, () => goTo(4)));
}

const correctAnswers = [1, 1, 2];

function challenges(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  const question = document.createElement("h2");
  question.textContent = tr().challenges[challenge];
  card.appendChild(question);

  const options = document.createElement("div");
  options.className = "scene-options";

  tr().choices.forEach((choice, i) => {
    options.appendChild(button(choice, () => {
      if (i === correctAnswers[challenge]) {
        challenge++;
        if (challenge === 3) {
          challenge = 0;
          completed.push(4);
          save();
          popup(tr().completed, () => goTo(5));
        } else render();
      } else toast(tr().retry);
    }));
  });

  card.appendChild(options);
  card.appendChild(button(tr().help, () => popup(tr().hints[challenge])));
  scene.appendChild(card);
}

function pause(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  card.innerHTML = `<div style="font-size:50px;color:#c58bdc">✧　♡　✧</div><p>${tr().pause}</p>`;
  scene.appendChild(card);
  scene.appendChild(button(tr().continue, () => goTo(6)));
}

function finalStage(scene) {
  const card = document.createElement("div");
  card.className = "scene-card";
  card.innerHTML = `<h2>${tr().descriptions[6]}</h2>`;
  card.appendChild(button(tr().letter, () => {
    popup(lang === "ar"
      ? "إلى ريتال، أتمنى أن تكون أيامك مليئة بالفرح واللحظات الجميلة. كل عام وأنتِ بخير."
      : "Dear Retal, I hope your days are filled with happiness and beautiful moments. Happy Birthday."
    );
  }));
  scene.appendChild(card);
  scene.appendChild(button(tr().again, restart));
}

function goTo(number) {
  stage = Math.max(0, Math.min(6, number));
  if (!completed.includes(stage)) completed.push(stage);
  save();
  render();
}

function goBack() {
  if (stage > 0) goTo(stage - 1);
}

function goNext() {
  if (stage < 6) goTo(stage + 1);
}

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function popup(message, callback) {
  $("popup-content").textContent = message;
  if (callback) $("popup-content").appendChild(button(tr().continue, () => {
    closePopup();
    callback();
  }));
  $("popup").classList.remove("hidden");
}

function closePopup() {
  $("popup").classList.add("hidden");
}

function showInventory() {
  popup(tools.length ? tools.map(i => tr().tools[i]).join(" — ") :
    (lang === "ar" ? "الحقيبة فارغة حاليًا" : "Your bag is empty."));
}

function showHint() {
  if (stage === 4) popup(tr().hints[challenge]);
  else popup(tr().descriptions[stage]);
}

function restart() {
  if (!confirm(lang === "ar" ? "هل تريدين البدء من جديد؟" : "Start the game again?")) return;
  stage = 0;
  stars = [];
  tools = [];
  completed = [];
  challenge = 0;
  save();
  $("hud").classList.add("hidden");
  $("game-screen").classList.add("hidden");
  $("game-footer").classList.add("hidden");
  $("cover-screen").classList.add("active");
  closePopup();
}

window.addEventListener("load", () => {
  updateCover();
  if (localStorage.getItem("retal-language")) {
    $("language-screen").classList.remove("active");
    $("cover-screen").classList.add("active");
  }
});
