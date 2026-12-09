'use strict';

const byId = id => document.getElementById(id);
const course = CURSO.curso;
const locale = course.idioma ?? 'pt-BR';
const labels = {
  'pt-BR': {
    skip: 'Ir para o conteúdo', sections: 'Seções do curso', map: 'Percurso',
    practice: 'Prática', book: 'Livro', programPdf: 'Programa em PDF', teaching: 'Ensino', footerLinks: 'Links do rodapé',
    start: 'Começar o curso', explore: 'Ver o mapa', mapTitle: 'Mapa das aulas', searchButton: 'Buscar',
    search: 'Buscar aulas e tópicos', none: 'Nenhum resultado.', schedule: 'Cronograma', lessons: 'Aulas',
    requirement: 'Requisito', suggestion: 'Preparação sugerida', proposed: 'Sugestão',
    instruction: 'Passe o cursor ou use Tab para ver as conexões.',
    tapHint: 'Toque para destacar. Toque de novo para abrir.', tapAgain: 'Toque de novo para abrir.',
    openHint: 'Selecione um cartão para abrir o roteiro.',
    preparation: 'O que este conteúdo retoma', usedBy: 'Usos posteriores', topics: 'Tópicos da aula',
    previous: 'Voltar ao mapa', backToBook: 'Voltar às leituras', lessonBook: 'Atividade da aula',
    lessonInMap: 'Ver aula no percurso', checkAnswer: 'Conferir resposta', topicReadings: 'Trechos por tópico',
    takes: 'Retoma', usedIn: 'Usado em', connection: 'vínculo', connections: 'vínculos',
    solution: 'Ver solução', resource: 'Abrir material', light: 'Ativar tema claro', dark: 'Ativar tema escuro',
  },
  en: {
    skip: 'Skip to content', sections: 'Course sections', map: 'Map',
    practice: 'Practice', book: 'Book', programPdf: 'Syllabus PDF', teaching: 'Teaching', footerLinks: 'Footer links',
    start: 'Start the course', explore: 'See the map', mapTitle: 'Lesson map', searchButton: 'Search',
    search: 'Find lessons and topics', none: 'No results.', schedule: 'Schedule', lessons: 'Lessons',
    requirement: 'Requirement', suggestion: 'Suggested preparation', proposed: 'Suggestion',
    instruction: 'Point at a card or use Tab to see connections.',
    tapHint: 'Tap to highlight. Tap again to open.', tapAgain: 'Tap again to open.',
    openHint: 'Select a card to open the lesson.',
    preparation: 'Builds on', usedBy: 'Used later', topics: 'Lesson topics',
    previous: 'Back to the map', backToBook: 'Back to the readings', lessonBook: 'Lesson activity',
    lessonInMap: 'View lesson on the map', checkAnswer: 'Check your answer', topicReadings: 'Readings by topic',
    takes: 'Builds on', usedIn: 'Used in', connection: 'connection', connections: 'connections',
    solution: 'See solution', resource: 'Open resource', light: 'Switch to light theme', dark: 'Switch to dark theme',
  },
};
const text = labels[locale];
const lessons = new Map(CURSO.aulas.map(lesson => [lesson.id, lesson]));
const nodes = new Map();
const parents = new Map();
for (const lesson of lessons.values()) {
  nodes.set(lesson.id, lesson);
  for (const topic of lesson.topicos ?? []) {
    nodes.set(topic.id, topic);
    parents.set(topic.id, lesson);
  }
}
const book = CURSO.livro;
const bookActivities = new Map((book?.aulas ?? []).map(activity => [activity.aula, activity]));
const bookTopics = new Map((book?.topicos ?? []).map(reading => [reading.topico, reading]));
const practice = CURSO.pratica ?? [];
const practiceForLesson = new Map();
practice.forEach((activity, index) => {
  if (activity.aula && !practiceForLesson.has(activity.aula)) practiceForLesson.set(activity.aula, index);
});
const tracks = CURSO.trilhas?.length ? CURSO.trilhas : [{ titulo: text.lessons, aulas: [...lessons.keys()] }];
const successors = new Map([...nodes.keys()].map(id => [id, []]));
for (const node of nodes.values()) {
  for (const relation of node.depende_de ?? []) successors.get(relation.id).push({ ...relation, id: node.id });
}

