import { INSPECTION_SECTIONS as sections } from './data/pre-trip-inspection.js';
import { escapeText as escape } from './keywords.js';

const itemIds = sections.flatMap(section => section.items.map(item => item.id));
const guide = document.querySelector('#guide');
const progressPrefix = 'cdl-pti-practiced-v1/';
const recallKey = 'cdl-pti-recall';
let practiced = new Set();
let recall = false;

function readProgress() {
  return new Set(itemIds.filter(id => localStorage.getItem(progressPrefix + id) === 'true'));
}

try { practiced = readProgress(); } catch { /* Older or unavailable browser storage. */ }
try { recall = localStorage.getItem(recallKey) === 'true'; } catch { /* Use study mode. */ }

function save(key, value) {
  try {
    if (value) localStorage.setItem(key, 'true');
    else localStorage.removeItem(key);
  } catch {
    document.querySelector('#save-warning').hidden = false;
  }
}

function currentSection() {
  return sections.find(section => location.hash === '#' + section.id);
}

function practicedIn(section) {
  return section.items.filter(item => practiced.has(item.id)).length;
}

function progress(count, total) {
  return `<span class="progress-caption">Машқ қилинди <strong>${count} / ${total}</strong></span>
    <progress aria-label="Машқ қилинган бандлар" value="${count}" max="${total}"></progress>`;
}

function overview() {
  const next = sections.find(section => practicedIn(section) < section.items.length);
  const complete = !next;
  return `<a class="back-link" href="./#home">← Барча мавзулар</a>
    <div class="subject-heading"><p class="eyebrow">CDL · Амалий имтиҳон</p><h1 tabindex="-1">Сафар олдидан кўрик</h1>
    <p class="guide-subtitle" lang="en">Pre-trip inspection (PTI)</p>
    <p class="intro">Тягач ва тиркамани кўрикдан ўтказишни машқ қилинг. Ҳар бир қисмни кўрсатинг, нимани текшираётганингизни инглизча айтинг ва амалда машқ қилгач, белгилаб қўйинг.</p></div>
    <div class="practice-banner">
      <div><h2>${complete ? 'Барча бандлар машқ қилинди' : 'Кўрик бўйича машқ'}</h2>${progress(practiced.size, itemIds.length)}</div>
      <a class="guide-primary" href="#${(next || sections[0]).id}">${complete ? 'Бандларни кўриб чиқиш' : practiced.size ? 'Давом этиш' : 'Машқни бошлаш'} <span aria-hidden="true">→</span></a>
    </div>
    <h2 class="library-heading">Кўрик бўлимлари</h2>
    <ol class="guide-index">${sections.map((section, index) => {
      const count = practicedIn(section);
      return `<li><a href="#${section.id}"><span class="guide-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span><strong>${escape(section.titleUz)}</strong><small lang="en">${escape(section.titleEn)}</small></span>
        <span class="index-count" aria-label="Машқ қилинди ${count} / ${section.items.length}">${count === section.items.length ? '✓ ' : ''}${count} / ${section.items.length}</span></a></li>`;
    }).join('')}</ol>
    <div class="guide-resources"><a href="./source/pti.pdf" target="_blank" rel="noopener">Асл қўлланмани очиш (PDF)</a>
      ${practiced.size ? '<button class="text-button" id="reset-practice">Белгиларни тозалаш</button>' : ''}</div>`;
}

function checkpoint(item) {
  return `<li class="checkpoint">
    <h2><span lang="en">${escape(item.labelEn)}</span><small>${escape(item.labelUz)}</small></h2>
    <details class="script" ${recall ? '' : 'open'}>
      <summary>Намунавий жавоб</summary>
      <div class="script-body"><p lang="en">${escape(item.en)}</p><p class="translation">${escape(item.uz)}</p>
        <details class="pronunciation"><summary>Инглизча талаффузи</summary><p lang="en-Cyrl">${escape(item.pron)}</p></details>
      </div>
    </details>
    <label class="practice-check"><input type="checkbox" value="${item.id}" ${practiced.has(item.id) ? 'checked' : ''}>
      <span>Машқ қилдим<span class="sr-only"> — ${escape(item.labelUz)}</span></span></label>
  </li>`;
}

