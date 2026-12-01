const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');

const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const setOpen = (open) => {
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
};
burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
drawer.addEventListener('click', (e) => { if (e.target.tagName === 'A') setOpen(false); });