const html = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
const shortDates = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', timeZone: 'UTC' });
const calendarDate = value => new Date(`${value}T00:00:00Z`);
const separator = ' · ';
const nodeName = node => [node.rotulo, node.titulo].filter(Boolean).join(separator);
const nodeHref = id => `#mapa/${id}`;
const nodeLink = id => `<a href="${nodeHref(id)}">${html(nodeName(nodes.get(id)))}</a>`;
const bookHref = id => `#leituras/${id}`;
const typeLabel = relation => relation.tipo === 'requisito' ? text.requirement : text.suggestion;
const badge = item => item.sugestao ? `<span class="suggestion">${text.proposed}</span>` : '';

function externalLink(record, label) {
  if (!record.url) return html(label);
  const behavior = record.baixar ? 'download' : 'target="_blank" rel="noopener"';
  const icon = record.baixar ? '↓' : '↗';
  return `<a href="${html(record.url)}" ${behavior}>${html(label)} <span aria-hidden="true">${icon}</span></a>`;
}

function lessonSection(section) {
  return `<section class="detail-group">
    <h2>${html(section.titulo)}</h2>
    ${badge(section)}
    <div class="section-body">${section.itens.map(item => `<p>${html(item)}</p>`).join('')}</div>
  </section>`;
}

function relationsBlock(title, relations) {
  if (!relations.length) return '';
  return `<section class="detail-group">
    <h2>${title}</h2>
    <ul class="relation-list">${relations.map(relation => `<li>
      ${nodeLink(relation.id)}
      <p><strong>${typeLabel(relation)}</strong>${separator}${html(relation.motivo)}</p>
    </li>`).join('')}</ul>
  </section>`;
}

function bookReadingLinks(readings) {
  return `<ul class="relation-list book-links">${readings.map(reading => `<li>${externalLink(reading, reading.titulo)}</li>`).join('')}</ul>`;
}

function bookActivity(activity) {
  return `${bookReadingLinks(activity.trechos)}
    <p class="book-prompt">${html(activity.atividade)}</p>
    <details class="book-answer">
      <summary>${text.checkAnswer}</summary>
      <p>${html(activity.resposta)}</p>
    </details>`;
}

function renderLesson(node) {
  const parent = parents.get(node.id);
  const day = (parent ?? node).data;
  const context = [node.rotulo, day && dateFormat.format(calendarDate(day))].filter(Boolean);
  const activity = bookActivities.get((parent ?? node).id);
  const reading = bookTopics.get(node.id);
  byId('detail').innerHTML = `
    <nav class="detail-nav" aria-label="${text.sections}">
      <a href="#lanes">← ${text.previous}</a>
      ${parent ? nodeLink(parent.id) : ''}
    </nav>
    ${context.length ? `<p class="overline">${html(context.join(separator))}</p>` : ''}
    <h1 id="lesson-title" tabindex="-1">${html(node.titulo)}</h1>
    ${badge(node)}
    ${node.resumo ? `<p class="summary">${html(node.resumo)}</p>` : ''}
    ${(node.secoes ?? []).map(lessonSection).join('')}
    ${node.topicos?.length ? `<section class="detail-group">
      <h2>${text.topics}</h2><ul class="relation-list">${node.topicos.map(topic => `<li>${nodeLink(topic.id)} ${badge(topic)}</li>`).join('')}</ul>
    </section>` : ''}
    ${activity && !parent ? `<section class="detail-group book-exercise"><h2>${text.book}</h2>${bookActivity(activity)}</section>` : ''}
    ${reading ? `<section class="detail-group book-exercise" aria-labelledby="topic-book-title">
      <h2 id="topic-book-title">${text.book}</h2>
      ${bookReadingLinks(reading.trechos)}
      <p class="book-prompt">${html(reading.orientacao)}</p>
    </section>` : ''}
    ${relationsBlock(text.preparation, node.depende_de ?? [])}
    ${relationsBlock(text.usedBy, successors.get(node.id))}
    <div class="detail-actions">
      ${activity && parent ? `<a class="text-link" href="${bookHref(parent.id)}">${text.lessonBook}</a>` : ''}
      ${practiceForLesson.has((parent ?? node).id) ? `<a class="text-link" href="#pratica/${(parent ?? node).id}">${text.practice} · Poliarquia</a>` : ''}
    </div>`;
}

