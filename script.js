const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#community-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#form-note').textContent =
    '表單版面已完成。若要實際收件，請再串接 Formspree、Google Forms 等表單服務。';
});
