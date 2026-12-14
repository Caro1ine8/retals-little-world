(()=> {
const $=id=>document.getElementById(id);
const T={
en:{stages:["THE ENTRANCE","THE BIRTHDAY ROOM","YOUR OWN LITTLE WORLD","THE SECRET GARDEN","THE THREE CHALLENGES","THE LITTLE PAUSE","THE FINAL SURPRISE"],welcome:"WELCOME, BIRTHDAY GIRL",intro:"your own little birthday adventure",open:"OPEN YOUR BIRTHDAY SURPRISE",ready:"ARE YOU READY, RETAL?",play:"LET'S PLAY!",cake:"Tap the cake!",next:"NEXT LEVEL",garden:"Find the hidden stars!",found:"You found a star!",allStars:"All stars collected!",gate:"THE GATE IS OPEN!",gifts:"Open all three gifts!",map:"THE MAGIC MAP",potion:"THE LUCKY POTION",key:"THE SECRET KEY",allTools:"All tools collected!",mapPrompt:"Choose the path that leads to the bridge.",flowerPrompt:"Choose the flower with the tiny sparkle.",lockPrompt:"Choose the lock with the matching little star.",wrong:"Not quite! Try another one.",mapHint:"Follow the path marked by the tiny stars.",flowerHint:"Look closely. One flower has a soft sparkle.",lockHint:"Find the lock with the same star mark as your key.",pause:"Take a little moment for yourself.",cont:"CONTINUE",letter:"A LITTLE LETTER FOR YOU",openLetter:"OPEN THE LETTER",photo:"YOUR PHOTO WILL GO HERE",playAgain:"PLAY AGAIN",help:"HELP",bag:"BAG",back:"BACK",replay:"REPLAY",restart:"RESTART GAME",cancel:"CANCEL",confirm:"YES, RESTART",restartAsk:"Would you like to restart the whole adventure?",emptyBag:"Your bag is waiting for the three tools.",collected:"Collected tools",done:"LEVEL COMPLETED!",tapEnvelope:"Tap the envelope to open your letter.",hints:["Tap the cake to put out the candles.","Look around the garden and tap the hidden stars.","Open all three gift boxes to collect your tools.","Use each tool to solve the three challenges."]},
ar:{stages:["المدخل","غرفة عيد الميلاد","عالمك الخاص","الحديقة السرية","التحديات الثلاثة","استراحة صغيرة","المفاجأة الأخيرة"],welcome:"أهلًا بكِ يا صاحبة العيد",intro:"مغامرتك الصغيرة الخاصة بعيد ميلادك",open:"افتحي مفاجأة عيد ميلادك",ready:"هل أنتِ مستعدة يا ريتال؟",play:"لنبدأ!",cake:"اضغطي على الكعكة!",next:"المرحلة التالية",garden:"اكتشفي النجوم المخفية!",found:"لقد وجدتِ نجمة!",allStars:"جمعتِ كل النجوم!",gate:"البوابة مفتوحة!",gifts:"افتحي الهدايا الثلاث!",map:"الخريطة السحرية",potion:"الجرعة المحظوظة",key:"المفتاح السري",allTools:"جمعتِ كل الأدوات!",mapPrompt:"اختاري الطريق الذي يصل إلى الجسر.",flowerPrompt:"اختاري الزهرة التي تتلألأ قليلًا.",lockPrompt:"اختاري القفل الذي يحمل النجمة المطابقة.",wrong:"ليس هذا الاختيار الصحيح، حاولي مرة أخرى.",mapHint:"اتبعي الطريق الذي تتلألأ عليه النجوم الصغيرة.",flowerHint:"تأملي الأزهار جيدًا؛ إحداها تتلألأ قليلًا.",lockHint:"ابحثي عن القفل الذي يحمل رمز مفتاحك نفسه.",pause:"خذي لحظة صغيرة لنفسك.",cont:"متابعة",letter:"رسالة صغيرة لكِ",openLetter:"افتحي الرسالة",photo:"ستظهر صورتك هنا",playAgain:"العبي مرة أخرى",help:"مساعدة",bag:"الحقيبة",back:"السابق",replay:"إعادة المرحلة",restart:"إعادة اللعبة",cancel:"إلغاء",confirm:"نعم، ابدئي من جديد",restartAsk:"هل تريدين إعادة المغامرة كاملة؟",emptyBag:"حقيبتك تنتظر الأدوات الثلاث.",collected:"الأدوات التي جمعتِها",done:"اكتملت المرحلة!",tapEnvelope:"اضغطي على الظرف لفتح رسالتك.",hints:["اضغطي على الكعكة لإطفاء الشموع.","ابحثي في الحديقة عن النجوم المخفية واضغطي عليها.","افتحي علب الهدايا الثلاث لجمع أدواتك.","استخدمي كل أداة لحل التحديات الثلاثة."]}};
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem("retal-"+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem("retal-"+k,JSON.stringify(v))};
let lang=localStorage.getItem("retal-language")||"",stage=store.get("stage",0),stars=store.get("stars",[]),tools=store.get("tools",[]),cake=store.get("cake",false),challenges=store.get("challenges",[]),visited=store.get("visited",[0]),letterOpened=false;
const t=()=>T[lang||"en"],save=()=>{["stage","stars","tools","cake","challenges","visited"].forEach(k=>store.set(k,({stage,stars,tools,cake,challenges,visited})[k]));};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n},add=(p,n)=>(p.appendChild(n),n);
const btn=(p,label,fn,cls="")=>{const b=add(p,el("button","scene-button "+cls,label));b.onclick=fn;return b};
let toastTimer;const toast=s=>{const n=$("toast");n.textContent=s;n.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.add("hidden"),2300)};
const sparkle=(n=18)=>{const layer=$("sparkles");layer.innerHTML="";for(let i=0;i<n;i++){const s=add(layer,el("i","sparkle"));s.style.left=(5+Math.random()*90)+"%";s.style.top=(8+Math.random()*82)+"%";s.style.animationDelay=(Math.random()*.5)+"s"}setTimeout(()=>layer.innerHTML="",1500)};
const modal=(title,message,buttons)=>{const root=$("modal-root");root.innerHTML="";const shade=add(root,el("div","modal-shade")),card=add(shade,el("div","modal-card"));add(card,el("h2","",title));add(card,el("p","",message));const row=add(card,el("div","modal-actions"));buttons.forEach(x=>{const b=add(row,el("button","scene-button "+(x.primary?"primary":""),x.label));b.onclick=()=>{root.innerHTML="";x.run()}})};
const para=(s,cls="")=>add($("scene-ui"),el("p",cls,s)),heading=(s,tag="h1")=>add($("scene-ui"),el(tag,"",s));
const art=(cls)=>add($("art"),el("div",cls));
function shell(){ $("scene").className="scene scene-"+["entrance","birthday","world","garden","challenges","pause","finale"][stage];["backdrop","art","scene-ui","sparkles"].forEach(id=>$(id).innerHTML="");}
function render(){
 if(!lang){$("language-screen").classList.remove("hidden");$("game").classList.add("hidden");return}
 $("language-screen").classList.add("hidden");$("game").classList.remove("hidden");document.body.dir=lang==="ar"?"rtl":"ltr";
 $("stage-number").textContent=String(stage+1).padStart(2,"0")+" / 07";$("stage-name").textContent=t().stages[stage];$("progress-fill").style.width=((stage+1)/7*100)+"%";
 $("language-toggle").textContent=lang==="en"?"العربية":"English";$("help-button").textContent=t().help;$("bag-label").textContent=t().bag;$("back-button").textContent=t().back;$("replay-button").textContent=t().replay;$("next-button").textContent=t().next;$("restart-button").textContent=t().restart;$("bag-count").textContent=tools.length;
 $("back-button").disabled=stage===0;$("replay-button").disabled=!visited.includes(stage);$("next-button").disabled=stage===0||stage===6;shell();
 [entrance,birthday,world,garden,challenge,pause,finale][stage]();
}
function entrance(){art("frame");heading(t().welcome);para(t().intro,"subcopy");btn($("scene-ui"),t().open,()=>{$("scene-ui").innerHTML="";heading(t().ready);btn($("scene-ui"),t().play,()=>go(1),"primary")},"primary")}
function birthday(){
 art("window");art("wall-line");art("floor");["b1","b2","b3"].forEach(c=>art("balloon "+c));
 para(t().cake,"subcopy");const cakeArt=add($("art"),el("div","cake-wrap"));cakeArt.setAttribute("role","button");cakeArt.tabIndex=0;cakeArt.setAttribute("aria-label",t().cake);
 const candles=add(cakeArt,el("div","candles"));for(let i=0;i<3;i++){const c=add(candles,el("span","candle"));if(!cake)add(c,el("i","flame"))}
 ["cake-top","cake-mid","cake-bottom"].forEach(c=>add(cakeArt,el("div","cake-layer "+c)));artBow(cakeArt);
 const extinguish=()=>{if(cake)return;cake=true;save();cakeArt.querySelectorAll(".flame").forEach(x=>x.remove());sparkle(24);toast(lang==="ar"?"أطفأتِ الشموع!":"The candles are out!")};
 cakeArt.onclick=extinguish;cakeArt.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();extinguish()}};
 btn($("scene-ui"),t().next,()=>cake?go(2):toast(t().cake),"primary");
}
function artBow(parent){const bow=add(parent,el("div","cake-bow"));return bow}
const starSpots=[["16%","34%"],["39%","22%"],["70%","36%"],["83%","60%"],["48%","69%"]];
function world(){
 art("cloud c1");art("cloud c2");art("hill");art("hill h2");
 const r=add($("art"),el("img","character rainbow"));r.src="https://raw.githubusercontent.com/Caro1ine8/retals-little-world/main/rainbow-dash.png";r.alt="Rainbow Dash";
 const b=add($("art"),el("img","character buttercup"));b.src="https://raw.githubusercontent.com/Caro1ine8/retals-little-world/main/buttercup.png";b.alt="Buttercup";
 const gate=art("world-gate"+(stars.length===5?" open":""));const counter=art("star-counter");counter.textContent=stars.length+"/5 STARS";
 para(t().garden,"subcopy");
 starSpots.forEach((p,i)=>{const s=add($("art"),el("button","hidden-star"));s.style.left=p[0];s.style.top=p[1];s.setAttribute("aria-label","Hidden star "+(i+1));s.onclick=()=>{if(stars.includes(i))return;stars.push(i);save();sparkle(12);toast(t().found);render()}});
 if(stars.length===5){gate.classList.add("open");heading(t().allStars,"h2");btn($("scene-ui"),t().gate,()=>{sparkle(28);go(3)},"primary")}
}
function garden(){
 art("tree left");art("tree right");art("garden-path");art("table");
 const labels=[t().map,t().potion,t().key],classes=["pink","blue","lilac"];
 classes.forEach((c,i)=>{const box=add($("art"),el("button","gift "+c+(tools.includes(i)?" opened":"")));add(box,el("span","ribbon"));box.setAttribute("aria-label",labels[i]);box.onclick=()=>{if(tools.includes(i))return;tools.push(i);save();sparkle(15);toast(labels[i]);render()}});
 para(t().gifts,"subcopy");if(tools.length===3){heading(t().allTools,"h2");btn($("scene-ui"),t().next,()=>go(4),"primary")}
}
function challenge(){
 art("challenge-path");art("bridge");art("gate");const panel=add($("scene-ui"),el("div","challenge-panel")),step=challenges.length;
 if(step>=3){heading(t().done,"h2");btn(panel,t().cont,()=>go(5),"primary");return}
 const prompts=[t().mapPrompt,t().flowerPrompt,t().lockPrompt],hints=[t().mapHint,t().flowerHint,t().lockHint];
 add(panel,el("h2","",prompts[step]));const row=add(panel,el("div","choice-row"));
 const labels=lang==="ar"?[["طريق أ","طريق ب","طريق ج"],["الزهرة الأولى","الزهرة الثانية","الزهرة الثالثة"],["القفل الأول","القفل الثاني","القفل الثالث"]]:[["PATH A","PATH B","PATH C"],["FLOWER 1","FLOWER 2","FLOWER 3"],["LOCK 1","LOCK 2","LOCK 3"]];
 const correct=[1,2,0][step];labels[step].forEach((label,i)=>{const b=add(row,el("button","choice-tile",label));b.onclick=()=>{if(i!==correct){toast(t().wrong);return}challenges.push(step);save();sparkle(18);toast(t().done);render()}});
 btn(panel,lang==="ar"?"تلميح":"HINT",()=>toast(hints[step]),"primary");
}
function pause(){art("orb");["bf1","bf2","bf3"].forEach(c=>art("butterfly "+c));para(t().pause);setTimeout(()=>sparkle(12),500);btn($("scene-ui"),t().cont,()=>go(6),"primary")}
function finale(){
 para(t().letter,"subcopy");if(!letterOpened){const env=add($("art"),el("button","envelope"));add(env,el("span","seal"));env.setAttribute("aria-label",t().openLetter);env.onclick=()=>{letterOpened=true;render();sparkle(24)};para(t().tapEnvelope);return}
 const card=add($("scene-ui"),el("div","letter-card"));add(card,el("h2","",lang==="ar"?"إلى ريتال":"Dear Retal"));add(card,el("p","",lang==="ar"?"هذه مساحة رسالتك الشخصية. سنضيف كلماتك كما تكتبينها تمامًا.":"Your personal letter will appear here. Your exact words can be added here."));
 const photo=add($("scene-ui"),el("div","photo-frame"));add(photo,el("div","photo-placeholder",t().photo));para(lang==="ar"?"يمكنكِ إضافة جملة قصيرة أسفل الصورة لاحقًا.":"Your short sentence can be added below the photo later.","subcopy");
 btn($("scene-ui"),t().playAgain,()=>modal(t().restart,t().restartAsk,[{label:t().cancel,run:()=>{}},{label:t().confirm,primary:true,run:reset}]),"primary");
}
function go(n){if(n<0||n>6)return;stage=n;if(!visited.includes(n))visited.push(n);save();letterOpened=false;render()}
function reset(){["stage","stars","tools","cake","challenges","visited"].forEach(k=>localStorage.removeItem("retal-"+k));stage=0;stars=[];tools=[];cake=false;challenges=[];visited=[0];letterOpened=false;save();render()}
document.querySelectorAll("[data-language]").forEach(b=>b.onclick=()=>{lang=b.dataset.language;localStorage.setItem("retal-language",lang);save();render()});
$("language-toggle").onclick=()=>{lang=lang==="en"?"ar":"en";localStorage.setItem("retal-language",lang);save();render()};
$("back-button").onclick=()=>go(Math.max(0,stage-1));
$("next-button").onclick=()=>{if(stage===1)cake?go(2):toast(t().cake);else if(stage===2)stars.length===5?go(3):toast(t().garden);else if(stage===3)tools.length===3?go(4):toast(t().gifts);else if(stage===4)challenges.length===3?go(5):toast(t().wrong);else if(stage===5)go(6)};
$("replay-button").onclick=()=>{letterOpened=false;render()};
$("help-button").onclick=()=>toast(t().hints[Math.min(stage,3)]);
$("bag-button").onclick=()=>{const names=[t().map,t().potion,t().key].filter((_,i)=>tools.includes(i));toast(names.length?t().collected+": "+names.join(" • "):t().emptyBag)};
$("restart-button").onclick=()=>modal(t().restart,t().restartAsk,[{label:t().cancel,run:()=>{}},{label:t().confirm,primary:true,run:reset}]);
render();
})();