function renderCalendar() {
  const calendar = [
    ...[...lessons.values()].map(event => ({ event, lessonId: event.id })),
    ...(CURSO.agenda ?? []).map(event => ({ event })),
  ].sort((first, second) => (first.event.data ?? '9999').localeCompare(second.event.data ?? '9999'));
  byId('agenda-list').innerHTML = calendar.map(({ event, lessonId }) => {
    const marker = event.data ? `<time datetime="${event.data}">${dateFormat.format(calendarDate(event.data))}</time>` : '';
    return `<li${marker ? '' : ' class="unmarked"'}>${marker}<div>
      ${lessonId ? nodeLink(lessonId) : `<strong>${html(event.titulo)}</strong>`}
      ${!lessonId && event.resumo ? `<p>${html(event.resumo)}</p>` : ''}
    </div></li>`;
  }).join('');
}

function bookTopicIndex(lesson) {
  const mappedTopics = (lesson.topicos ?? []).filter(topic => bookTopics.has(topic.id));
  if (!mappedTopics.length) return '';
  return `<details class="book-answer book-topic-readings">
    <summary>${text.topicReadings}</summary>
    <ul class="relation-list">${mappedTopics.map(topic => `<li class="book-topic-entry">
      ${nodeLink(topic.id)}
      ${bookReadingLinks(bookTopics.get(topic.id).trechos)}
    </li>`).join('')}</ul>
  </details>`;
}

function renderBook(id) {
  const content = byId('book-content');
  if (id) {
    const lesson = lessons.get(id);
    content.innerHTML = `<nav class="detail-nav" aria-label="${text.book}">
        <a href="#leituras">← ${text.backToBook}</a>
        <a href="${nodeHref(id)}">${text.lessonInMap}</a>
      </nav>
      <article class="book-exercise">
        <h3 id="book-lesson-title" tabindex="-1">${html(nodeName(lesson))}</h3>
        ${bookActivity(bookActivities.get(id))}
        ${bookTopicIndex(lesson)}
      </article>`;
    return byId('book-lesson-title');
  }
  content.innerHTML = `<p class="book-title">${externalLink(book, book.titulo)}</p>
    <div class="book-index">${tracks.map(track => `<section>
      <h3>${html(track.titulo)}</h3>
      <ul class="relation-list">${track.aulas.map(lessonId => `<li><a href="${bookHref(lessonId)}">${html(nodeName(lessons.get(lessonId)))}</a></li>`).join('')}</ul>
    </section>`).join('')}</div>`;
  return byId('heading-leituras');
}

function renderPractice() {
  byId('practice-list').innerHTML = practice.map((item, index) => `<article class="practice-item">
    <h4 id="atividade-${index}" tabindex="-1">${html(item.titulo)}</h4>
    ${badge(item)}
    <p>${html(item.texto)}</p>
    ${item.topico ? nodeLink(item.topico) : item.aula ? nodeLink(item.aula) : ''}
    ${item.url ? `<p>${externalLink(item, text.resource)}</p>` : ''}
    ${item.solucao ? `<details><summary>${text.solution}</summary><p>${html(item.solucao)}</p></details>` : ''}
  </article>`).join('');
}

const lanes = byId('lanes');
const canvas = byId('connections');
const mapDescription = byId('map-description');
const hasConnections = [...successors.values()].some(relations => relations.length);
const trackNodes = tracks.map(track => track.aulas.flatMap(id => [id, ...(lessons.get(id).topicos ?? []).map(topic => topic.id)]));
lanes.style.setProperty('--columns', Math.min(tracks.length, 4));
lanes.style.setProperty('--narrow-columns', Math.min(tracks.length, 3));

function mapCard(node, column, parentHeading = false) {
  const row = trackNodes[column].indexOf(node.id);
  const date = node.data ? ` <time datetime="${node.data}">${shortDates.format(calendarDate(node.data))}</time>` : '';
  const code = node.rotulo ? `<span class="node-label">${html(node.rotulo)}</span> ` : '';
  return `<a class="map-node${parentHeading ? ' lesson-heading' : ''}" data-id="${node.id}" data-column="${column}" data-row="${row}" href="${nodeHref(node.id)}">
    <span>${code}${html(node.titulo)}${date} ${badge(node)}</span>
  </a>`;
}

