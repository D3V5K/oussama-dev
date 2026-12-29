const profiles = {
  github: 'https://github.com/D3V5K',
  linkedin: 'https://www.linkedin.com/in/oussama-nyqech-969222349/',
  email: 'oussamanyqech@gmail.com'
};

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const links = [...nav.querySelectorAll('a')];
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
links.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// Duplicate the icon sequence for a continuous right-to-left loop.
const marquee = document.querySelector('.marquee');
const track = document.querySelector('.marquee-track');
const clone = track.firstElementChild.cloneNode(true);
clone.setAttribute('aria-hidden', 'true');
track.appendChild(clone);
const pause = document.querySelector('.pause');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (reducedMotion.matches) pause.hidden = true;
pause.addEventListener('click', () => {
  const paused = marquee.classList.toggle('paused');
  pause.setAttribute('aria-pressed', String(paused));
  pause.setAttribute('aria-label', paused ? 'Play skill animation' : 'Pause skill animation');
  pause.querySelector('.pause-text').textContent = paused ? 'Play' : 'Pause';
  pause.querySelector('.pause-icon').textContent = paused ? '▶' : 'Ⅱ';
});

document.querySelectorAll('[data-project]').forEach(button => {
  const details = document.getElementById(button.dataset.project + '-details');
  button.setAttribute('aria-controls', details.id);
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const open = details.hidden;
    details.hidden = !open;
    button.textContent = open ? 'Hide details' : 'Project details';
    button.setAttribute('aria-expanded', String(open));
  });
});

document.querySelectorAll('[data-social]').forEach(link => {
  const key = link.dataset.social;
  const value = profiles[key];
  if (value) {
    link.href = key === 'email' ? 'mailto:' + value : value;
    if (key !== 'email') { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  } else {
    link.addEventListener('click', () => {
      const note = document.querySelector('#contact-note');
      note.hidden = false;
      note.textContent = 'This profile link has not been added yet.';
    });
  }
});

const sections = [...document.querySelectorAll('main section[id]')];
function updateNavigation() {
  const offset = window.scrollY + 130;
  const active = sections.filter(section => section.offsetTop <= offset).at(-1);
  if (active) links.forEach(link => {
    const selected = link.hash === '#' + active.id;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { updateNavigation(); ticking = false; });
    ticking = true;
  }
}, {passive:true});
updateNavigation();
document.querySelector('#year').textContent = new Date().getFullYear();


// Reveal project cards as they enter the viewport, once per page load.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const projectCards = document.querySelectorAll('.project');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('project-in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  projectCards.forEach((card, index) => {
    card.style.setProperty('--reveal-delay', (index % 2) * 110 + 'ms');
    observer.observe(card);
  });
}
