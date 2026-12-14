import { INSPECTION_SECTIONS as sections } from './data/pre-trip-inspection.js';
import { escapeText as escape } from './keywords.js';
import { createProgress } from './pti-progress.js';

const cards = sections.flatMap(section => section.items.map((item, index) => ({ section, item, index })));
const byId = new Map(cards.map(card => [card.item.id, card]));
const guide = document.querySelector('#guide');
let storage;
try { storage = window.localStorage; } catch { /* Keep practice available in this tab. */ }
const progress = createProgress(sections, storage);
const baseTitle = 'Сафар олдидан кўрик';
const number = index => String(index + 1).padStart(2, '0');
const learnUrl = (card, mode = 'learn') => `#${mode}/${card.section.id}/${card.item.id}`;
const reviewUrl = card => '#review/' + card.item.id;
const resumedCard = () => byId.get(progress.getPosition());
let route;
let phase;
let slow = false;
let repeat = false;
let playback;

function firstIn(section) {
  const item = section.items.find(item => progress.get(item.id) !== 'known') || section.items[0];
  return byId.get(item.id);
}

function resolveRoute() {
  const [mode, sectionId, itemId] = location.hash.slice(1).split('/');
  const section = sections.find(entry => entry.id === sectionId);
  const card = byId.get(itemId);
  if (['overview', 'review-end'].includes(mode)) return { mode };
  if (mode === 'finish' && section) return { mode, section, reciting: itemId === 'recite' };
  if (mode === 'review') {
    const target = byId.get(sectionId);
    if (target && progress.get(target.item.id) === 'again') return { mode, card: target };
    const first = cards.find(card => progress.get(card.item.id) === 'again');
    return first ? { mode, card: first } : { mode: 'review-end' };
  }
  if (['recite', 'learn'].includes(mode) && section) {
    return { mode, card: card?.section === section ? card : firstIn(section) };
  }
  const legacySection = sections.find(section => section.id === mode);
  return { mode: 'learn', card: legacySection ? firstIn(legacySection) : resumedCard() };
}

function openRoute(focus = true) {
  route = resolveRoute();
  phase = ['review', 'recite'].includes(route.mode) ? 'recall' : 'study';
  if (route.mode === 'finish') {
    const nextSection = sections[sections.indexOf(route.section) + 1];
    if (nextSection) progress.setPosition(nextSection.items[0].id);
  }
  if (route.card) {
    const url = route.mode === 'review' ? reviewUrl(route.card) : learnUrl(route.card, route.mode);
    if (location.hash !== url) history.replaceState(null, '', url);
    if (route.mode !== 'review') progress.setPosition(route.card.item.id);
  }
  render();
  if (focus) {
    window.scrollTo(0, 0);
    guide.querySelector('h1').focus({ preventScroll: true });
  }
}

function progressBar(count, total) {
  return `<progress aria-label="Ёдда қолган иборалар" value="${count}" max="${total}"></progress>`;
}

function lessonList(statuses, current) {
  return `<ol class="lesson-list">${sections.map((section, index) => {
    const known = section.items.filter(item => statuses.get(item.id) === 'known').length;
    const complete = known === section.items.length;
    return `<li><a href="${learnUrl(firstIn(section))}" ${current === section ? 'aria-current="step"' : ''}>
      <span class="lesson-num" aria-hidden="true">${complete ? '✓' : number(index)}</span>
      <span>${escape(section.titleUz)}</span><small aria-label="${section.items.length} та иборадан ${known} таси ёдда">${known}/${section.items.length}</small></a></li>`;
  }).join('')}</ol>`;
}

function reviewLink(again) {
  return again.length ? `<a class="review-link" href="${reviewUrl(again[0])}">Қийин ибораларни такрорлаш <strong>${again.length}</strong></a>` : '';
}

function pathPanel(statuses, again, current) {
  const known = [...statuses.values()].filter(status => status === 'known').length;
  return `<nav class="path-panel" aria-label="Кўрик бўлимлари">
    <h2>Кўрик режаси</h2>
    <p class="count-line">Ёдда қолди <strong>${known} / ${cards.length}</strong></p>
    ${progressBar(known, cards.length)}
    ${reviewLink(again)}${lessonList(statuses, current)}</nav>`;
}

