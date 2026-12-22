const heartsContainer=document.getElementById("hearts");
function nextScreen(number){document.querySelectorAll(".screen").forEach(screen=>screen.classList.remove("active"));document.getElementById("screen"+number).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
const runBtn=document.getElementById("runBtn");
let touchDodgeActive=false;
function moveRunButton(event){
  const group=document.querySelector("#screen2 .button-group");
  if(event && event.type==="touchstart"){
    touchDodgeActive=true;
    const maxLeft=Math.max(0,group.clientWidth-runBtn.offsetWidth-8);
    const maxTop=Math.max(85,group.clientHeight-runBtn.offsetHeight-8);
    runBtn.style.position="absolute";
    runBtn.style.left=Math.round(4+Math.random()*Math.max(0,maxLeft-8))+"px";
    runBtn.style.top=Math.round(78+Math.random()*Math.max(0,maxTop-78))+"px";
    runBtn.style.transform="rotate("+(Math.random()*18-9)+"deg) scale(.96)";
    runBtn.classList.add("giggle");
    return;
  }
  const maxX=Math.max(25,(group.clientWidth-runBtn.offsetWidth)/2-8);
  const x=(Math.random()>.5?1:-1)*Math.min(maxX,45+Math.random()*30);
  const y=(Math.random()>.5?1:-1)*(20+Math.random()*25);
  runBtn.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;
  runBtn.classList.add("giggle");
}
runBtn.addEventListener("pointerenter",event=>{
  if(event.pointerType==="mouse") moveRunButton(event);
});
runBtn.addEventListener("touchstart",event=>{
  event.preventDefault();
  moveRunButton(event);
},{passive:false});
runBtn.addEventListener("click",event=>{
  event.preventDefault();
  if(touchDodgeActive){touchDodgeActive=false;return;}
  moveRunButton(event);
  runBtn.textContent="ههه! نگرفتی منو 😂";
  window.setTimeout(()=>{
    runBtn.textContent="نمی‌دونم 😂";
    runBtn.classList.remove("giggle");
    runBtn.style.transform="";
  },900);
});
function startSurprise(){nextScreen(7);let number=3;const countdown=document.getElementById("countdown");const timer=setInterval(()=>{number--;if(number>0){countdown.textContent=number;}else{clearInterval(timer);countdown.textContent="💗";setTimeout(()=>{nextScreen(8);makeHearts(20);},1000);}},1000);}
let letterOpened=false;
function openLetter(){if(letterOpened)return;letterOpened=true;const envelope=document.getElementById("envelope");const content=document.getElementById("letterContent");const hint=document.getElementById("letterHint");envelope.classList.add("open");hint.textContent="یه نامه مخصوص خودته... 💗";setTimeout(()=>{content.classList.add("show");hint.textContent="امیدوارم لبخند زده باشی 🥺";makeHearts(15);},1200);}
function finalSurprise(){nextScreen(9);makeHearts(35);}
function showAmirMessage(){nextScreen(10);makeHearts(60);}
function makeHearts(amount=15){const symbols=["💗","💕","❤️","💖","🎀","✨"];for(let i=0;i<amount;i++){setTimeout(()=>{const heart=document.createElement("span");heart.className="heart";heart.textContent=symbols[Math.floor(Math.random()*symbols.length)];heart.style.left=Math.random()*100+"vw";heart.style.fontSize=(15+Math.random()*20)+"px";heart.style.animationDuration=(3+Math.random()*3)+"s";heartsContainer.appendChild(heart);setTimeout(()=>heart.remove(),6500);},i*60);}}
function celebrate(){makeHearts(100);}
setInterval(()=>{if(Math.random()>.4)makeHearts(1);},1800);
const openedNotes = new Set();
const noteCounter = document.getElementById("note-counter");
const notesNext = document.getElementById("notes-next");
document.querySelectorAll(".note-tile").forEach(tile=>{
  tile.addEventListener("click",()=>{
    const noteId=tile.dataset.note;
    document.getElementById(noteId).classList.add("show");
    tile.classList.add("opened");
    tile.querySelector("small").textContent="خونده شد ✓";
    openedNotes.add(noteId);
    noteCounter.textContent=`${["۰","۱","۲","۳"][openedNotes.size]} از ۳ یادداشت باز شده`;
    if(openedNotes.size===3){
      notesNext.disabled=false;
      notesNext.textContent="حالا بریم سراغ سورپرایز بعدی ←";
      notesNext.onclick=()=>nextScreen(5);
    }
  });
});

const comfortMessages={
  
  smile:"اینم یه یادآوری کوچولو: لبخندت قشنگه، ولی حتی وقتی نمی‌خندی هم برای من عزیزی. امیر حواسش بهته. 🌷",
  hug:"یه بغل محکم از دور برای تو، رها. کاش می‌شد همین الان کنارت بودم؛ فعلاً این پیام رو به‌جاش قبول کن. 🩵"
};
document.querySelectorAll(".comfort-choice").forEach(choice=>{
  choice.addEventListener("click",()=>{
    document.querySelectorAll(".comfort-choice").forEach(item=>item.classList.remove("chosen"));
    choice.classList.add("chosen");
    document.getElementById("comfort-message").textContent=comfortMessages[choice.dataset.comfort];
    document.getElementById("comfort-next").disabled=false;
  });
});
document.getElementById("comfort-next").addEventListener("click",()=>nextScreen(6));
let promisesChecked=0;
document.querySelectorAll(".promise-card").forEach(card=>{
  card.addEventListener("click",()=>{
    if(card.classList.contains("checked"))return;
    card.classList.add("checked");
    promisesChecked++;
    document.getElementById("promise-hint").textContent=`${["۰","۱","۲","۳"][promisesChecked]} تا از ۳ قول رو خوندی ♡`;
    if(promisesChecked===3){
      const button=document.getElementById("promise-next");
      button.disabled=false;
      button.textContent="نامه‌ت منتظرته رها ←";
    }
  });
});
document.getElementById("promise-next").addEventListener("click",startSurprise);

function sendKisses(amount=42){
  const symbols=["💋","😘","😚","💗","💕","💞"];
  for(let i=0;i<amount;i++){
    setTimeout(()=>{
      const kiss=document.createElement("span");
      kiss.className="flying-kiss";
      kiss.textContent=symbols[Math.floor(Math.random()*symbols.length)];
      kiss.style.left=(4+Math.random()*92)+"vw";
      kiss.style.setProperty("--drift",(Math.random()*100-50)+"px");
      kiss.style.fontSize=(22+Math.random()*22)+"px";
      kiss.style.animationDuration=(2.8+Math.random()*2)+"s";
      document.body.appendChild(kiss);
      setTimeout(()=>kiss.remove(),5200);
    },i*55);
  }
}

function chooseRaha(){
  const note=document.getElementById("who-footnote");
  note.textContent="معلومه که همه‌شون خودِ رهان! حالا اینم بوسای امیرررر 💋💗";
  sendKisses(85);
}