lanes.innerHTML = tracks.map((track, column) => `<section class="lane" aria-labelledby="track-${column}">
  <h3 id="track-${column}">${html(track.titulo)}</h3>
  <ol class="lane-lessons">${track.aulas.map(id => {
    const lesson = lessons.get(id);
    if (!lesson.topicos?.length) return `<li class="lesson-group">${mapCard(lesson, column)}</li>`;
    return `<li class="lesson-group">
      <h4>${mapCard(lesson, column, true)}</h4>
      <ul class="map-topics">${lesson.topicos.map(topic => `<li>${mapCard(topic, column)}</li>`).join('')}</ul>
    </li>`;
  }).join('')}</ol></section>`).join('');
const cards = new Map([...lanes.querySelectorAll('.map-node')].map(card => [card.dataset.id, card]));

let hovered = null;
let focused = null;
let tapped = null;
let pointerType = '';
let lastNode = null;
let edges = [];
let animation;

function trace(start, forward) {
  const reached = new Set([start]);
  const frontier = [start];
  const links = [];
  const direct = new Set();
  for (const id of frontier) {
    const relations = forward ? successors.get(id) ?? [] : nodes.get(id)?.depende_de ?? [];
    for (const relation of relations) {
      const other = relation.id;
      if (id === start) direct.add(other);
      links.push({ from: forward ? id : other, to: forward ? other : id, forward, direct: id === start });
      if (!reached.has(other)) {
        reached.add(other);
        frontier.push(other);
      }
    }
  }
  reached.delete(start);
  return { reached, links, direct };
}

function draw() {
  const plate = canvas.getBoundingClientRect();
  if (!plate.width || !plate.height) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const ratio = window.devicePixelRatio || 1;
  const width = Math.round(plate.width * ratio);
  const height = Math.round(plate.height * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, plate.width, plate.height);
  if (!edges.length) return;

  const bounds = new Map([...cards].map(([id, card]) => [id, card.getBoundingClientRect()]));
  const gap = parseFloat(getComputedStyle(lanes).columnGap);
  const style = getComputedStyle(canvas);
  const blue = style.getPropertyValue('--incoming').trim();
  const gray = style.getPropertyValue('--outgoing').trim();
  ctx.lineJoin = 'round';

  for (const { from, to, forward, direct } of edges) {
    const first = bounds.get(from);
    const last = bounds.get(to);
    const fromY = first.top + first.height / 2 - plate.top;
    const toY = last.top + last.height / 2 - plate.top;
    const same = Math.abs(first.left - last.left) < 1;
    const direction = first.left <= last.left ? 1 : -1;
    const fromX = (direction > 0 ? first.right : first.left) - plate.left;
    const toX = (same || direction < 0 ? last.right : last.left) - plate.left;
    const laneX = same ? fromX + Math.min(8, gap / 2) : (fromX + toX) / 2;
    ctx.strokeStyle = forward ? gray : blue;
    ctx.lineWidth = direct ? 1.5 : 1.1;
    ctx.globalAlpha = direct ? 1 : .72;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    if (!same && Math.abs(first.left - last.left) > first.width + 2 * gap) {
      const list = cards.get(from).closest('.lane-lessons');
      const rail = list.getBoundingClientRect().top - plate.top - 4;
      const firstGutter = fromX + direction * gap / 2;
      const lastGutter = toX - direction * gap / 2;
      ctx.lineTo(firstGutter, fromY);
      ctx.lineTo(firstGutter, rail);
      ctx.lineTo(lastGutter, rail);
      ctx.lineTo(lastGutter, toY);
    } else {
      ctx.lineTo(laneX, fromY);
      ctx.lineTo(laneX, toY);
    }
    ctx.lineTo(toX, toY);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function queueDraw() {
  cancelAnimationFrame(animation);
  animation = requestAnimationFrame(draw);
}

const count = ids => `${ids.size} ${ids.size === 1 ? text.connection : text.connections}`;
function highlight() {
  const active = tapped ?? focused ?? hovered;
  const before = trace(active, false);
  const after = trace(active, true);
  edges = active ? [...before.links, ...after.links].sort((a, b) => Number(a.direct) - Number(b.direct)) : [];
  for (const [id, card] of cards) {
    card.classList.toggle('is-active', id === active);
    card.classList.toggle('is-incoming', before.reached.has(id));
    card.classList.toggle('is-outgoing', after.reached.has(id));
    card.classList.toggle('is-indirect', (before.reached.has(id) && !before.direct.has(id)) || (after.reached.has(id) && !after.direct.has(id)));
  }
  if (active) {
    const node = nodes.get(active);
    mapDescription.innerHTML = `${node.rotulo ? `<strong>${html(node.rotulo)}</strong>` : ''}
      ${before.reached.size ? `<span class="note-incoming">${text.takes} ${count(before.reached)}</span>` : ''}
      ${after.reached.size ? `<span class="note-outgoing">${text.usedIn} ${count(after.reached)}</span>` : ''}
      ${tapped ? `<span>${text.tapAgain}</span>` : ''}`;
  } else {
    mapDescription.textContent = hasConnections
      ? (window.matchMedia('(pointer: coarse)').matches ? text.tapHint : text.instruction)
      : text.openHint;
  }
  queueDraw();
}

lanes.addEventListener('pointerdown', event => { pointerType = event.pointerType; });
lanes.addEventListener('pointercancel', () => { pointerType = ''; });
lanes.addEventListener('click', event => {
  const isTap = event.pointerType === 'touch' || (event.detail > 0 && pointerType === 'touch');
  pointerType = '';
  if (!hasConnections || !isTap || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const id = event.target.closest('.map-node')?.dataset.id ?? null;
  if (id === tapped) return;
  if (id) event.preventDefault();
  tapped = id;
  highlight();
});

for (const [id, card] of cards) {
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    tapped = null;
    hovered = id;
    highlight();
  });
  card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    hovered = null;
    highlight();
  });
  card.addEventListener('focus', () => {
    if (pointerType === 'touch') return;
    if (tapped !== id) tapped = null;
    focused = id;
    highlight();
  });
  card.addEventListener('blur', () => { focused = null; highlight(); });
}

