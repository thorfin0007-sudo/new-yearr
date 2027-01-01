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

const giftPage = document.querySelector(".gift-page");
giftPage.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  const bounds = giftPage.getBoundingClientRect();
  giftPage.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  giftPage.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
});

const complimentCard = document.querySelector("#screen-compliment");
complimentCard.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = complimentCard.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  complimentCard.style.transform = `perspective(1000px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
});
complimentCard.addEventListener("pointerleave", () => {
  complimentCard.style.transform = "";
});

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


