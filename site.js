(() => {
const $ = id => document.getElementById(id);
const T = {
 en:{
  stages:["THE ENTRANCE","THE BIRTHDAY ROOM","YOUR OWN LITTLE WORLD","THE SECRET GARDEN","THE THREE CHALLENGES","THE LITTLE PAUSE","THE FINAL SURPRISE"],
  welcome:"WELCOME, BIRTHDAY GIRL",intro:"your own little birthday adventure",open:"OPEN YOUR BIRTHDAY SURPRISE",ready:"ARE YOU READY, RETAL?",play:"LET'S PLAY!",
  cake:"Tap the cake!",next:"NEXT LEVEL",garden:"Find the hidden stars!",found:"You found a star!",allStars:"All stars collected!",gate:"THE GATE IS OPEN!",
  gifts:"Open all three gifts!",map:"THE MAGIC MAP",potion:"THE LUCKY POTION",key:"THE SECRET KEY",allTools:"All tools collected!",
  mapPrompt:"Choose the path that leads to the bridge.",flowerPrompt:"Choose the flower with the tiny sparkle.",lockPrompt:"Choose the lock with the matching little star.",
  wrong:"Not quite! Try another one.",mapHint:"Follow the path marked by the tiny stars.",flowerHint:"Look closely. One flower has a soft sparkle.",lockHint:"Find the lock with the same star mark as your key.",
  pause:"Take a little moment for yourself.",continue:"CONTINUE",letter:"A LITTLE LETTER FOR YOU",openLetter:"OPEN THE LETTER",photo:"YOUR PHOTO WILL GO HERE",playAgain:"PLAY AGAIN",
  help:"HELP",bag:"BAG",back:"BACK",replay:"REPLAY",restart:"RESTART GAME",cancel:"CANCEL",confirm:"YES, RESTART",restartAsk:"Would you like to restart the whole adventure?",emptyBag:"Your bag is waiting for the three tools.",collected:"Collected tools",stageDone:"LEVEL COMPLETED!",tapEnvelope:"Tap the envelope to open your letter.",
  hints:["Tap the cake to put out the candles.","Look around the garden and tap the hidden stars.","Open all three gift boxes to collect your tools.","Use each tool to solve the three challenges."]
 },
 ar:{
  stages:["المدخل","غرفة عيد الميلاد","عالمك الخاص","الحديقة السرية","التحديات الثلاثة","استراحة صغيرة","المفاجأة الأخيرة"],
  welcome:"أهلًا بكِ يا صاحبة العيد",intro:"مغامرتك الصغيرة الخاصة بعيد ميلادك",open:"افتحي مفاجأة عيد ميلادك",ready:"هل أنتِ مستعدة يا ريتال؟",play:"لنبدأ!",
  cake:"اضغطي على الكعكة!",next:"المرحلة التالية",garden:"اكتشفي النجوم المخفية!",found:"لقد وجدتِ نجمة!",allStars:"جمعتِ كل النجوم!",gate:"البوابة مفتوحة!",
  gifts:"افتحي الهدايا الثلاث!",map:"الخريطة السحرية",potion:"الجرعة المحظوظة",key:"المفتاح السري",allTools:"جمعتِ كل الأدوات!",
  mapPrompt:"اختاري الطريق الذي يصل إلى الجسر.",flowerPrompt:"اختاري الزهرة التي تتلألأ قليلًا.",lockPrompt:"اختاري القفل الذي يحمل النجمة المطابقة.",
  wrong:"ليس هذا الاختيار الصحيح، حاولي مرة أخرى.",mapHint:"اتبعي الطريق الذي تتلألأ عليه النجوم الصغيرة.",flowerHint:"تأملي الأزهار جيدًا؛ إحداها تتلألأ قليلًا.",lockHint:"ابحثي عن القفل الذي يحمل رمز مفتاحك نفسه.",
  pause:"خذي لحظة صغيرة لنفسك.",continue:"متابعة",letter:"رسالة صغيرة لكِ",openLetter:"افتحي الرسالة",photo:"ستظهر صورتك هنا",playAgain:"العبي مرة أخرى",
  help:"مساعدة",bag:"الحقيبة",back:"السابق",replay:"إعادة المرحلة",restart:"إعادة اللعبة",cancel:"إلغاء",confirm:"نعم، ابدئي من جديد",restartAsk:"هل تريدين إعادة المغامرة كاملة؟",emptyBag:"حقيبتك تنتظر الأدوات الثلاث.",collected:"الأدوات التي جمعتِها",stageDone:"اكتملت المرحلة!",tapEnvelope:"اضغطي على الظرف لفتح رسالتك.",
  hints:["اضغطي على الكعكة لإطفاء الشموع.","ابحثي في الحديقة عن النجوم المخفية واضغطي عليها.","افتحي علب الهدايا الثلاث لجمع أدواتك.","استخدمي كل أداة لحل التحديات الثلاثة."]
 }
};
const names=["The Magic Map","The Lucky Potion","The Secret Key"];
let lang=localStorage.getItem("retal-language")||"";
let stage=Number(localStorage.getItem("retal-stage")||0);
let stars=JSON.parse(localStorage.getItem("retal-stars")||"[]");
let tools=JSON.parse(localStorage.getItem("retal-tools")||"[]");
let cakeDone=localStorage.getItem("retal-cake")==="1";
let challenges=JSON.parse(localStorage.getItem("retal-challenges")||"[]");
let letterOpened=false,toastTimer=null,stageVisited=JSON.parse(localStorage.getItem("retal-visited")||"[0]");
const t=()=>T[lang||"en"];
const save=()=>{localStorage.setItem("retal-language",lang);localStorage.setItem("retal-stage",stage);localStorage.setItem("retal-stars",JSON.stringify(stars));localStorage.setItem("retal-tools",JSON.stringify(tools));localStorage.setItem("retal-cake",cakeDone?"1":"0");localStorage.setItem("retal-challenges",JSON.stringify(challenges));localStorage.setItem("retal-visited",JSON.stringify(stageVisited));};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
const add=(parent,node)=>{parent.appendChild(node);return node;};
const btn=(parent,label,fn,cls="")=>{const b=add(parent,el("button","scene-button "+cls,label));b.addEventListener("click",fn);return b;};
const toast=msg=>{const n=$("toast");n.textContent=msg;n.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.add("hidden"),2400);};
const sparkle=(count=18)=>{const layer=$("sparkle-layer");layer.innerHTML="";for(let i=0;i<count;i++){const s=el("i","sparkle");s.style.left=(5+Math.random()*90)+"%";s.style.top=(8+Math.random()*82)+"%";s.style.animationDelay=(Math.random()*.55)+"s";layer.appendChild(s);}setTimeout(()=>layer.innerHTML="",1600);};
const modal=(title,message,buttons)=>{const root=$("modal-root");root.innerHTML="";const shade=add(root,el("div","modal-shade"));const card=add(shade,el("div","modal-card"));add(card,el("h2","",title));add(card,el("p","",message));const row=add(card,el("div","modal-actions"));buttons.forEach(x=>{const b=add(row,el("button","scene-button "+(x.primary?"primary":""),x.label));b.onclick=()=>{root.innerHTML="";x.run();};});};
const shell=()=>{const scene=$("scene");scene.className="scene scene-"+["entrance","birthday","world","garden","challenges","pause","finale"][stage];$("backdrop").innerHTML="";$("art").innerHTML="";$("scene-ui").innerHTML="";$("sparkle-layer").innerHTML="";};
const heading=(txt,tag="h1")=>add($("scene-ui"),el(tag,"",txt));
const para=(txt,cls="")=>add($("scene-ui"),el("p",cls,txt));
const image=(src,cls,alt)=>{const im=el("img","world-character "+cls);im.src=src;im.alt=alt;return im;};
function render(){
 if(!lang){$("language-screen").classList.remove("hidden");$("game").classList.add("hidden");return;}
 $("language-screen").classList.add("hidden");$("game").classList.remove("hidden");document.body.dir=lang==="ar"?"rtl":"ltr";
 $("stage-number").textContent=String(stage+1).padStart(2,"0")+" / 07";$("stage-name").textContent=t().stages[stage];$("progress-fill").style.width=((stage+1)/7*100)+"%";
 $("language-toggle").textContent=lang==="en"?"العربية":"English";$("help-button").textContent=t().help;$("bag-label").textContent=t().bag;$("back-button").textContent=t().back;$("replay-button").textContent=t().replay;$("next-button").textContent=t().next;$("restart-button").textContent=t().restart;$("bag-count").textContent=tools.length;
 $("back-button").disabled=stage===0;$("replay-button").disabled=!stageVisited.includes(stage);$("next-button").disabled=stage===0||stage===6;
 shell();[entrance,birthday,world,garden,challenge,pause,finale][stage]();
}
function entrance(){
 const art=$("art");add(art,el("div","entrance-frame"));const ui=$("scene-ui");
 heading(t().welcome);para(t().intro,"subcopy");
 btn(ui,t().open,()=>{ui.innerHTML="";heading(t().ready);btn(ui,t().play,()=>go(1),"primary");},"primary");
}
function birthday(){
 const art=$("art");add(art,el("div","window"));add(art,el("div","wall-line"));add(art,el("div","floor-boards"));
 ["b1","b2","b3"].forEach(c=>add(art,el("div","balloon "+c)));
 para(t().cake,"subcopy");
 const cake=add(art,el("div","cake-wrap"));cake.setAttribute("role","button");cake.setAttribute("tabindex","0");cake.setAttribute("aria-label",t().cake);
 const candles=add(cake,el("div","cake-candles"));for(let i=0;i<3;i++){const c=add(candles,el("span","candle"));if(!cakeDone)add(c,el("i","flame"));}
 add(cake,el("div","cake-layer cake-top"));add(cake,el("div","cake-layer cake-mid"));add(cake,el("div","cake-layer cake-bottom"));add(cake,el("div","cake-bow"));add(cake,el("div","cake-ribbon"));add(cake,el("div","cake-tap",lang==="ar"?"اضغطي هنا":"TAP HERE"));
 const extinguish=()=>{if(cakeDone)return;cakeDone=true;save();cake.querySelectorAll(".flame").forEach(f=>f.remove());sparkle(24);toast(lang==="ar"?"أطفأتِ الشموع!":"The candles are out!");};
 cake.onclick=extinguish;cake.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();extinguish();}};
 btn($("scene-ui"),t().next,()=>cakeDone?go(2):toast(t().cake),"primary");
}
const starSpots=[["16%","34%"],["39%","22%"],["70%","36%"],["83%","60%"],["48%","69%"]];
function world(){
 const art=$("art");add(art,el("div","cloud c1"));add(art,el("div","cloud c2"));add(art,el("div","hill"));add(art,el("div","hill h2"));
 add(art,image("assets/rainbow-dash.png","rainbow","Rainbow Dash"));add(art,image("assets/buttercup.png","buttercup","Buttercup"));
 const gate=add(art,el("div","world-gate"+(stars.length===5?" open":"")));
 const counter=add(art,el("div","star-counter",stars.length+"/5 "+t().stages[2]));
 para(t().garden,"subcopy");
 starSpots.forEach((p,i)=>{const s=add(art,el("button","hidden-star"+(stars.includes(i)?" found":"")));s.style.left=p[0];s.style.top=p[1];s.setAttribute("aria-label","Hidden star "+(i+1));s.onclick=()=>{if(stars.includes(i))return;stars.push(i);save();sparkle(10);toast(t().found);render();};});
 if(stars.length===5){gate.classList.add("open");heading(t().allStars,"h2");btn($("scene-ui"),t().gate,()=>{sparkle(28);go(3);},"primary");}
}
function garden(){
 const art=$("art");add(art,el("div","garden-tree left"));add(art,el("div","garden-tree right"));add(art,el("div","garden-path"));add(art,el("div","gift-table"));
 const labels=[t().map,t().potion,t().key],classes=["pink","blue","lilac"];
 classes.forEach((c,i)=>{const box=add(art,el("button","gift-box "+c+(tools.includes(i)?" opened":"")));add(box,el("span","gift-bow"));box.setAttribute("aria-label",labels[i]);box.onclick=()=>{if(tools.includes(i))return;tools.push(i);save();box.classList.add("opened");sparkle(16);toast(labels[i]);render();};});
 para(t().gifts,"subcopy");
 if(tools.length===3){heading(t().allTools,"h2");btn($("scene-ui"),t().next,()=>go(4),"primary");}
}
function challenge(){
 const art=$("art");add(art,el("div","challenge-path"));add(art,el("div","bridge"));add(art,el("div","final-gate"));
 
 const panel=add($("scene-ui"),el("div","challenge-panel"));
 const step=challenges.length;
 if(step>=3){add(panel,el("h2","",t().stageDone));btn(panel,t().continue,()=>go(5),"primary");return;}
 const prompts=[t().mapPrompt,t().flowerPrompt,t().lockPrompt];add(panel,el("h2","",prompts[step]));
 const row=add(panel,el("div","choice-row"));
 const labels=lang==="ar"?[["طريق أ","طريق ب","طريق ج"],["الزهرة الأولى","الزهرة الثانية","الزهرة الثالثة"],["القفل الأول","القفل الثاني","القفل الثالث"]]:[["PATH A","PATH B","PATH C"],["FLOWER 1","FLOWER 2","FLOWER 3"],["LOCK 1","LOCK 2","LOCK 3"]];
 const correct=[1,2,0][step];
 labels[step].forEach((label,i)=>{const b=add(row,el("button","choice-tile",label));b.onclick=()=>{if(i!==correct){toast(t().wrong);return;}challenges.push(step);save();sparkle(20);toast(t().stageDone);render();};});
 const hint=[t().mapHint,t().flowerHint,t().lockHint][step];btn(panel,lang==="ar"?"تلميح":"HINT",()=>toast(hint),"lilac");
}
function pause(){
 const art=$("art");add(art,el("div","pause-orb"));["bf1","bf2","bf3"].forEach(c=>add(art,el("div","butterfly-shape "+c)));
 para(t().pause);setTimeout(()=>sparkle(15),500);btn($("scene-ui"),t().continue,()=>go(6),"primary");
}
function finale(){
 para(t().letter,"subcopy");const art=$("art");
 if(!letterOpened){const env=add(art,el("button","envelope"));add(env,el("span","envelope-seal"));env.setAttribute("aria-label",t().openLetter);env.onclick=()=>{letterOpened=true;render();sparkle(25);};para(t().tapEnvelope);return;}
 const card=add($("scene-ui"),el("div","letter-card"));add(card,el("h2","",lang==="ar"?"إلى ريتال":"Dear Retal"));add(card,el("p","",lang==="ar"?"هذه المساحة مخصصة لرسالتك الشخصية. سنضيف كلماتك كما تكتبينها تمامًا.":"Your personal letter will appear here. We will add your exact words when you are ready."));
 const photo=add($("scene-ui"),el("div","photo-frame"));add(photo,el("div","photo-placeholder",t().photo));para(lang==="ar"?"يمكنكِ إضافة جملة قصيرة أسفل الصورة لاحقًا.":"Your short sentence can be added below the photo later.","subcopy");
 btn($("scene-ui"),t().playAgain,()=>modal(t().restart,t().restartAsk,[{label:t().cancel,run:()=>{}},{label:t().confirm,primary:true,run:reset}]),"primary");
}
function go(n){if(n<0||n>6)return;stage=n;if(!stageVisited.includes(n))stageVisited.push(n);save();letterOpened=false;render();}
function reset(){localStorage.removeItem("retal-stage");localStorage.removeItem("retal-stars");localStorage.removeItem("retal-tools");localStorage.removeItem("retal-cake");localStorage.removeItem("retal-challenges");localStorage.removeItem("retal-visited");stage=0;stars=[];tools=[];cakeDone=false;challenges=[];stageVisited=[0];letterOpened=false;save();render();}
$("language-screen").querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.language;save();render();}));
$("language-toggle").onclick=()=>{lang=lang==="en"?"ar":"en";save();render();};
$("back-button").onclick=()=>go(Math.max(0,stage-1));
$("next-button").onclick=()=>{if(stage===0)return;else if(stage===1)cakeDone?go(2):toast(t().cake);else if(stage===2)stars.length===5?go(3):toast(t().garden);else if(stage===3)tools.length===3?go(4):toast(t().gifts);else if(stage===4)challenges.length===3?go(5):toast(t().wrong);else if(stage===5)go(6);};
$("replay-button").onclick=()=>{letterOpened=false;render();};
$("help-button").onclick=()=>{const hints=t().hints;toast(hints[Math.min(stage,3)]);};
$("bag-button").onclick=()=>{const labels=[t().map,t().potion,t().key].filter((_,i)=>tools.includes(i));toast(labels.length? t().collected+": "+labels.join(" • "):t().emptyBag);};
$("restart-button").onclick=()=>modal(t().restart,t().restartAsk,[{label:t().cancel,run:()=>{}},{label:t().confirm,primary:true,run:reset}]);
if(lang){render();}else{render();}
})();