lanes.addEventListener('keydown', event => {
  const offsets = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (!event.target.dataset.id || !Object.hasOwn(offsets, event.key)) return;
  const [across, down] = offsets[event.key];
  const track = trackNodes[Number(event.target.dataset.column) + across];
  if (!track) return;
  const row = Number(event.target.dataset.row) + down;
  const next = track[across ? Math.min(row, track.length - 1) : row];
  if (next) {
    event.preventDefault();
    cards.get(next).focus();
  }
});

const search = byId('search');
const searchResults = byId('search-results');
const searchControl = byId('map-search');
const views = ['mapa', 'cronograma', 'leituras', 'pratica'];

function getRoute(hash) {
  const [view, id] = hash.slice(1).split('/');
  if (!view || view === 'mapa') return { view: 'mapa', id: nodes.has(id) ? id : null };
  if (view === 'cronograma' || view === 'programa') return { view: 'cronograma' };
  if (view === 'pratica' && practice.length) return { view, id: practiceForLesson.has(id) ? id : null };
  if (view === 'leituras' && bookActivities.size) return { view, id: bookActivities.has(id) ? id : null };
  return null;
}

function focusAt(element) {
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: 'start' });
}

function show(route, focus) {
  if (!route) return;
  const mapIsOpen = route.view === 'mapa' && !route.id;
  const detailIsOpen = route.view === 'mapa' && Boolean(route.id);
  for (const view of views) byId(`view-${view}`).hidden = view === 'mapa' ? !mapIsOpen : view !== route.view;
  byId('hero').hidden = !mapIsOpen;
  byId('detail').hidden = !detailIsOpen;
  for (const link of document.querySelectorAll('.site-nav [data-view]')) {
    if (link.dataset.view === route.view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  hovered = null;
  focused = null;
  tapped = null;
  highlight();

  let heading = byId(`heading-${route.view}`);
  document.title = course.titulo;
  if (detailIsOpen) {
    lastNode = route.id;
    renderLesson(nodes.get(route.id));
    heading = byId('lesson-title');
    document.title = heading.textContent + separator + course.titulo;
  }
  if (route.view === 'leituras') {
    heading = renderBook(route.id);
    document.title = heading.textContent + separator + course.titulo;
  }
  if (route.view === 'pratica' && route.id) heading = byId(`atividade-${practiceForLesson.get(route.id)}`);
  if (focus) focusAt(heading);
}

function navigate(hash) {
  if (location.hash !== hash) history.pushState(null, '', hash);
  show(getRoute(hash), true);
}

function searchLessons() {
  const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  searchResults.hidden = !terms.length;
  if (!terms.length) {
    byId('search-status').textContent = '';
    return;
  }
  const titleMatches = [];
  const summaryMatches = [];
  for (const node of nodes.values()) {
    const name = normalize(nodeName(node));
    if (terms.every(term => name.includes(term))) {
      titleMatches.push(node);
    } else {
      const available = name + ' ' + normalize(node.resumo ?? '');
      if (terms.every(term => available.includes(term))) summaryMatches.push(node);
    }
  }
  const matches = [...titleMatches, ...summaryMatches].slice(0, 8);
  searchResults.innerHTML = matches.length ? matches.map(node => nodeLink(node.id)).join('') : `<p>${text.none}</p>`;
  byId('search-status').textContent = matches.map(nodeName).join(separator) || text.none;
}

function clearSearch() {
  search.value = '';
  searchLessons();
  searchControl.open = false;
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const href = event.target.closest('a[href^="#"]')?.getAttribute('href');
  if (href === '#lanes') {
    event.preventDefault();
    const fromDetail = !byId('detail').hidden;
    navigate('#mapa');
    if (fromDetail && lastNode) focusAt(cards.get(lastNode));
  } else if (href && getRoute(href)) {
    event.preventDefault();
    clearSearch();
    navigate(href);
  }
});

search.addEventListener('input', searchLessons);
search.addEventListener('focus', searchLessons);
byId('search-form').addEventListener('submit', event => {
  event.preventDefault();
  const top = searchResults.querySelector('a');
  if (!top || searchResults.hidden) return;
  const href = top.getAttribute('href');
  clearSearch();
  navigate(href);
});
searchControl.addEventListener('toggle', () => { if (searchControl.open) search.focus(); });
searchControl.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    clearSearch();
    searchControl.querySelector('summary').focus();
  }
  if (event.key === 'ArrowDown' && event.target === search && !searchResults.hidden) {
    const first = searchResults.querySelector('a');
    if (first) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.documentElement.lang = locale;
for (const item of document.querySelectorAll('[data-label]')) item.textContent = text[item.dataset.label];
for (const item of document.querySelectorAll('[data-aria]')) item.setAttribute('aria-label', text[item.dataset.aria]);
search.placeholder = text.search;
byId('brand-name').textContent = course.nome_curto ?? course.codigo ?? course.titulo;
byId('course-title').textContent = course.titulo;
byId('start-course').href = nodeHref(lessons.keys().next().value);
byId('course-summary').textContent = course.resumo ?? '';
byId('course-summary').hidden = !course.resumo;
const edition = [course.codigo, course.periodo, course.situacao].filter(Boolean);
byId('course-context').textContent = edition.join(separator);
byId('course-context').hidden = !edition.length;
const days = [...lessons.values()].map(lesson => lesson.data).filter(Boolean).sort();
const dates = [...new Set([days.at(0), days.at(-1)].filter(Boolean))];
const schedule = [dates.map(day => shortDates.format(calendarDate(day))).join('–'), course.horario].filter(Boolean);
byId('map-calendar').textContent = schedule.join(separator);
byId('map-calendar').hidden = !schedule.length;
if (course.ensino_url) {
  byId('teaching-link').href = course.ensino_url;
  byId('teaching-link').hidden = false;
}
document.querySelector('[data-view="leituras"]').hidden = !bookActivities.size;
document.querySelector('[data-view="pratica"]').hidden = !practice.length;

const themeButton = byId('theme-button');
const themeKey = `site-programa-curso:${location.pathname}:${course.codigo ?? course.titulo}:tema`;
function setTheme(value) {
  const dark = value === 'escuro';
  document.documentElement.dataset.theme = dark ? 'escuro' : 'claro';
  themeButton.setAttribute('aria-label', dark ? text.light : text.dark);
  themeButton.title = dark ? text.light : text.dark;
  queueDraw();
}
let theme = 'claro';
try { theme = localStorage.getItem(themeKey) ?? 'claro'; } catch { /* O HTML funciona sem armazenamento. */ }
setTheme(theme);
themeButton.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'escuro' ? 'claro' : 'escuro';
  setTheme(theme);
  try { localStorage.setItem(themeKey, theme); } catch { /* A escolha vale para a página atual. */ }
});

renderCalendar();
renderPractice();
if ('ResizeObserver' in window) new ResizeObserver(queueDraw).observe(lanes);
else window.addEventListener('resize', queueDraw);
window.addEventListener('hashchange', () => show(getRoute(location.hash), true));
const initial = getRoute(location.hash) ?? { view: 'mapa' };
show(initial, Boolean(initial.id || initial.view !== 'mapa'));
