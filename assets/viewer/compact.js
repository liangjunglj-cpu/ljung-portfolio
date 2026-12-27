/* The turnable facade. The viewer is fetched when the model comes close to the screen.
   The corset slider pulls its layers apart (the "Explode" clip runs from 1 s to 4 s),
   and the first time the model is seen it opens by itself. */
const demure = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
const TIGHT = 1, LOOSE = 4;

document.querySelectorAll('.compact').forEach((compact) => {
  const corset = compact.parentElement.querySelector('.corset');
  const lace = corset.querySelector('input');
  let touched = demure;
  const loosen = (to) => { lace.value = to; compact.currentTime = Number(to); };

  const debut = () => {
    if (touched) return;
    let cue;
    const strut = (now) => {
      if (touched) return;
      cue ??= now;
      const t = Math.min((now - cue) / 2600, 1);
      loosen(TIGHT + (LOOSE - TIGHT) * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(strut);
    };
    requestAnimationFrame(strut);
  };

  lace.addEventListener('input', () => { touched = true; loosen(lace.value); });
  compact.addEventListener('load', () => {
    loosen(touched ? LOOSE : TIGHT);
    corset.hidden = false;
    const spotlight = new IntersectionObserver((parade) => {
      if (!parade.some((float) => float.isIntersecting)) return;
      spotlight.disconnect();
      setTimeout(debut, 700);
    }, { threshold: 0.5 });
    spotlight.observe(compact);
  }, { once: true });

  /* the still prints better than the live canvas */
  addEventListener('beforeprint', () => compact.showPoster?.());
  addEventListener('afterprint', () => { if (compact.loaded) compact.dismissPoster(); });

  const mirror = new IntersectionObserver((parade) => {
    if (!parade.some((float) => float.isIntersecting)) return;
    mirror.disconnect();
    import(/* @vite-ignore */ new URL('assets/viewer/model-viewer.min.js', document.baseURI).href).catch(() => {});
  }, { rootMargin: '80% 0px' });
  mirror.observe(compact);
});
