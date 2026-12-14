const $ = id => document.getElementById(id);
const COPY = {
 en:{
  stages:["THE ENTRANCE","THE BIRTHDAY ROOM","YOUR OWN LITTLE WORLD","THE SECRET GARDEN","THE THREE CHALLENGES","THE LITTLE PAUSE","THE FINAL SURPRISE"],
  welcome:"WELCOME, BIRTHDAY GIRL",subtitle:"your own little birthday adventure",open:"OPEN YOUR BIRTHDAY SURPRISE",ready:"ARE YOU READY, RETAL?",play:"LET'S PLAY!",
  cakeTitle:"THE BIRTHDAY ROOM",cakeInstruction:"Tap the cake!",candles:"CANDLES LEFT",next:"NEXT",back:"BACK",
  worldTitle:"YOUR OWN LITTLE WORLD",worldInstruction:"Find the hidden stars!",stars:"STARS",found:"You found a star!",allStars:"All stars collected!",gate:"THE GATE IS OPEN!",
  gardenTitle:"THE SECRET GARDEN",choose:"Choose your surprise!",openAll:"Open all three gifts!",map:"THE MAGIC MAP",potion:"THE LUCKY POTION",key:"THE SECRET KEY",allTools:"All tools collected!",
  challengeTitle:"THE THREE CHALLENGES",mapTask:"Choose the right path",flowerTask:"Choose the right flower",lockTask:"Choose the right lock",wrong:"Wrong choice. Try again.",mapHint:"Look for the path that sparkles with tiny stars.",flowerHint:"Look closely at the flowers; one of them sparkles a little.",lockHint:"One of the locks has the same symbol as your key.",
  pauseTitle:"THE LITTLE PAUSE",pauseText:"Take a little moment for yourself.",continue:"CONTINUE",
  finalTitle:"THE FINAL SURPRISE",letterTitle:"A LITTLE LETTER FOR YOU",openLetter:"OPEN THE LETTER",playAgain:"PLAY AGAIN",
  hintCake:"Tap each candle flame individually to put it out.",hintWorld:"Rainbow Dash and Buttercup can help you find the hidden stars. Press Help if you need a clue.",hintGarden:"Open each of the three gift boxes to collect all three tools.",hintMap:"Look for the path that sparkles with tiny stars.",hintPotion:"Look closely at the flowers; one of them sparkles a little.",hintKey:"One of the locks has the same symbol as your key.",hintPause:"There is nothing to solve here. Take your time, then continue.",hintFinal:"Tap the envelope to open your letter.",
  bagTitle:"YOUR LITTLE BAG",bagEmpty:"Your bag is waiting for treasures.",restart:"RESTART",restartText:"Start the adventure again? Your saved progress will be cleared.",yes:"YES, RESTART",cancel:"CANCEL",completed:"LEVEL COMPLETED!"
 },
 ar:{
  stages:["البداية","غرفة عيد الميلاد","عالمك الخاص","الحديقة السرية","التحديات الثلاثة","استراحة صغيرة","المفاجأة الأخيرة"],
  welcome:"أهلًا بكِ يا صاحبة عيد الميلاد",subtitle:"مغامرتك الصغيرة الخاصة بعيد ميلادك",open:"افتحي مفاجأة عيد ميلادك",ready:"هل أنتِ مستعدة يا ريتال؟",play:"لنبدأ!",
  cakeTitle:"غرفة عيد الميلاد",cakeInstruction:"اضغطي على الكعكة!",candles:"الشموع المتبقية",next:"المرحلة التالية",back:"رجوع",
  worldTitle:"عالمك الخاص",worldInstruction:"اكتشفي النجوم المخفية!",stars:"نجوم",found:"لقد وجدتِ نجمة!",allStars:"جمعتِ كل النجوم!",gate:"البوابة مفتوحة!",
  gardenTitle:"الحديقة السرية",choose:"اختاري مفاجأتك!",openAll:"افتحي الهدايا الثلاث!",map:"الخريطة السحرية",potion:"الجرعة المحظوظة",key:"المفتاح السري",allTools:"جمعتِ كل الأدوات!",
  challengeTitle:"التحديات الثلاثة",mapTask:"اختاري الطريق الصحيح",flowerTask:"اختاري الزهرة الصحيحة",lockTask:"اختاري القفل الصحيح",wrong:"ليس هذا الاختيار الصحيح، حاولي مرة أخرى.",mapHint:"ابحثي عن الطريق الذي تتلألأ عليه النجوم الصغيرة.",flowerHint:"تأملي الأزهار جيدًا؛ إحداها تتلألأ قليلًا.",lockHint:"أحد الأقفال يحمل الرمز نفسه الموجود على مفتاحك.",
  pauseTitle:"استراحة صغيرة",pauseText:"خذي لحظة صغيرة لنفسك.",continue:"متابعة",
  finalTitle:"المفاجأة الأخيرة",letterTitle:"رسالة صغيرة لكِ",openLetter:"افتحي الرسالة",playAgain:"العبي مرة أخرى",
  hintCake:"اضغطي على كل شمعة وحدها حتى ينطفئ لهبها.",hintWorld:"رينبو داش وباتركَب يقدران يساعدونج في العثور على النجوم. اضغطي مساعدة إذا احتجتِ تلميحًا.",hintGarden:"افتحي صناديق الهدايا الثلاثة لتحصلي على الأدوات الثلاث.",hintMap:"ابحثي عن الطريق الذي تتلألأ عليه النجوم الصغيرة.",hintPotion:"تأملي الأزهار جيدًا؛ إحداها تتلألأ قليلًا.",hintKey:"أحد الأقفال يحمل الرمز نفسه الموجود على مفتاحك.",hintPause:"ما في أي لغز هنا. خذي وقتج وبعدها تابعي.",hintFinal:"اضغطي على الظرف لفتح رسالتج.",
  bagTitle:"حقيبتك الصغيرة",bagEmpty:"حقيبتك تنتظر كنوزك.",restart:"إعادة من البداية",restartText:"هل تريدين بدء المغامرة من جديد؟ سيتم مسح تقدمك المحفوظ.",yes:"نعم، ابدئي من جديد",cancel:"إلغاء",completed:"أكملتِ المرحلة!"
 }
};
let lang="en", stage=0, coverStep=0, candles=new Set(), stars=new Set(), gifts=new Set(), tools=new Set(), challenge=0, completed=new Set(), letterOpen=false, hintVisible=false;
const saveKey="retalBirthdayWorld_v3";
const t=k=>COPY[lang][k] ?? k;
const stageIds=["entrance","birthday","world","garden","challenges","pause","final"];
function save(){localStorage.setItem(saveKey,JSON.stringify({lang,stage,coverStep,candles:[...candles],stars:[...stars],gifts:[...gifts],tools:[...tools],challenge,completed:[...completed],letterOpen}));}
function restore(){try{const d=JSON.parse(localStorage.getItem(saveKey));if(d){lang=d.lang||"en";stage=d.stage||0;coverStep=d.coverStep||0;candles=new Set(d.candles||[]);stars=new Set(d.stars||[]);gifts=new Set(d.gifts||[]);tools=new Set(d.tools||[]);challenge=d.challenge||0;completed=new Set(d.completed||[]);letterOpen=!!d.letterOpen;}}catch(e){}}
function toast(message){$("toast").textContent=message;$("toast").classList.remove("hidden");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.add("hidden"),2100);}
function openModal(html){$("modal-content").innerHTML=html;$("modal").classList.remove("hidden");}
function closeModal(){$("modal").classList.add("hidden");}
function canNext(){if(stage===1)return candles.size===3;if(stage===2)return stars.size===5;if(stage===3)return gifts.size===3;if(stage===4)return challenge===3;return true;}
function completeStage(){completed.add(stage);save();}
function go(n){stage=Math.max(0,Math.min(6,n));hintVisible=false;$("character-hint").classList.add("hidden");render();save();}
function setLanguage(value){lang=value;document.documentElement.lang=lang;document.body.dir=lang==="ar"?"rtl":"ltr";$("language-screen").classList.add("hidden");$("game").classList.remove("hidden");render();save();}
function tag(){return `<div class="scene-label">${lang==="ar"?"المرحلة":"LEVEL"} ${String(stage+1).padStart(2,"0")} / 07</div>`;}
function button(id,label){return `<button class="primary-button" id="${id}">${label}</button>`;}
function updateHUD(){
 $("hud-level").textContent=`LEVEL ${String(stage+1).padStart(2,"0")}`;
 $("hud-title").textContent=COPY[lang].stages[stage];
 $("progress-fill").style.width=(completed.size/7*100)+"%";
 $("progress-count").textContent=`${completed.size} / 7`;
 $("progress-caption").textContent=lang==="ar"?"تقدم المغامرة":"YOUR BIRTHDAY ADVENTURE";
 $("inventory-count").textContent=tools.size;
 $("language-toggle").textContent=lang==="ar"?"EN":"عربي";
 $("back").disabled=stage===0;
 $("back").querySelector("[data-text]").textContent=t("back");
 $("next").querySelector("[data-text]").textContent=stage===6?t("playAgain"):t("next");
 $("next").disabled=!canNext();
 $("restart").textContent=t("restart");
}
function render(){
 const scene=$("scene"),host=$("scene-content");
 scene.className="scene scene-"+stageIds[stage];
 $("character-hint").classList.add("hidden");
 updateHUD();
 [renderEntrance,renderBirthday,renderWorld,renderGarden,renderChallenges,renderPause,renderFinal][stage](host);
 save();
}
function renderEntrance(h){
 h.innerHTML=`<div class="entrance-frame"></div><div class="entrance-stars"></div>${tag()}<div class="entrance-bow"><span></span></div><h1 class="entrance-copy">${coverStep===0?t("welcome"):t("ready")}</h1><p class="entrance-small">${coverStep===0?t("subtitle"):"Retal, your own little world is waiting."}</p>${button("entrance-action",coverStep===0?t("open"):t("play"))}`;
 $("entrance-action").onclick=()=>{if(coverStep===0){coverStep=1;render();}else{completeStage();go(1);}};
}
function renderBirthday(h){
 const candlesHtml=[0,1,2,3,4,5].map(i=>`<button class="candle ${candles.has(i)?"is-out":""}" data-candle="${i}" aria-label="Candle ${i+1}"><span class="flame"></span></button>`).join("");
 h.innerHTML=`<div class="birthday-wall"><div class="wall-panel"></div><div class="arch-window"></div><div class="wall-swag"></div><div class="balloon-cluster"><i class="balloon b1"></i><i class="balloon b2"></i><i class="balloon b3"></i></div></div><div class="floor"></div>${tag()}<h1 class="scene-heading">${t("cakeTitle")}</h1><p class="scene-subtitle">${t("cakeInstruction")}</p><div class="cake-table"></div><div class="cake-stand"></div><div class="cake"><div class="candle-row">${candlesHtml}</div><div class="cake-top"></div><div class="cake-base"></div><div class="cake-decoration"></div></div><div class="candle-counter">${6-candles.size} ${t("candles")}</div>`;
 h.querySelectorAll("[data-candle]").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.candle);if(!candles.has(i)){candles.add(i);b.classList.add("is-out");h.querySelector(".candle-counter").textContent=`${6-candles.size} ${t("candles")}`;if(candles.size===6){completeStage();toast(lang==="ar"?"أصبحت الكعكة جاهزة!":"The cake is ready!");}updateHUD();save();}}));
}
const starPositions=[[12,16],[74,10],[34,38],[83,55],[52,74]];
function characterHint(){
 const ar=lang==="ar";
 const r=ar?"./rainbow-dash.png":"./rainbow-dash.png";
 const b="./buttercup.png";
 const html=ar
 ?`<img src="${r}" alt=""><strong>رينبو داش</strong><br>النجوم قريبة! شوفي حول الأشجار والغيوم.`
 :`<img src="${r}" alt=""><strong>Rainbow Dash</strong><br>The stars are nearby! Look around the trees and clouds.`;
 const html2=ar
 ?`<img src="${b}" alt=""><strong>باتركَب</strong><br>فتشي قرب الزهور والتلال.`
 :`<img src="${b}" alt=""><strong>Buttercup</strong><br>Look near the flowers and the hills.`;
 openModal(`<h2>${ar?"مساعدة من صديقاتك":"A little help"}</h2><div class="modal-actions"><button id="rainbow-help">Rainbow Dash</button><button id="buttercup-help">Buttercup</button></div>`);
 $("rainbow-help").onclick=()=>{closeModal();showCharacterHint(html);};
 $("buttercup-help").onclick=()=>{closeModal();showCharacterHint(html2);};
}
function showCharacterHint(html){$("character-hint").innerHTML=html;$("character-hint").classList.remove("hidden");}
function renderWorld(h){
 h.innerHTML=`<div class="world-sun"></div><div class="world-cloud"></div><div class="world-hill"></div><div class="world-hill hill-two"></div><div class="gate ${stars.size===5?"open":""}"></div>${tag()}<h1 class="scene-heading">${t("worldTitle")}</h1><p class="scene-subtitle">${t("worldInstruction")}</p><div class="star-counter">${stars.size} / 5 ${t("stars")}</div><div class="star-field">${starPositions.map((p,i)=>`<button class="hidden-star ${stars.has(i)?"found":""}" data-star="${i}" style="left:${p[0]}%;top:${p[1]}%" aria-label="Find hidden star ${i+1}">${stars.has(i)?"✦":""}</button>`).join("")}</div>${stars.size===5?`<div class="scene-label">${t("gate")}</div>`:""}`;
 h.querySelectorAll("[data-star]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.star);if(!stars.has(i)){stars.add(i);completeStageIf(stars.size===5);renderWorld(h);updateHUD();toast(stars.size===5?t("allStars"):t("found"));save();}});
}
function completeStageIf(condition){if(condition){completed.add(stage);}}
function renderGarden(h){
 const giftDefs=[["map","pink"],["potion","blue"],["key","lilac"]];
 h.innerHTML=`<div class="garden-sun"></div><div class="garden-tree left"></div><div class="garden-tree right"></div><div class="garden-flower"></div>${tag()}<h1 class="scene-heading">${t("gardenTitle")}</h1><p class="scene-subtitle">${t("choose")} ${t("openAll")}</p><div class="gift-table">${giftDefs.map(([id,color])=>`<button class="gift-box ${color} ${gifts.has(id)?"opened":""}" data-gift="${id}" aria-label="${t(id)}"><span class="gift-lid"></span><span class="gift-bow"></span></button>`).join("")}</div><div>${[...tools].map(id=>`<span class="tool-chip">${t(id)}</span>`).join("")}</div>`;
 h.querySelectorAll("[data-gift]").forEach(b=>b.onclick=()=>{const id=b.dataset.gift;if(!gifts.has(id)){gifts.add(id);tools.add(id);b.classList.add("opened");b.disabled=true;toast(t(id));if(gifts.size===3){completeStage();toast(t("allTools"));}updateHUD();save();}});
}
function mapSVG(){return `<svg class="map-art" viewBox="0 0 720 260" role="img" aria-label="Illustrated branching garden map"><path class="map-path" d="M45 220 C120 188 130 132 220 130 S315 160 370 115 S475 74 540 102 S635 110 675 35"/><path class="map-path-inner" d="M45 220 C120 188 130 132 220 130 S315 160 370 115 S475 74 540 102 S635 110 675 35"/><path class="map-path" d="M220 130 C265 70 320 42 390 45 S485 49 540 102"/><path class="map-path" d="M370 115 C405 170 470 207 540 210 S620 150 675 35"/><circle cx="45" cy="220" r="20" fill="#e8a9c4" class="map-point"/><circle cx="390" cy="45" r="23" fill="#c9b1e3" class="map-point" data-path="wrong"/><circle cx="540" cy="102" r="23" fill="#f0d18b" class="map-point" data-path="right"/><circle cx="540" cy="210" r="23" fill="#c9b1e3" class="map-point" data-path="wrong"/><circle cx="675" cy="35" r="25" fill="#a4c99b" class="map-point"/><path d="M675 17v35m-14-29h29" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;}
function flowerSVG(color){return `<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 55Q46 82 53 115" fill="none" stroke="#7db58a" stroke-width="6"/><path d="M50 88q-24-19-31 0 17 12 31 0" fill="#8dc99a"/>${[0,1,2,3,4,5].map(i=>`<ellipse cx="50" cy="32" rx="13" ry="23" transform="rotate(${i*60} 50 50)" fill="${color}" stroke="#fff" stroke-width="2"/>`).join("")}<circle cx="50" cy="50" r="13" fill="#f4d98e" stroke="#fff" stroke-width="3"/></svg>`;}
function lockSVG(correct){return `<svg viewBox="0 0 90 110" aria-hidden="true"><path d="M23 46V29a22 22 0 0 1 44 0v17" fill="none" stroke="#876b9f" stroke-width="8" stroke-linecap="round"/><rect x="12" y="43" width="66" height="58" rx="10" fill="#c9b6df" stroke="#fff" stroke-width="4"/><circle cx="45" cy="65" r="7" fill="#fff"/><path d="M45 70v15" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${correct?'<path d="M45 14q-13 15 0 25 13-10 0-25" fill="#f4d48d" stroke="#fff" stroke-width="2"/>':""}</svg>`;}
function renderChallenges(h){
 let inner="";
 if(challenge===0)inner=`<div class="challenge-step">01 / ${t("map")}</div><h2>${t("mapTask")}</h2>${mapSVG()}`;
 if(challenge===1)inner=`<div class="challenge-step">02 / ${t("potion")}</div><h2>${t("flowerTask")}</h2><div class="option-row">${["#efb4cb","#d4b5e8","#f2d58e"].map((c,i)=>`<button class="flower-option" data-flower="${i}">${flowerSVG(c)}</button>`).join("")}</div>`;
 if(challenge===2)inner=`<div class="challenge-step">03 / ${t("key")}</div><h2>${t("lockTask")}</h2><div class="option-row">${[0,1,2].map(i=>`<button class="lock-option" data-lock="${i}">${lockSVG(i===1)}</button>`).join("")}</div>`;
 if(challenge===3)inner=`<h2>${t("gate")}</h2><p>${lang==="ar"?"اجتزتِ التحديات الثلاثة!":"You completed all three challenges!"}</p><div class="gate open" style="position:relative;left:auto;bottom:auto;transform:none;margin:20px auto 0"></div>`;
 h.innerHTML=`${tag()}<h1 class="scene-heading">${t("challengeTitle")}</h1><div class="challenge-card">${inner}</div>`;
 h.querySelectorAll("[data-path]").forEach(b=>b.onclick=()=>{if(b.dataset.path==="right"){challenge=1;renderChallenges(h);updateHUD();save();}else toast(t("wrong"));});
 h.querySelectorAll("[data-flower]").forEach(b=>b.onclick=()=>{if(Number(b.dataset.flower)===1){challenge=2;renderChallenges(h);save();}else toast(t("wrong"));});
 h.querySelectorAll("[data-lock]").forEach(b=>b.onclick=()=>{if(Number(b.dataset.lock)===1){challenge=3;completeStage();renderChallenges(h);updateHUD();save();}else toast(t("wrong"));});
}
function renderPause(h){
 h.innerHTML=`<div class="pause-moon"></div><i class="pause-butterfly one"></i><i class="pause-butterfly two"></i><i class="pause-butterfly three"></i>${tag()}<div class="pause-copy"><h1 class="scene-heading">${t("pauseTitle")}</h1><p class="scene-subtitle">${t("pauseText")}</p>${button("pause-continue",t("continue"))}</div>`;
 $("pause-continue").onclick=()=>{completeStage();go(6);};
}
function renderFinal(h){
 h.innerHTML=`<div class="final-stars"></div>${tag()}<h1 class="scene-heading">${t("finalTitle")}</h1><div class="envelope-wrap"><div class="envelope ${letterOpen?"opened":""}" id="envelope"><div class="envelope-flap"></div><div class="envelope-seal"></div></div><div class="envelope-bow"></div></div>${letterOpen?`<div class="letter-card"><h3>${t("letterTitle")}</h3><p id="letter-copy">${lang==="ar"?"هذي الرسالة الصغيرة ومفاجأتج الأخيرة.":"Your personal birthday letter will appear here."}</p></div><figure class="photo-frame"><img src="retal-photo.jpg" alt="A special photo for Retal" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><figcaption style="display:none;padding:42px 12px;color:#9b83a8">${lang==="ar"?"ضعي صورتج هنا باسم retal-photo.jpg":"Add your photo here as retal-photo.jpg"}</figcaption></figure><p class="photo-caption">${lang==="ar"?"لحظة حلوة تستاهل تنحفظ":"A little moment worth keeping"}</p>`:""}${letterOpen?button("play-again",t("playAgain")):""}`;
 if(!letterOpen){$("envelope").onclick=()=>{letterOpen=true;completeStage();renderFinal(h);updateHUD();save();};}
 else $("play-again").onclick=()=>{openModal(`<h2>${t("restart")}</h2><p>${t("restartText")}</p><div class="modal-actions"><button id="restart-confirm">${t("yes")}</button><button id="restart-cancel">${t("cancel")}</button></div>`);$("restart-confirm").onclick=()=>{localStorage.removeItem(saveKey);location.reload();};$("restart-cancel").onclick=closeModal;};
}
function showHelp(){
 const keys=["","hintCake","hintWorld","hintGarden",challenge===0?"mapHint":challenge===1?"flowerHint":"lockHint","hintPause","hintFinal"];
 if(stage===2){characterHint();return;}
 let message=stage===4?(challenge===0?t("mapHint"):challenge===1?t("flowerHint"):t("lockHint")):t(keys[stage]);
 $("character-hint").textContent=message;$("character-hint").classList.remove("hidden");
}
function showInventory(){
 const items=[...tools].map(x=>`<span class="tool-chip">${t(x)}</span>`).join("");
 openModal(`<h2>${t("bagTitle")}</h2>${items?`<div class="modal-items">${items}</div>`:`<p>${t("bagEmpty")}</p>`}`);
}
function restartPrompt(){
 openModal(`<h2>${t("restart")}</h2><p>${t("restartText")}</p><div class="modal-actions"><button id="restart-confirm">${t("yes")}</button><button id="restart-cancel">${t("cancel")}</button></div>`);
 $("restart-confirm").onclick=()=>{localStorage.removeItem(saveKey);location.reload();};$("restart-cancel").onclick=closeModal;
}
$("language-screen").querySelectorAll("[data-language]").forEach(b=>b.onclick=()=>setLanguage(b.dataset.language));
$("language-toggle").onclick=()=>{lang=lang==="ar"?"en":"ar";document.documentElement.lang=lang;document.body.dir=lang==="ar"?"rtl":"ltr";render();};
$("back").onclick=()=>{if(stage>0)go(stage-1);};
$("next").onclick=()=>{if(stage===6){restartPrompt();return;}if(!canNext())return;completeStage();go(stage+1);};
$("help").onclick=showHelp;
$("inventory").onclick=showInventory;
$("restart").onclick=restartPrompt;
$("modal-close").onclick=closeModal;
$("modal").addEventListener("click",e=>{if(e.target===$("modal"))closeModal();});
restore();
if(localStorage.getItem(saveKey)){document.documentElement.lang=lang;document.body.dir=lang==="ar"?"rtl":"ltr";$("language-screen").classList.add("hidden");$("game").classList.remove("hidden");render();}