function nextUrl(card, mode, again) {
  if (mode === 'review') {
    const index = again.findIndex(entry => entry === card);
    return index !== -1 && again[index + 1] ? reviewUrl(again[index + 1]) : '#review-end';
  }
  const next = card.section.items[card.index + 1];
  return next ? learnUrl(byId.get(next.id), mode) : '#finish/' + card.section.id + (mode === 'recite' ? '/recite' : '');
}

function language(label, text, lang, css) {
  return `<div class="language-block ${css}"><dt>${label}</dt><dd lang="${lang}">${escape(text)}</dd>
    ${lang === 'en' ? `<dd class="listen-tools">
      <button type="button" class="listen" data-action="listen">
        <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">
          <path class="speaker" d="M3 9h4l5-4v14l-5-4H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
          <rect class="stop" x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>
        </svg>
        <span>Тинглаш</span>
      </button>
      <label><input id="slow" type="checkbox" ${slow ? 'checked' : ''}> Секин</label>
      <label><input id="repeat" type="checkbox" ${repeat ? 'checked' : ''}> Такрорлаш</label>
      <span class="listen-error" role="status"></span>
    </dd>` : ''}
  </div>`;
}

function stopPlayback() {
  if (!playback) return;
  const { audio, button } = playback;
  playback = null;
  audio.pause();
  button.classList.remove('playing');
  button.querySelector('span').textContent = 'Тинглаш';
}

function playEnglish(button) {
  if (playback) {
    stopPlayback();
    return;
  }
  if (!route.card || phase === 'recall') return;
  const message = guide.querySelector('.listen-error');
  message.textContent = '';
  const audio = new Audio(`./assets/pti-en/${route.card.item.id}.mp3`);
  playback = { audio, button };
  audio.loop = repeat;
  audio.playbackRate = slow ? 0.8 : 1;
  button.classList.add('playing');
  button.querySelector('span').textContent = 'Тўхтатиш';
  const failed = () => {
    if (playback?.audio !== audio) return;
    stopPlayback();
    message.textContent = 'Овозни эшитиб бўлмади. Қайта уриниб кўринг.';
  };
  audio.onended = () => {
    if (playback?.audio === audio) stopPlayback();
  };
  audio.onerror = failed;
  audio.play().catch(failed);
}

function actionButtons() {
  if (phase === 'study') return '<button class="cta" data-action="recall">Ёддан айтиб кўриш <span aria-hidden="true">→</span></button>';
  if (phase === 'recall') return '<button class="cta" data-action="reveal">Жавобни очиш</button>';
  return '<button class="again-button" data-rating="again">Яна машқ қиламан</button><button class="cta" data-rating="known">Ёдда қолди <span aria-hidden="true">✓</span></button>';
}

function sourcePanel(section) {
  // The instrument photo and labeled trailer diagram accompany these parts of the handout.
  let figure;
  if (['air-brake-system', 'cab-controls'].includes(section.id)) {
    figure = { file: 'pti-dashboard.jpg', label: 'Асбоблар панели', alt: 'Асбоблар панелидаги катта ва кичик ўлчов асбоблари' };
  } else if (['cab-and-frames', 'coupling-connections', 'trailer-exterior'].includes(section.id)) {
    figure = { file: 'pti-trailer.jpg', label: 'Тягач ва тиркама қисмлари', alt: 'Тиркама рамаси, таянч оёқлари, дастаси, нур қайтаргичлар ва чироқлар ён томондан кўрсатилган' };
  }
  const links = ['Инглизча', 'Талаффуз', 'Ўзбекча'].map((label, i) => {
    const page = section.page + i * 2;
    return `<a href="./source/pti.pdf#page=${page}" target="_blank" rel="noopener">${label} · ${page}-бет</a>`;
  });
  return `<details class="source-links"><summary>${figure ? figure.label + ' · расм ва манба' : 'PTI.pdf · Манба саҳифалари'}</summary>
    ${figure ? `<a class="source-figure" href="./assets/${figure.file}" target="_blank" rel="noopener" aria-label="${figure.label} расмини катта кўриш"><img src="./assets/${figure.file}" alt="${figure.alt}" loading="lazy"></a>` : ''}
    <p>${links.join('')}</p></details>`;
}

