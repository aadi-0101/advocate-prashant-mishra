/* Interactions only. All text and contact details live in index.html */
const $ = (s) => document.querySelector(s);

/* Practice-area cards: hover (desktop) / tap (mobile) to expand */
document.querySelectorAll('.pa').forEach((card) => {
  const open = () => {
    document.querySelectorAll('.pa').forEach((x) => x.classList.remove('on'));
    card.classList.add('on');
  };
  card.onmouseenter = () => matchMedia('(hover:hover)').matches && open();
  card.onclick = open;
});

/* Back to top + mobile menu */
$('#up').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$('#bg').onclick = () => $('#nv').classList.toggle('open');
$('#nv').onclick = () => $('#nv').classList.remove('open');

/* Scroll reveal */
const reveal = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
  { threshold: 0.15 }
);
document.querySelectorAll('.rv').forEach((e) => reveal.observe(e));

/* Highlight current section in the nav */
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      document
        .querySelectorAll('#nv a')
        .forEach((a) => a.classList.toggle('on', a.getAttribute('href') == '#' + e.target.id));
    }),
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll('.sec').forEach((e) => spy.observe(e));

/* Consultation form (Web3Forms; set access_key in the hidden input in index.html) */
$('#f').onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target,
    status = $('#st');
  try {
    const res = await (
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
      })
    ).json();
    status.textContent = res.success
      ? 'Thank you. We will contact you shortly.'
      : 'Something went wrong. Please call us instead.';
    if (res.success) form.reset();
  } catch {
    status.textContent = 'Something went wrong. Please call us instead.';
  }
};

/* Metallic gold text: enable after load (two frames later) so it never paints invisible on refresh */
const goldOn = () =>
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.documentElement.classList.add('gold-on'))
  );
if (document.readyState === 'complete') goldOn();
else addEventListener('load', goldOn);
addEventListener('pageshow', (e) => e.persisted && goldOn());
