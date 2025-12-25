function typingEffect(
  elementId,
  texts,
  speed = 60,
  deleteSpeed = 35,
  pause = 1500
) {
  const el = document.getElementById(elementId);
  let textIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function run() {
    const current = texts[textIndex];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIndex);
      if (charIndex > current.length) {
        setTimeout(() => (deleting = true), pause);
      }
    } else {
      el.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    setTimeout(run, deleting ? deleteSpeed : speed);
  }
  run();
}

typingEffect("typing-title", [
  ">> Welcome, Traveler <<",
  ">> Enter the archive <<",
  ">> Lore begins here <<",
]);

typingEffect(
  "typing-card",
  [
    "Story & Lore Game Content",
    "Genshin Impact • Honkai",
    "Terima kasih sudah mendukung",
  ],
  70,
  40,
  1800
);