function cardView(card, again) {
  const { section, item, index } = card;
  const inReview = route.mode === 'review';
  const stages = route.mode === 'learn' ? ['study', 'recall', 'compare'] : ['recall', 'compare'];
  const position = inReview ? again.indexOf(card) + 1 : index + 1;
  const total = inReview ? again.length : section.items.length;
  const previous = inReview ? again[position - 2] : byId.get(section.items[index - 1]?.id);
  const selectItems = inReview ? again.map(c => c.item) : section.items;
  const heading = inReview ? 'Қийин ибораларни такрорлаш' : section.titleUz;
  return `<article class="workbook">
    <header class="lesson-head">
      <div class="lesson-meta"><a href="#overview">Кўрик режаси</a><span aria-hidden="true">/</span>
        <span>${inReview ? 'Такрорлаш' : (sections.indexOf(section) + 1) + '-бўлим'}</span></div>
      <h1 tabindex="-1">${escape(heading)}</h1>
    </header>
    <div class="card-toolbar"><label class="jump-label">Ибора
      <select id="jump" aria-label="Иборани танланг">${selectItems.map((option, i) =>
        `<option value="${option.id}" ${option === item ? 'selected' : ''}>${i + 1}. ${escape(option.labelUz)}</option>`).join('')}</select></label>
      <span class="page-counter">${position} / ${total}</span></div>
    <div class="card-sheet" data-phase="${phase}">
      <div class="card-stage"><span>${stages.indexOf(phase) + 1} / ${stages.length}</span>
        ${phase === 'study' ? 'Тингланг ва овоз чиқариб ўқинг' : phase === 'recall' ? 'Инглизча ёддан айтинг' : 'Жавобингиз билан солиштиринг'}</div>
      <dl class="phrases">
      ${phase !== 'recall' ? language('Инглизча', item.en, 'en', 'phrase-en') + language('Кириллча талаффузи', item.pron, 'en-Cyrl', 'phrase-pron') : ''}
      ${language('Ўзбекча маъноси', item.uz, 'uz-Cyrl', 'phrase-uz')}
      </dl><div class="card-actions">${actionButtons()}</div>
    </div>
    <nav class="turn-page" aria-label="Иборалар бўйлаб ўтиш">
      ${previous ? `<a href="${inReview ? reviewUrl(previous) : learnUrl(previous, route.mode)}">← Олдинги</a>` : '<span></span>'}
      <a href="${nextUrl(card, route.mode, again)}">${position === total ? 'Якун' : 'Кейинги'} →</a>
    </nav>
    ${sourcePanel(section)}
  </article>`;
}

function overview(statuses, again) {
  const known = [...statuses.values()].filter(v => v === 'known').length;
  const resume = resumedCard();
  return `<div class="overview"><header class="lesson-head"><p class="lesson-meta">CDL · Амалий имтиҳон</p>
    <h1 tabindex="-1">${baseTitle}</h1><p class="intro">${sections.length} та бўлим · ${cards.length} та ибора</p></header>
    <div class="overview-resume"><div><p class="count-line">Ёдда қолди <strong>${known} / ${cards.length}</strong></p>
      ${progressBar(known, cards.length)}</div><a class="cta" href="${learnUrl(resume)}">Машққа ўтиш →</a></div>
    <p class="oral-run"><a href="${learnUrl(cards[0], 'recite')}">Бутун кўрикни ёддан айтиш →</a></p>
    ${reviewLink(again)}${lessonList(statuses)}
    ${known || again.length || resume !== cards[0] ? '<button class="reset-link" data-action="reset">Бошидан бошлаш</button>' : ''}</div>`;
}

