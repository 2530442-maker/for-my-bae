let text = document.getElementById("text");
let btn = document.getElementById("mainBtn");
let bigHeart = document.getElementById("bigHeart");
let finalText = document.getElementById("finalText");

let step = 0;

function nextStep() {
  step++;

  if (step === 1) {
    // Hide the button immediately
    btn.classList.add("hidden");

    // Fade-in new text
    text.innerHTML = "It's You sir ❤️";
    text.classList.add("fadeIn");

    startRain();

    setTimeout(() => {
      text.innerHTML = "Want to know more? 💕";
      text.classList.add("fadeIn");
      btn.innerHTML = "Yes ❤️";
      btn.classList.remove("hidden");
      btn.classList.add("fadeIn");
    }, 2000);
  }

  else if (step === 2) {
    text.classList.add("hidden");
    btn.classList.add("hidden");

    bigHeart.classList.remove("hidden");

    setTimeout(() => {
      bigHeart.classList.add("hidden");
      finalText.classList.remove("hidden");
      finalText.classList.add("fadeIn");
    }, 1500);
  }
}

/* Initial automatic text */
setTimeout(() => {
  text.innerHTML = "To the Person I Think About in Silence 🌙";
  text.classList.add("fadeIn");
}, 2000);

/* Show button after initial text */
setTimeout(() => {
  btn.classList.remove("hidden");
  btn.classList.add("fadeIn");
}, 4000);

/* Heart Rain Function */
function startRain() {
  let rain = setInterval(() => {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 50 + 30 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }, 200);

  setTimeout(() => {
    clearInterval(rain);
  }, 4000);
}