function sectionView(section) {
  const idx = sections.indexOf(section);
  const previous = sections[idx - 1];
  const next = sections[idx + 1];
  return `<a class="back-link" href="#overview">← Кўрик бўлимлари</a>
    <div class="subject-heading"><p class="eyebrow">Амалий имтиҳон · PTI · ${idx + 1} / ${sections.length}</p>
    <h1 tabindex="-1">${escape(section.titleUz)}</h1><p class="guide-subtitle" lang="en">${escape(section.titleEn)}</p></div>
    <div class="practice-tools"><div id="section-progress">${progress(practicedIn(section), section.items.length)}</div>
      <label class="recall-option"><input type="checkbox" id="recall" ${recall ? 'checked' : ''}> Ёддан айтиб кўриш</label></div>
    <p class="practice-hint">${recall ? 'Аввал ўзингиз айтиб кўринг. Сўнг намунавий жавобни очиб, солиштиринг.' : 'Ҳар бир бандни овоз чиқариб айтинг. Талаффузни кўриш учун жавоб остидаги тугмани босинг.'}</p>
    ${section.id === 'air-brake-system' ? `<aside class="pressure-note"><strong>Босимни қандай айтиш керак?</strong>
      <p>PDF даги айрим мисоллар ундаги босим чегараларига мос келмайди. Машинада иккала манометрни кузатинг ва ҳақиқий кўрсаткични айтинг. Масалан, <span lang="en">“My low-air warning came on at ___ psi.”</span> Текширувда шу транспорт учун ишлаб чиқарувчи белгилаган меъёрларга амал қилинг.</p>
      <a href="https://dor.mo.gov/forms/CDL%20Manual.pdf#page=75" target="_blank" rel="noopener">Миссури CDL қўлланмаси · Ҳаво тормозлари</a></aside>` : ''}
    <ol class="checkpoints">${section.items.map(checkpoint).join('')}</ol>
    <nav class="section-nav" aria-label="Бўлимлар бўйлаб ўтиш">
      <a href="${previous ? '#' + previous.id : '#overview'}">← ${previous ? 'Олдинги бўлим' : 'Барча бўлимлар'}</a>
      <a class="guide-primary" href="${next ? '#' + next.id : '#overview'}">${next ? 'Кейинги бўлим' : 'Кўрик якуни'} <span aria-hidden="true">→</span></a>
    </nav>
    <details class="source-details"><summary>Манба саҳифалари</summary><div>
      <p>Машқлар PTI.pdf асосида тузилган. Текширувда ўз транспортингизда кўрган ҳолат ва ўлчаган қийматни айтинг.</p>
      <ul class="source-pages">${['Инглизча матн', 'Кириллча талаффуз', 'Ўзбекча таржима'].map((label, index) => {
        const page = section.page + index * 2;
        return `<li><a href="./source/pti.pdf#page=${page}" target="_blank" rel="noopener">${label} · ${page}-саҳифа</a></li>`;
      }).join('')}</ul>
    </div></details>`;
}

const title = 'Сафар олдидан кўрик (PTI) · Миссури CDL';
function render() {
  const section = currentSection();
  guide.innerHTML = section ? sectionView(section) : overview();
  document.title = section ? section.titleUz + ' · ' + title : title;
}

guide.addEventListener('change', event => {
  if (event.target.id === 'recall') {
    recall = event.target.checked;
    save(recallKey, recall);
    render();
    document.querySelector('#recall').focus({ preventScroll: true });
  } else if (event.target.matches('.practice-check input')) {
    const id = event.target.value;
    if (event.target.checked) practiced.add(id);
    else practiced.delete(id);
    save(progressPrefix + id, event.target.checked);
    const section = currentSection();
    const count = practicedIn(section);
    document.querySelector('#section-progress').innerHTML = progress(count, section.items.length);
    document.querySelector('#announcement').textContent = `${section.items.length} та банддан ${count} таси машқ қилинди.`;
  }
});

guide.addEventListener('click', event => {
  if (event.target.id === 'reset-practice' && window.confirm('Сафар олди кўригидаги барча машқ белгиларини тозалайсизми?')) {
    for (const id of practiced) save(progressPrefix + id, false);
    practiced.clear();
    render();
    document.querySelector('.guide-primary').focus();
  }
});

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#skills-main').focus();
});
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
  guide.querySelector('h1').focus({ preventScroll: true });
});
window.addEventListener('storage', event => {
  if (event.key === null || event.key === recallKey) {
    try { recall = localStorage.getItem(recallKey) === 'true'; } catch { return; }
    if (currentSection()) render();
  }
  if (event.key === null || event.key.startsWith(progressPrefix)) {
    try { practiced = readProgress(); } catch { return; }
    if (currentSection()) {
      guide.querySelectorAll('.practice-check input').forEach(input => { input.checked = practiced.has(input.value); });
      const section = currentSection();
      document.querySelector('#section-progress').innerHTML = progress(practicedIn(section), section.items.length);
    } else render();
  }
});
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
