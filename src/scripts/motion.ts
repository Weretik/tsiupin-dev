// Scroll reveal, step progress and number counters. Runs only when the head script set `.anim`
// (motion allowed and IntersectionObserver available); hidden states live in global.css under `.anim`.
const root = document.documentElement;

if (root.classList.contains('anim')) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        reveal.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  document.querySelectorAll('main section:not(#top) .w > *').forEach((el) => reveal.observe(el));

  const count = (el: HTMLElement) => {
    const text = el.textContent ?? '';
    const m = text.match(/\d+/);
    if (!m) return;
    const target = Number(m[0]);
    const [before, after] = [text.slice(0, m.index), text.slice((m.index ?? 0) + m[0].length)];
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${before}${Math.round(target * eased)}${after}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counters = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.querySelectorAll<HTMLElement>('.big').forEach(count);
        counters.unobserve(e.target);
      }
    },
    { threshold: 0.4 },
  );
  document.querySelectorAll('.proof').forEach((el) => counters.observe(el));
}
