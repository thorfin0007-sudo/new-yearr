const screenIds = ["opening", "lily", "compliment", "gift", "first", "envelope", "second", "final"];
const screens = Object.fromEntries(screenIds.map((name) => [name, document.querySelector(`#screen-${name}`)]));
const chapterLabels = [
  "A LITTLE NEW YEAR SURPRISE",
  "A LITTLE THOUGHT",
  "ONE HONEST COMPLIMENT",
  "TWO LITTLE SURPRISES",
  "SURPRISE NUMBER ONE",
  "A TINY SECRET",
  "SURPRISE NUMBER TWO",
  "A WISH FOR THE YEAR AHEAD"
];
const chapter = document.querySelector("#chapter");
const progress = document.querySelector("#progress");
const giftBox = document.querySelector("#gift-box");
const envelope = document.querySelector("#envelope");
let current = 0;
let busy = false;
const backgroundSong = document.querySelector("#background-song");
document.querySelector("#start-surprise").addEventListener("click", () => {
  backgroundSong.play().catch(() => {});
}, { once: true });

function showScreen(index) {
  current = index;
  screenIds.forEach((name, i) => { screens[name].hidden = i !== index; });
  chapter.textContent = chapterLabels[index];
  progress.innerHTML = `${String(index + 1).padStart(2, "0")} <i>/</i> ${String(screenIds.length).padStart(2, "0")}`;
  busy = false;
  const heading = screens[screenIds[index]].querySelector("h1");
  if (heading) heading.focus({ preventScroll: true });
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function motionDelay(ms) {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : ms;
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => showScreen(Math.min(current + 1, screenIds.length - 1)));
});

document.querySelector("#gift-trigger").addEventListener("click", async () => {
  if (busy) return;
  busy = true;
  giftBox.classList.add("is-opening");
  await delay(motionDelay(680));
  showScreen(4);
});

document.querySelector("#envelope-trigger").addEventListener("click", async () => {
  if (busy) return;
  busy = true;
  envelope.classList.add("is-opening");
  const secondPhoto = document.querySelector("#second-photo");
  if (!secondPhoto.hasAttribute("src")) secondPhoto.src = secondPhoto.dataset.src;
  await delay(motionDelay(720));
  showScreen(6);
});

function restart() {
  giftBox.classList.remove("is-opening");
  envelope.classList.remove("is-opening");
  showScreen(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelector("#restart").addEventListener("click", restart);
document.querySelector("#brand").addEventListener("click", (event) => {
  event.preventDefault();
  restart();
});


