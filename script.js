/* ===== 元素 ===== */

const moodEmoji =
document.getElementById("moodEmoji");

const colorBox =
document.getElementById("colorBox");

/* ===== 表情 ===== */

const happyLevels = [

  "🙂",
  "😊",
  "😄",
  "😁",
  "🤩",
  "🥳"

];

const sadLevels = [

  "🙁",
  "😢",
  "😭",
  "😫",
  "😞",
  "💔"

];

/* ===== 索引 ===== */

let happyIndex = 0;
let sadIndex = 0;

/* ===== 開心 ===== */

document
.getElementById("happyBtn")
.addEventListener("click",()=>{

  if(happyIndex < happyLevels.length){

    moodEmoji.textContent =
    happyLevels[happyIndex];

    happyIndex++;
  }

  sadIndex = 0;

  colorBox.style.background =
  "linear-gradient(135deg, rgba(255,255,255,0.35), rgba(255,220,120,0.3))";

  animateEmoji();

  explode("✨");
});

/* ===== 難過 ===== */

document
.getElementById("sadBtn")
.addEventListener("click",()=>{

  if(sadIndex < sadLevels.length){

    moodEmoji.textContent =
    sadLevels[sadIndex];

    sadIndex++;
  }

  happyIndex = 0;

  colorBox.style.background =
  "linear-gradient(135deg, rgba(255,255,255,0.18), rgba(120,170,255,0.28))";

  animateEmoji();

  explode("💧");
});

/* ===== 重置 ===== */

document
.getElementById("resetBtn")
.addEventListener("click",()=>{

  moodEmoji.textContent = "😶";

  happyIndex = 0;
  sadIndex = 0;

  colorBox.style.background =
  "rgba(255,255,255,0.22)";

  animateEmoji();

  explode("🌈");
});

/* ===== emoji動畫 ===== */

function animateEmoji(){

  moodEmoji.classList.add("bounce");

  setTimeout(()=>{

    moodEmoji.classList.remove("bounce");

  },500);
}

/* ===== 粒子 ===== */

function explode(symbol){

  for(let i=0;i<22;i++){

    const particle =
    document.createElement("span");

    particle.classList.add("particle");

    particle.textContent = symbol;

    particle.style.left =
    (window.innerWidth / 2) + "px";

    particle.style.top =
    (window.innerHeight / 2) + "px";

    particle.style.setProperty(
      "--x",
      (Math.random()*600-300)+"px"
    );

    particle.style.setProperty(
      "--y",
      (Math.random()*600-300)+"px"
    );

    document.body.appendChild(particle);

    setTimeout(()=>{

      particle.remove();

    },1200);
  }
}