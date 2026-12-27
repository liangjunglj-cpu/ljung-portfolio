import './folio.css';
import '../assets/viewer/compact.js'; // the facade you can turn round

/* —— page number and colour tabs follow the sheet in view —— */
const hanky = document.querySelector('.hanky');
const tea = document.getElementById('tea');
const look = document.getElementById('look');
const swatches = [...hanky.querySelectorAll('a')];

function strike(haus) {
  const { tab, tea: code, look: page } = haus.dataset;
  tea.textContent = code;
  look.textContent = page;
  hanky.classList.toggle('solo', Boolean(tab));
  for (const swatch of swatches) {
    const chosen = swatch.dataset.for === tab;
    swatch.classList.toggle('on', chosen);
    if (chosen) swatch.setAttribute('aria-current', 'true');
    else swatch.removeAttribute('aria-current');
  }
}

/* a sheet counts as current while it crosses the middle of the screen */
const marsha = new IntersectionObserver(
  (parade) => { for (const float of parade) if (float.isIntersecting) strike(float.target); },
  { rootMargin: '-50% 0px -50% 0px' }
);
document.querySelectorAll('.haus').forEach((haus) => marsha.observe(haus));

/* —— films: loaded and played only while on screen, each with a pause button —— */
const demure = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
const wake = (reel) => {
  if (!reel.src) {
    reel.src = reel.dataset.src;
    if (reel.dataset.cue) reel.currentTime = Number(reel.dataset.cue); // skip the title card on first view
  }
  return reel.play().catch(() => {});
};
const sylvia = new IntersectionObserver((parade) => {
  for (const { target: reel, isIntersecting } of parade) {
    if (!isIntersecting) reel.pause();
    else if (!reel.dataset.hushed) wake(reel);
  }
}, { threshold: 0.35 });

document.querySelectorAll('video[data-reel]').forEach((reel) => {
  const hush = reel.parentElement.querySelector('.hush');
  hush.hidden = false;
  if (demure) { reel.dataset.hushed = '1'; hush.textContent = 'Play'; }
  hush.addEventListener('click', () => {
    if (reel.dataset.hushed) { delete reel.dataset.hushed; hush.textContent = 'Pause'; wake(reel); }
    else { reel.dataset.hushed = '1'; hush.textContent = 'Play'; reel.pause(); }
  });
  sylvia.observe(reel);
});

/* —— a direct link lands again once the fonts are in, unless the reader has already moved —— */
const landing = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
if (landing) {
  let strayed = false;
  for (const move of ['wheel', 'pointerdown', 'touchstart', 'keydown']) addEventListener(move, () => { strayed = true; }, { once: true, passive: true });
  const dressed = new Promise((ready) => { if (document.readyState === 'complete') ready(); else addEventListener('load', ready); });
  Promise.all([dressed, document.fonts.ready]).then(() => { if (!strayed) landing.scrollIntoView({ behavior: 'instant' }); });
}
