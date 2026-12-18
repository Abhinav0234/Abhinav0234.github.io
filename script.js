'use strict';

const root = document.documentElement;
const motion = document.getElementById('motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let preference;
try {
  preference = localStorage.getItem('abhi-motion');
} catch {
  // The toggle still works for this visit when storage is disabled.
}

function updateMotion() {
  const enabled = !reducedMotion.matches && preference !== 'off';
  root.dataset.motion = enabled ? 'on' : 'off';
  motion.disabled = reducedMotion.matches;
  motion.setAttribute('aria-pressed', String(enabled));
  motion.querySelector('span').textContent = root.dataset.motion;
  motion.hidden = false;
}

motion.addEventListener('click', () => {
  preference = root.dataset.motion === 'on' ? 'off' : 'on';
  updateMotion();
  try {
    localStorage.setItem('abhi-motion', preference);
  } catch {
    // Keep the in-memory preference.
  }
});
reducedMotion.addEventListener('change', updateMotion);
updateMotion();

const time = document.querySelector('.place time');
const virginiaTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit'
});

function updateTime() {
  const now = new Date();
  time.textContent = virginiaTime.format(now);
  time.dateTime = now.toISOString();
  time.hidden = false;
  setTimeout(updateTime, 60000 - Date.now() % 60000);
}

updateTime();
document.getElementById('year').textContent = new Date().getFullYear();

// Keep the chapter menu accessible as plain links before enhancement.
const reader = document.querySelector('.reader');
const menu = reader.querySelector('.menu');
const chapterLinks = [...document.querySelectorAll('#chapters a')];
const chapters = chapterLinks.map(link => document.querySelector(link.hash));
menu.hidden = false;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
reader.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!reader.contains(event.target)) closeMenu();
});
window.matchMedia('(max-width: 46rem)').addEventListener('change', closeMenu);

let activeChapter;
function updateNavigation() {
  const bottom = Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight;
  const threshold = Math.max(reader.offsetHeight + 1, window.innerHeight * .27);
  const current = bottom ? chapters.at(-1) : chapters.findLast(chapter =>
    chapter.getBoundingClientRect().top <= threshold
  );
  if (current === activeChapter) return;
  activeChapter = current;
  chapterLinks.forEach((link, index) => {
    if (chapters[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);

// The spread and the list use the same articles. Direct links select a spread.
const reel = document.querySelector('.reel');
const picker = document.querySelector('.picker');
const projectLinks = [...picker.querySelectorAll('a')];
const projects = projectLinks.map(link => document.querySelector(link.hash));
let selected = projects[0];

function chooseProject(project) {
  selected = project;
  projects.forEach((article, index) => {
    const active = article === selected;
    article.hidden = !active && !reel.classList.contains('list');
    if (active) projectLinks[index].setAttribute('aria-current', 'true');
    else projectLinks[index].removeAttribute('aria-current');
  });
}

projectLinks.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    chooseProject(projects[index]);
    history.replaceState(null, '', link.hash);
  });
});

function followProjectLink() {
  const project = projects.find(article => '#' + article.id === location.hash);
  if (!project) return;
  chooseProject(project);
  project.scrollIntoView();
}

function setupChoices(attribute, select) {
  const buttons = document.querySelectorAll(`[data-${attribute}]`);
  buttons.forEach(button => {
    button.parentElement.hidden = false;
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      select(button.dataset[attribute]);
      updateNavigation();
    });
  });
}

setupChoices('filter', filter => {
  document.querySelectorAll('[data-category]').forEach(group => {
    group.hidden = filter !== 'all' && filter !== group.dataset.category;
  });
});

setupChoices('layout', layout => {
  const list = layout === 'list';
  reel.classList.toggle('list', list);
  picker.hidden = list;
  chooseProject(selected);
});

picker.hidden = false;
chooseProject(selected);
window.addEventListener('hashchange', followProjectLink);
followProjectLink();
updateNavigation();

// Leave direct asset links usable when native dialogs are unavailable.
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  const image = dialog.querySelector('img');
  document.querySelectorAll('[data-enlarge]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img')?.alt || 'Abhinav speaking at CyberQuest 2026';
      dialog.classList.toggle('badge', Boolean(link.closest('.honors')));
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('button')) dialog.close();
  });
}
