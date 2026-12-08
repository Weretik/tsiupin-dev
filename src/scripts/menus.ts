// Closes the native <details> menus marked data-sub (main menu, mobile panel, language list) on an outside click,
// on Escape and after following a link. Without JavaScript they still open and close by their own button.
const subs = [...document.querySelectorAll<HTMLDetailsElement>('[data-sub]')];
const closeAll = (except?: Element) => subs.forEach((d) => { if (d !== except) d.open = false; });
document.addEventListener('click', (e) => {
  const target = e.target as Element;
  const inside = subs.find((d) => d.contains(target));
  closeAll(inside);
  if (inside && target.closest('a')) inside.open = false;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