function finishView(statuses, again) {
  const section = route.section;
  const reviewing = route.mode === 'review-end';
  const nextSection = section && sections[sections.indexOf(section) + 1];
  const set = section ? section.items : cards.map(c => c.item);
  const known = set.filter(item => statuses.get(item.id) === 'known').length;
  const heading = reviewing ? 'Такрорлаш якуни' : section.titleUz;
  return `<article class="workbook"><header class="lesson-head"><div class="lesson-meta"><a href="#overview">Кўрик режаси</a><span>/</span><span>Якун</span></div>
    <h1 tabindex="-1">${escape(heading)}</h1></header>
    <div class="summary-sheet"><h2>${reviewing ? (again.length ? 'Яна такрорланадиган иборалар' : 'Қийин иборалар қолмади') : 'Бўлим якуни'}</h2>
    <p class="count-line">${reviewing ? 'Такрорлаш учун қолди' : 'Ёдда қолди'} <strong>${reviewing ? again.length : known + ' / ' + set.length}</strong></p>
    ${reviewing ? '' : progressBar(known, set.length)}
    <div class="summary-actions">
      ${nextSection ? `<a class="cta" href="${route.reciting ? learnUrl(byId.get(nextSection.items[0].id), 'recite') : learnUrl(firstIn(nextSection))}">Кейинги бўлим →</a>` : '<a class="cta" href="#overview">Кўрик режасига қайтиш</a>'}
      ${section ? `<a class="secondary-link" href="${learnUrl(byId.get(section.items[0].id), 'recite')}">Бўлимни ёддан айтиш</a>` : ''}
    </div>${reviewLink(again)}</div></article>`;
}

function render() {
  stopPlayback();
  const statuses = new Map(cards.map(card => [card.item.id, progress.get(card.item.id)]));
  const again = cards.filter(card => statuses.get(card.item.id) === 'again');
  if (route.mode === 'review' && !again.includes(route.card)) {
    openRoute(false);
    return;
  }
  if (route.mode === 'overview') {
    guide.innerHTML = overview(statuses, again);
  } else {
    const section = route.card?.section || route.section;
    const body = route.card ? cardView(route.card, again) : finishView(statuses, again);
    guide.innerHTML = `<div class="learning-path">${pathPanel(statuses, again, section)}<div class="practice-pane">${body}
      ${route.card && route.mode !== 'review' && again.length ? `<div class="mobile-review">${reviewLink(again)}</div>` : ''}</div></div>`;
  }
  document.title = (route.card?.item.labelUz || baseTitle) + ' · PTI';
  document.querySelector('#save-warning').hidden = !progress.saveFailed;
}

guide.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.action === 'listen') {
    playEnglish(button);
  } else if (button.dataset.action === 'reset') {
    if (window.confirm('PTI машқларидаги белгиларни тозалаб, биринчи иборадан бошлайсизми?')) {
      progress.reset();
      location.hash = learnUrl(cards[0]);
    }
  } else if (button.dataset.rating && route.card && phase === 'compare') {
    const again = cards.filter(card => progress.get(card.item.id) === 'again');
    const url = nextUrl(route.card, route.mode, again);
    progress.set(route.card.item.id, button.dataset.rating);
    document.querySelector('#announcement').textContent = button.dataset.rating === 'known' ? 'Ибора ёдда қолди.' : 'Ибора такрорлаш рўйхатига қўшилди.';
    location.hash = url;
  } else if (button.dataset.action === 'recall' || button.dataset.action === 'reveal') {
    phase = button.dataset.action === 'recall' ? 'recall' : 'compare';
    render();
    const stage = guide.querySelector('.card-stage');
    stage.setAttribute('tabindex', '-1');
    stage.focus({ preventScroll: true });
    stage.scrollIntoView({ block: 'nearest' });
  }
});

guide.addEventListener('change', event => {
  if (event.target.id === 'slow') {
    slow = event.target.checked;
    if (playback) playback.audio.playbackRate = slow ? 0.8 : 1;
  }
  if (event.target.id === 'repeat') {
    repeat = event.target.checked;
    if (playback) playback.audio.loop = repeat;
  }
  if (event.target.id !== 'jump') return;
  const card = byId.get(event.target.value);
  if (card) location.hash = route.mode === 'review' ? reviewUrl(card) : learnUrl(card, route.mode);
});

window.addEventListener('hashchange', () => openRoute());
window.addEventListener('pagehide', stopPlayback);
window.addEventListener('storage', event => {
  if (event.key === null || (event.key.startsWith('cdl-pti-') && !event.key.endsWith('/position'))) render();
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#skills-main').focus();
});
openRoute(false);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
