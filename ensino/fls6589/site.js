"use strict";

const home = document.getElementById("home");
const page = document.getElementById("page");
const themeButton = document.getElementById("theme-button");
const map = document.getElementById("course-map");
const mapGrid = document.getElementById("map-grid");
const mapNote = document.getElementById("map-note");
const mapCanvas = document.getElementById("map-lines");
const storagePrefix = "fls6589-2027:";
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });
const listFormatter = new Intl.ListFormat("pt-BR", { type: "conjunction" });

function readLocal(key) {
  try {
    return localStorage.getItem(storagePrefix + key);
  } catch {
    return null;
  }
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(storagePrefix + key, value);
  } catch {
    // Continue in memory when storage is unavailable.
  }
}

function readProgress(key, maximum) {
  try {
    const items = JSON.parse(readLocal(key));
    return new Set(items.filter((item) => Number.isInteger(item) && item >= 1 && item <= maximum));
  } catch {
    return new Set();
  }
}

const studied = readProgress("aulas", courseLessons.length);
const exercises = [...practiceQuestions, ...bookQuestions];
const reviewQuestions = [...mathReviewQuestions, ...bayesReviewQuestions];
const solved = readProgress("pratica", exercises.length);
const reviewed = readProgress("revisao", reviewQuestions.length);
const topicsByCode = new Map(courseTopics.map((topic) => [topic.code, topic]));
const topicConnections = courseTopics.flatMap((topic) =>
  topic.prerequisites.map((from) => ({ from, to: topic.code }))
);

const twoDigits = (number) => String(number).padStart(2, "0");
const lessonHref = (number) => `#aula-${twoDigits(number)}`;
const exerciseHref = (number) => `#exercicio-${twoDigits(number)}`;
const topicHref = (code) => `#topico-${code.toLowerCase()}`;
const currentPart = (number) => courseParts.find((part) => number >= part.first && number <= part.last);
const topicsForLesson = (number) => courseTopics.filter((topic) => topic.lesson === number);
const fullDate = (date) => dateFormatter.format(new Date(date));
const shortDate = (date) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;
const suggestion = '<span class="suggestion-label">Sugestão · opcional</span>';

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function setTheme(theme) {
  const isDark = theme === "escuro";
  document.documentElement.dataset.theme = isDark ? "escuro" : "claro";
  const label = isDark ? "Ativar tema claro" : "Ativar tema escuro";
  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
}

setTheme(readLocal("tema") ?? "claro");
themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "escuro" ? "claro" : "escuro";
  setTheme(theme);
  saveLocal("tema", theme);
  drawConnections();
});

function refreshMapProgress() {
  document.getElementById("lesson-progress").innerHTML = `
    <label for="map-progress">Aulas estudadas <strong>${studied.size} / ${courseLessons.length}</strong></label>
    <progress id="map-progress" max="${courseLessons.length}" value="${studied.size}"></progress>`;
  for (const link of mapGrid.querySelectorAll(".map-lesson-heading")) {
    const lesson = courseLessons[Number(link.dataset.lesson) - 1];
    const done = studied.has(lesson.number);
    link.classList.toggle("is-studied", done);
    link.setAttribute("aria-label", `Aula ${lesson.number}, ${lesson.title}, ${shortDate(lesson.date)}${done ? ", estudada" : ""}`);
    link.querySelector(".lesson-state").textContent = done ? "✓" : "";
  }
}

function renderMap() {
  mapGrid.innerHTML = courseParts.map((part) => `
    <section class="map-group" aria-labelledby="group-${part.id}">
      <header class="map-group-heading">
        <h3 id="group-${part.id}">${part.title}</h3>
      </header>
      <ol class="map-lessons" start="${part.first}">
        ${courseLessons.slice(part.first - 1, part.last).map((lesson) => `
          <li class="map-lesson-group">
            <h4 id="map-aula-${lesson.number}">
              <a class="map-lesson-heading" data-lesson="${lesson.number}" href="${lessonHref(lesson.number)}">
                <span>${lesson.short}</span>
                <time datetime="${lesson.date}">${shortDate(lesson.date)}</time>
                <span class="lesson-state" aria-hidden="true"></span>
              </a>
            </h4>
            <ul class="map-topics" aria-labelledby="map-aula-${lesson.number}">
              ${topicsForLesson(lesson.number).map((topic) => `
                <li>
                  <a class="map-topic" data-topic="${topic.code}" href="${topicHref(topic.code)}">
                    <span><span class="topic-code">${topic.code}</span> ${escapeHtml(topic.title)}</span>
                  </a>
                </li>`).join("")}
            </ul>
          </li>`).join("")}
      </ol>
    </section>`).join("");
  refreshMapProgress();
}

let hoveredTopic = null;
let focusedTopic = null;
let tappedTopic = null;
let mapPointerType = "";
let displayedConnections = [];
const mapDefaultNote = window.matchMedia("(pointer: coarse)").matches
  ? "Toque para destacar. Toque de novo para abrir."
  : mapNote.textContent;
mapNote.textContent = mapDefaultNote;

function topicSummary(codes) {
  if (codes.size > 4) return `${codes.size} tópicos`;
  return listFormatter.format(courseTopics.filter((topic) => codes.has(topic.code)).map((topic) => topic.code));
}

function drawConnections() {
  const ctx = mapCanvas.getContext("2d");
  const bounds = map.getBoundingClientRect();
  if (!ctx || bounds.width === 0) return;
  const scale = window.devicePixelRatio || 1;
  const width = Math.round(bounds.width * scale);
  const height = Math.round(bounds.height * scale);
  if (mapCanvas.width !== width || mapCanvas.height !== height) {
    mapCanvas.width = width;
    mapCanvas.height = height;
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, bounds.width, bounds.height);
  if (!displayedConnections.length) return;

  const positions = new Map([...mapGrid.querySelectorAll(".map-topic")].map((element) =>
    [element.dataset.topic, element.getBoundingClientRect()]
  ));
  const gap = Number.parseFloat(getComputedStyle(mapGrid).columnGap);
  const railY = mapGrid.querySelector(".map-lesson-group").getBoundingClientRect().top - bounds.top - 4;
  const mapStyle = getComputedStyle(map);
  const incomingColor = mapStyle.getPropertyValue("--map-incoming").trim();
  const outgoingColor = mapStyle.getPropertyValue("--map-outgoing").trim();
  ctx.lineJoin = "round";
  for (const { from, to, forward, direct } of displayedConnections) {
    const source = positions.get(from);
    const target = positions.get(to);
    const sourceY = source.top + source.height / 2 - bounds.top;
    const targetY = target.top + target.height / 2 - bounds.top;
    const fromLesson = topicsByCode.get(from).lesson;
    const toLesson = topicsByCode.get(to).lesson;
    const columnsApart = courseParts.indexOf(currentPart(toLesson)) - courseParts.indexOf(currentPart(fromLesson));
    const sameColumn = columnsApart === 0;
    const sourceX = source.right - bounds.left;
    const targetX = (sameColumn ? target.right : target.left) - bounds.left;
    ctx.strokeStyle = forward ? outgoingColor : incomingColor;
    ctx.lineWidth = direct ? 1.5 : 1.1;
    ctx.globalAlpha = direct ? 1 : .72;
    ctx.beginPath();
    const adjacent = fromLesson === toLesson && to.at(-1).charCodeAt(0) === from.at(-1).charCodeAt(0) + 1;
    if (adjacent) {
      const center = source.left + source.width / 2 - bounds.left;
      ctx.moveTo(center, source.bottom - bounds.top);
      ctx.lineTo(center, target.top - bounds.top);
    } else if (columnsApart > 1) {
      // Use both gutters and cross above the cards in the middle column.
      const sourceLane = sourceX + gap / 2;
      const targetLane = targetX - gap / 2;
      ctx.moveTo(sourceX, sourceY);
      ctx.lineTo(sourceLane, sourceY);
      ctx.lineTo(sourceLane, railY);
      ctx.lineTo(targetLane, railY);
      ctx.lineTo(targetLane, targetY);
      ctx.lineTo(targetX, targetY);
    } else {
      const lane = sameColumn ? sourceX + Math.min(8, gap / 2) : (sourceX + targetX) / 2;
      ctx.moveTo(sourceX, sourceY);
      ctx.lineTo(lane, sourceY);
      ctx.lineTo(lane, targetY);
      ctx.lineTo(targetX, targetY);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function showConnections() {
  const active = tappedTopic ?? focusedTopic ?? hoveredTopic;
  const previous = active ? courseConnectionPaths(active, false, topicConnections) : [];
  const following = active ? courseConnectionPaths(active, true, topicConnections) : [];
  displayedConnections = [
    ...previous.map((edge) => ({ ...edge, forward: false, direct: edge.to === active })),
    ...following.map((edge) => ({ ...edge, forward: true, direct: edge.from === active }))
  ];
  displayedConnections.sort((a, b) => Number(a.direct) - Number(b.direct));

  const previousCodes = new Set(previous.map((edge) => edge.from));
  const followingCodes = new Set(following.map((edge) => edge.to));
  const indirectCodes = new Set(displayedConnections.filter(({ direct }) => !direct).map((edge) =>
    edge.forward ? edge.to : edge.from
  ));
  for (const element of mapGrid.querySelectorAll(".map-topic")) {
    const code = element.dataset.topic;
    element.classList.toggle("is-active", code === active);
    element.classList.toggle("is-incoming", previousCodes.has(code));
    element.classList.toggle("is-outgoing", followingCodes.has(code));
    element.classList.toggle("is-indirect", indirectCodes.has(code));
  }
  if (active === null) {
    mapNote.textContent = mapDefaultNote;
  } else {
    mapNote.innerHTML = `
      <strong>${active}</strong>
      ${previousCodes.size ? `<span class="map-note-incoming">Retoma ${topicSummary(previousCodes)}</span>` : ""}
      ${followingCodes.size ? `<span class="map-note-outgoing">Usado em ${topicSummary(followingCodes)}</span>` : ""}
      ${tappedTopic === active ? "<span>Toque de novo para abrir.</span>" : ""}`;
  }
  drawConnections();
}

renderMap();
for (const element of mapGrid.querySelectorAll(".map-topic")) {
  const code = element.dataset.topic;
  element.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    tappedTopic = null;
    hoveredTopic = code;
    showConnections();
  });
  element.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "touch") return;
    hoveredTopic = null;
    showConnections();
  });
  element.addEventListener("focus", () => {
    if (mapPointerType === "touch") return;
    if (tappedTopic !== code) tappedTopic = null;
    focusedTopic = code;
    showConnections();
  });
  element.addEventListener("blur", () => { focusedTopic = null; showConnections(); });
}
mapGrid.addEventListener("pointerdown", (event) => { mapPointerType = event.pointerType; });
mapGrid.addEventListener("pointercancel", () => { mapPointerType = ""; });
mapGrid.addEventListener("click", (event) => {
  // Some browsers deliver a MouseEvent click after a touch pointerdown.
  const touch = event.pointerType === "touch" || (event.detail > 0 && mapPointerType === "touch");
  mapPointerType = "";
  if (!touch || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

  const code = event.target.closest(".map-topic")?.dataset.topic ?? null;
  if (code === tappedTopic) return;
  if (code) event.preventDefault();
  tappedTopic = code;
  showConnections();
});
if ("ResizeObserver" in window) new ResizeObserver(drawConnections).observe(map);

function breadcrumb(label, intermediate = "") {
  return `<nav class="breadcrumb" aria-label="Caminho">
    <a href="#percurso">Percurso</a>
    <span aria-hidden="true">/</span>
    ${intermediate}
    <span aria-current="page">${label}</span>
  </nav>`;
}

function markLesson(button, number) {
  const done = studied.has(number);
  button.setAttribute("aria-pressed", String(done));
  button.innerHTML = done
    ? '<span aria-hidden="true">✓</span> Aula estudada'
    : '<span aria-hidden="true">○</span> Marcar como estudada';
}

function exerciseIdsForLesson(number) {
  return exercises.flatMap((exercise, index) => exercise.lesson === number ? [index + 1] : []);
}

function lessonConnectionDetails(number, forward) {
  const direct = courseConnections.filter((edge) => (forward ? edge.from : edge.to) === number);
  if (!direct.length) return "";
  const title = forward ? "Aulas que usam este conteúdo" : "Aulas que esta retoma";
  return `
    <details class="lesson-connections" ${forward ? "" : "open"}>
      <summary>${title} <span class="connection-count">(${direct.length})</span></summary>
      <ul>${direct.map((edge) => {
        const other = courseLessons[(forward ? edge.to : edge.from) - 1];
        return `<li>
          <a href="${lessonHref(other.number)}">${twoDigits(other.number)} · ${other.short}</a>
          <p>${edge.reason}</p>
        </li>`;
      }).join("")}</ul>
    </details>`;
}

function topicRelationList(label, codes) {
  if (!codes.length) return "";
  return `
    <div class="topic-relations">
      <h3>${label}</h3>
      <ul>${codes.map((code) => `
        <li><a href="${topicHref(code)}">${code} · ${escapeHtml(topicsByCode.get(code).title)}</a></li>`).join("")}</ul>
    </div>`;
}

function renderLesson(number, selectedTopic = null) {
  const lesson = courseLessons[number - 1];
  const part = currentPart(number);
  const previous = courseLessons[number - 2];
  const next = courseLessons[number];
  const breadcrumbLesson = selectedTopic ? `<a href="${lessonHref(number)}">Aula ${number}</a><span aria-hidden="true">/</span>` : "";
  const topicContent = selectedTopic ? `
    <h2>O que reconstruir</h2>
    <p>${escapeHtml(selectedTopic.outcome)}</p>
    ${topicRelationList("Retoma", selectedTopic.prerequisites)}
    ${topicRelationList("Retomado em", topicConnections.filter((edge) => edge.from === selectedTopic.code).map((edge) => edge.to))}
  ` : `
    <h2>O mecanismo</h2>
    <p>${lesson.explanation}</p>
    <h2>O que reconstruir</h2>
    <ul>${lesson.work.map((item) => `<li>${item}</li>`).join("")}</ul>
  `;
  page.innerHTML = `
    ${breadcrumb(selectedTopic ? selectedTopic.code : part.title, `<span>Parte ${part.number}</span><span aria-hidden="true">/</span>${breadcrumbLesson}`)}
    <header class="page-heading lesson-heading">
      <p class="eyebrow">Aula ${twoDigits(number)} <span class="eyebrow-divider" aria-hidden="true"></span> <time datetime="${lesson.date}">${fullDate(lesson.date)}</time></p>
      <h1>${selectedTopic ? `${selectedTopic.code} · ${escapeHtml(selectedTopic.title)}` : lesson.title}</h1>
      <p>${selectedTopic ? lesson.title : lesson.question}</p>
    </header>
    <div class="lesson-layout">
      <article class="lesson-reading">
        ${topicContent}
        <nav class="lesson-topics" aria-labelledby="lesson-topics-title">
          <h2 id="lesson-topics-title">Tópicos da aula</h2>
          <ul>${topicsForLesson(number).map((topic) => `
            <li>
              <a href="${topicHref(topic.code)}"${topic.code === selectedTopic?.code ? ' aria-current="page"' : ""}>
                <span class="topic-code">${topic.code}</span> ${escapeHtml(topic.title)}
              </a>
            </li>`).join("")}</ul>
        </nav>
        <section class="lesson-practice" aria-labelledby="lesson-practice-title">
          ${suggestion}
          <h2 id="lesson-practice-title">Pratique o mecanismo</h2>
          <p>Resolva as questões desta aula e confira a explicação de cada resposta.</p>
          <div class="actions">
            <a class="button outline" href="${exerciseHref(number)}">Exercícios desta aula <span aria-hidden="true">→</span></a>
            ${number === 1 ? '<a class="line-link" href="#diagnostico">Revisar a base <span aria-hidden="true">↗</span></a>' : ""}
            ${[5, 6].includes(number) ? '<a class="line-link" href="#bayes">Revisar a regra de Bayes <span aria-hidden="true">↗</span></a>' : ""}
          </div>
        </section>
      </article>
      <aside class="reading-sidebar" aria-labelledby="reading-title">
        <h2 id="reading-title">Leituras</h2>
        <ul class="reading-list">
          ${lesson.readings.map(([key, kind, detail]) => {
            const [author, title, url] = courseReferences[key];
            return `<li>
              <span class="reading-kind">${kind}</span>
              <a href="${url}">${author} <span aria-hidden="true">↗</span></a>
              <span class="reading-title">${title}</span>
              ${detail ? `<span class="reading-detail">${detail}</span>` : ""}
            </li>`;
          }).join("")}
        </ul>
        ${lessonConnectionDetails(number, false)}
        ${lessonConnectionDetails(number, true)}
        <button type="button" class="button outline lesson-mark" id="lesson-mark"></button>
      </aside>
    </div>
    <nav class="lesson-pager" aria-label="Aula anterior e próxima aula">
      ${previous ? `<a href="${lessonHref(previous.number)}"><span>← Aula anterior</span><strong>${previous.short}</strong></a>` : '<a href="#percurso"><span>← Percurso</span><strong>Mapa do curso</strong></a>'}
      ${next ? `<a href="${lessonHref(next.number)}"><span>Próxima aula →</span><strong>${next.short}</strong></a>` : '<a href="#avaliacao"><span>Avaliação →</span><strong>Trabalho final</strong></a>'}
    </nav>`;
  const button = document.getElementById("lesson-mark");
  markLesson(button, number);
  button.addEventListener("click", () => {
    if (studied.has(number)) studied.delete(number);
    else studied.add(number);
    saveLocal("aulas", JSON.stringify([...studied]));
    markLesson(button, number);
    refreshMapProgress();
  });
}

function exerciseMatrix({ rows, columns, cells }) {
  return `<table class="exercise-matrix">
    <caption>Pagamentos na ordem linha, coluna</caption>
    <thead><tr><td></td>${columns.map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((row, index) => `<tr><th scope="row">${row}</th>${cells[index].map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
}

function questionSource({ book, locator, url, model }) {
  const { author, title, url: catalogUrl } = exerciseBooks[book];
  return `<p class="question-source">Adaptado de <a href="${url ?? catalogUrl}">${author}, <cite>${title}</cite>, ${locator}</a>.
    ${model ? `O livro atribui o modelo a <a href="${model[1]}">${model[0]}</a>.` : ""}</p>`;
}

function questionMarkup(question, id, done, expanded, isReview = false) {
  const choices = question.options?.map((text, index) => `
    <label class="answer-option">
      <input type="radio" name="answer" value="${index}" required ${done && index === question.answer ? "checked" : ""}>
      <span>${text}</span>
    </label>`).join("");
  const numericInput = `
    <div class="numeric-answer">
      <label for="answer-${id}">Sua resposta</label>
      <input id="answer-${id}" name="answer" type="text" required autocomplete="off" spellcheck="false" aria-describedby="answer-help-${id}" value="${done ? question.displayAnswer ?? String(question.answer).replace(".", ",") : ""}">
      <p id="answer-help-${id}">Use um decimal, uma fração ou um percentual. Se arredondar o percentual, use duas casas decimais.</p>
    </div>`;
  return `
    <details class="question" ${expanded ? "open" : ""}>
      <summary>
        <span class="question-title">${question.title}${question.source ? ` <small>${exerciseBooks[question.source.book].label}</small>` : ""}</span>
        <span class="quiz-status">${done ? "✓ Resolvido" : ""}</span>
        <span class="toggle-indicator" aria-hidden="true"></span>
      </summary>
      <div class="question-content">
        <form data-question="${id}">
          <fieldset>
            <legend>${question.prompt}</legend>
            ${question.matrix ? exerciseMatrix(question.matrix) : ""}
            ${choices ?? numericInput}
          </fieldset>
          <button class="button primary" type="submit">Conferir resposta</button>
          <p class="feedback ${done ? "correct" : ""}" role="status">${done ? `Resposta correta. ${question.explanation}` : ""}</p>
        </form>
        ${question.source ? questionSource(question.source) : ""}
        <a class="line-link" href="${lessonHref(question.lesson)}">${isReview ? "Retomar na aula" : "Roteiro da aula"} ${question.lesson} <span aria-hidden="true">↗</span></a>
      </div>
    </details>`;
}

function bindQuestions(questions, progress, storageKey) {
  for (const form of page.querySelectorAll("form[data-question]")) {
    const id = Number(form.dataset.question);
    const question = questions[id - 1];
    const feedback = form.querySelector(".feedback");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = new FormData(form).get("answer");
      if (value === null) return;
      const parsed = question.options ? Number(value) : readNumericAnswer(value);
      const tolerance = question.options || Number.isInteger(question.answer) ? 0 : 0.000051;
      const correct = parsed !== null && Math.abs(parsed - question.answer) <= tolerance;
      feedback.classList.toggle("correct", correct);
      feedback.classList.toggle("try-again", !correct);
      if (correct) feedback.textContent = `Resposta correta. ${question.explanation}`;
      else if (parsed === null) feedback.textContent = "Digite um número, uma fração com denominador diferente de zero ou um percentual.";
      else feedback.textContent = `Tente de novo. ${question.hint ?? "Releia as hipóteses do enunciado antes de responder novamente."}`;
      if (!correct || progress.has(id)) return;
      progress.add(id);
      saveLocal(storageKey, JSON.stringify([...progress]));
      form.closest(".question").querySelector(".quiz-status").textContent = "✓ Resolvido";
      document.getElementById("question-progress").textContent = `${progress.size} de ${questions.length} resolvidos`;
    });
  }
}

function renderPractice(selected = null) {
  if (selected) {
    const lesson = courseLessons[selected - 1];
    page.innerHTML = `
      ${breadcrumb(`Exercícios da aula ${selected}`, '<a href="#pratica">Prática</a><span aria-hidden="true">/</span>')}
      <header class="page-heading">
        <p class="eyebrow">Prática <span class="eyebrow-divider" aria-hidden="true"></span> Aula ${twoDigits(selected)}</p>
        <h1>${lesson.short}</h1>
        ${suggestion}
      </header>
      <div class="practice-list practice-single">
        ${exerciseIdsForLesson(selected).map((id, index) => questionMarkup(exercises[id - 1], id, solved.has(id), index === 0)).join("")}
      </div>
      <p class="quiz-count" id="question-progress">${solved.size} de ${exercises.length} resolvidos</p>
      <div class="actions"><a class="button outline" href="#pratica">Ver todos os exercícios <span aria-hidden="true">→</span></a></div>`;
  } else {
    page.innerHTML = `
      ${breadcrumb("Prática")}
      <header class="page-heading">
        <h1>Prática</h1>
        <p>Resolva os exercícios por aula e confira a explicação. O progresso fica salvo neste navegador.</p>
        ${suggestion}
      </header>
      <div class="practice-tools">
        <a href="#diagnostico" class="practice-tool">
          <div><strong>Revisão de base</strong><span>Matemática, probabilidade e teorema de Bayes.</span></div>
          <span class="tool-arrow" aria-hidden="true">↗</span>
        </a>
        <a href="#laboratorio" class="practice-tool">
          <div><strong>Laboratório do eleitor mediano</strong><span>Aula 7 · Altere as plataformas e compare os votos.</span></div>
          <span class="tool-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="section-heading practice-heading"><h2>Exercícios por aula</h2><p class="quiz-count" id="question-progress">${solved.size} de ${exercises.length} resolvidos</p></div>
      ${courseParts.map((part) => `
        <section class="practice-list" aria-labelledby="quiz-${part.id}">
          <h3 id="quiz-${part.id}">${part.number} · ${part.title}</h3>
          ${courseLessons.slice(part.first - 1, part.last).map((lesson) => `
            <div class="practice-lesson">
              <h4>Aula ${lesson.number} · ${lesson.short}</h4>
              ${exerciseIdsForLesson(lesson.number).map((id) => questionMarkup(exercises[id - 1], id, solved.has(id), false)).join("")}
            </div>`).join("")}
        </section>`).join("")}`;
  }
  bindQuestions(exercises, solved, "pratica");
}

function renderDiagnostic() {
  const totalMath = mathReviewQuestions.length;
  page.innerHTML = `
    ${breadcrumb("Revisão de base", '<a href="#pratica">Prática</a><span aria-hidden="true">/</span>')}
    <header class="page-heading">
      <h1>Revisão de base</h1>
      <p>Retome a matemática do início do curso e pratique como atualizar probabilidades nos jogos com informação incompleta.</p>
      ${suggestion}
      <div class="actions"><a class="button outline" href="#bayes">Ir para o teorema de Bayes</a></div>
    </header>
    <section class="practice-list review-chapter" aria-labelledby="diagnostic-title">
      <div class="section-heading practice-heading"><h2 id="diagnostic-title">Matemática do ensino médio</h2><p class="quiz-count" id="question-progress">${reviewed.size} de ${reviewQuestions.length} resolvidos</p></div>
      ${mathReviewQuestions.map((question, index) => questionMarkup(question, index + 1, reviewed.has(index + 1), false, true)).join("")}
    </section>
    <section class="practice-list review-chapter" id="bayes" aria-labelledby="bayes-title">
      <div class="section-heading"><h2 id="bayes-title">Teorema de Bayes e atualização de crenças</h2>${suggestion}</div>
      ${document.getElementById("bayes-guide").innerHTML}
      <h3>Questões de revisão</h3>
      ${bayesReviewQuestions.map((question, index) => {
        const id = totalMath + index + 1;
        return questionMarkup(question, id, reviewed.has(id), false, true);
      }).join("")}
      <div class="actions"><a class="button outline" href="#aula-05">Ir para os jogos bayesianos <span aria-hidden="true">→</span></a></div>
    </section>`;
  bindQuestions(reviewQuestions, reviewed, "revisao");
}

function voteLabel(vote) {
  if (vote === "indifferent") return "Abstenção";
  return vote.toUpperCase();
}

function plotMarkup(a, b, election) {
  const label = `Linha de políticas de zero a dez. A em ${a}, B em ${b}. Eleitores em ${listFormatter.format(modelVoters.map(String))}. O eleitor mediano está em ${modelMedian}.`;
  return `<div class="plot" role="img" aria-label="${label}">
    <div class="plot-scale">
      <span class="plot-axis"></span>
      ${[0, 2, 4, 6, 8, 10].map((tick) => `<span class="plot-tick" style="--x:${tick * 10}%">${tick}</span>`).join("")}
      ${a === b ? `<span class="candidate joint" style="--x:${a * 10}%">A/B</span>` : `
        <span class="candidate a" style="--x:${a * 10}%">A</span>
        <span class="candidate b" style="--x:${b * 10}%">B</span>`}
      ${election.midpoint === null ? "" : `<span class="plot-midpoint" style="--x:${election.midpoint * 10}%"></span>`}
      ${election.votes.map(({ ideal, vote }) => `<span class="voter ${vote} ${ideal === modelMedian ? "median" : ""}" style="--x:${ideal * 10}%"></span>`).join("")}
      <span class="median-label" style="--x:${modelMedian * 10}%">Mediano</span>
    </div>
  </div>`;
}

function electionResult({ a, b }) {
  if (a === b) return a === 0 ? "Todos se abstêm" : `Empate em ${a} a ${b}`;
  return a > b ? `A vence por ${a} a ${b}` : `B vence por ${b} a ${a}`;
}

function renderLab() {
  page.innerHTML = `
    ${breadcrumb("O eleitor mediano", '<a href="#pratica">Prática</a><span aria-hidden="true">/</span>')}
    <header class="page-heading">
      <p class="eyebrow">Laboratório · Aula 7</p>
      <h1>Onde está o eleitor mediano?</h1>
      <p>Escolha duas plataformas. Cinco eleitores votam na mais próxima de seu ponto ideal e se abstêm quando as distâncias são iguais.</p>
      ${suggestion}
    </header>
    <section class="lab-panel" aria-labelledby="lab-title">
      <div class="lab-controls">
        <h2 id="lab-title">Posições dos candidatos</h2>
        <div class="range-control">
          <label for="platform-a">Plataforma A</label><output id="a-value" for="platform-a"></output>
          <input id="platform-a" type="range" min="0" max="10" step="1" value="${initialPlatforms.a}">
        </div>
        <div class="range-control">
          <label for="platform-b">Plataforma B</label><output id="b-value" for="platform-b"></output>
          <input id="platform-b" type="range" min="0" max="10" step="1" value="${initialPlatforms.b}">
        </div>
        <button class="button outline" type="button" id="reset-platforms">Restaurar posições</button>
      </div>
      <div class="lab-results">
        <div id="lab-chart"></div>
        <p class="plot-legend">
          <span><i class="legend-dot a" aria-hidden="true"></i> Voto em A</span>
          <span><i class="legend-dot b" aria-hidden="true"></i> Voto em B</span>
          <span><i class="legend-dot indifferent" aria-hidden="true"></i> Abstenção</span>
        </p>
        <div id="lab-result" class="lab-result" role="status"></div>
      </div>
    </section>
    <div class="lab-reading">
      <section class="lesson-reading">
        <h2>Um teste mantendo B fixo</h2>
        <p>Deixe B em 8 e mova A de 3 para 2. O ponto que deixa um eleitor indiferente está exatamente no meio das duas plataformas. O que acontece quando ele coincide com o ponto ideal do mediano?</p>
        <details class="lab-explanation">
          <summary>Ver a explicação</summary>
          <p>Com A em 3, o ponto de indiferença é 5,5. Três eleitores preferem A e dois preferem B. Quando A vai para 2, o ponto de indiferença cai para 5. O eleitor mediano se abstém e a votação termina em 2 a 2. Se A e B ocuparem a mesma posição, todos se abstêm.</p>
        </details>
        <p>As plataformas são dadas neste laboratório. Para estudar a convergência, a aula 7 também modela onde os candidatos escolhem se posicionar.</p>
        <a class="line-link" href="#aula-07">Voltar à aula 7 <span aria-hidden="true">↗</span></a>
      </section>
      <section class="vote-table-wrap" aria-labelledby="vote-table-title">
        <h2 id="vote-table-title">Voto por eleitor</h2>
        <table class="vote-table">
          <thead><tr><th scope="col">Ponto ideal</th><th scope="col">Distância a A</th><th scope="col">Distância a B</th><th scope="col">Voto</th></tr></thead>
          <tbody id="voter-rows"></tbody>
        </table>
      </section>
    </div>`;
  const rangeA = document.getElementById("platform-a");
  const rangeB = document.getElementById("platform-b");
  const valueA = document.getElementById("a-value");
  const valueB = document.getElementById("b-value");
  const chart = document.getElementById("lab-chart");
  const result = document.getElementById("lab-result");
  const rows = document.getElementById("voter-rows");

  function updateLab() {
    const a = Number(rangeA.value);
    const b = Number(rangeB.value);
    valueA.value = a;
    valueB.value = b;
    const election = modelElection(a, b);
    chart.innerHTML = plotMarkup(a, b, election);
    const { totals, midpoint } = election;
    const point = midpoint === null ? "Plataformas coincidentes" : `Ponto de indiferença em ${midpoint.toLocaleString("pt-BR")}`;
    result.innerHTML = `<strong>${electionResult(totals)}</strong><span>${point} · Abstenções ${totals.indifferent}</span>`;
    rows.innerHTML = election.votes.map(({ ideal, distanceA, distanceB, vote }) => `
      <tr><th scope="row">${ideal}${ideal === modelMedian ? " · mediano" : ""}</th><td>${distanceA}</td><td>${distanceB}</td><td>${voteLabel(vote)}</td></tr>`).join("");
  }

  rangeA.addEventListener("input", updateLab);
  rangeB.addEventListener("input", updateLab);
  document.getElementById("reset-platforms").addEventListener("click", () => {
    rangeA.value = initialPlatforms.a;
    rangeB.value = initialPlatforms.b;
    updateLab();
  });
  updateLab();
}

function renderAssessment() {
  page.innerHTML = `
    ${breadcrumb("Avaliação")}
    <header class="page-heading">
      <p class="eyebrow">FLS 6589 · 1º semestre de 2027</p>
      <h1>Avaliação</h1>
      <p>Listas de exercícios nos fundamentos, seminário nas aplicações e um trabalho final de modelagem.</p>
    </header>
    <div class="assessment-grid">
      <section class="assessment-card">
        <span class="weight">30<span>%</span></span>
        <h2>Listas de exercícios</h2>
        <p>Uma lista semanal após cada uma das seis aulas de fundamentos.</p>
        <a class="line-link" href="#percurso">Ver as aulas <span aria-hidden="true">→</span></a>
      </section>
      <section class="assessment-card">
        <span class="weight">30<span>%</span></span>
        <h2>Seminário</h2>
        <p>Avaliação pela clareza da exposição, pela reconstrução correta do modelo e pela discussão dos resultados do texto indicado.</p>
      </section>
      <section class="assessment-card">
        <span class="weight">40<span>%</span></span>
        <h2>Trabalho final</h2>
        <p>Um modelo original pequeno e resolvido ou uma extensão delimitada de um modelo do curso.</p>
        <p class="deadline">Entrega até <time datetime="2027-06-30">30 de junho de 2027</time>.</p>
      </section>
    </div>
    <div class="assessment-detail">
      <section class="lesson-reading">
        <h2>O que entregar no trabalho final</h2>
        <p>De 8 a 12 páginas, além de eventual apêndice. Inclua a pergunta de pesquisa, a apresentação do modelo, a demonstração da solução e a interpretação dos resultados e da contribuição.</p>
        <a class="line-link" href="assets/programa-fls6589.pdf">Ler o programa em PDF <span aria-hidden="true">↗</span></a>
      </section>
      <section class="lesson-practice milestones" aria-labelledby="milestones-title">
        ${suggestion}
        <h2 id="milestones-title">Dois marcos para o trabalho final</h2>
        <p>Use os marcos para testar se a pergunta cabe em um modelo pequeno e resolvível.</p>
        <ol>
          <li><strong>Depois da aula 6</strong> Escreva uma página com a pergunta, os jogadores, o que cada um sabe e o conceito de solução.</li>
          <li><strong>Depois da aula 10</strong> Resolva a versão inicial do jogo. Varie uma hipótese, mantenha as demais fixas e explique o que muda no resultado.</li>
        </ol>
      </section>
    </div>`;
}

function renderRoute(navigate = false) {
  const route = location.hash.slice(1);
  const match = /^(aula|exercicio)-(0[1-9]|1[0-3])$/.exec(route);
  const topic = route.startsWith("topico-") ? topicsByCode.get(route.slice(7).toUpperCase()) : null;
  const practiceRoute = match?.[1] === "exercicio" || ["pratica", "diagnostico", "bayes", "laboratorio"].includes(route);
  const isHome = !match && !topic && !practiceRoute && route !== "avaliacao";
  if (!isHome && tappedTopic !== null) {
    tappedTopic = null;
    focusedTopic = null;
    hoveredTopic = null;
    showConnections();
  }
  home.hidden = !isHome;
  page.hidden = isHome;
  const section = route === "avaliacao" ? "avaliacao" : practiceRoute ? "pratica" : "percurso";
  for (const link of document.querySelectorAll("[data-nav]")) {
    if (link.dataset.nav === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  if (isHome) {
    refreshMapProgress();
    const anchor = route === "percurso" ? document.getElementById("percurso") : home;
    const heading = anchor.querySelector("h1, h2");
    heading.tabIndex = -1;
    if (navigate) heading.focus({ preventScroll: true });
    if (route === "percurso") anchor.scrollIntoView();
    else if (navigate) window.scrollTo(0, 0);
    document.title = "Economia Política · FLS 6589";
    return;
  }

  if (topic) renderLesson(topic.lesson, topic);
  if (match?.[1] === "aula") renderLesson(Number(match[2]));
  if (match?.[1] === "exercicio") renderPractice(Number(match[2]));
  if (route === "pratica") renderPractice();
  if (route === "diagnostico" || route === "bayes") renderDiagnostic();
  if (route === "laboratorio") renderLab();
  if (route === "avaliacao") renderAssessment();
  const chapter = route === "bayes" ? document.getElementById("bayes") : null;
  const heading = chapter ? chapter.querySelector("h2") : page.querySelector("h1");
  heading.tabIndex = -1;
  if (navigate) heading.focus({ preventScroll: true });
  if (chapter) chapter.scrollIntoView();
  else window.scrollTo(0, 0);
  document.title = `${heading.textContent} · FLS 6589`;
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  const main = document.getElementById("conteudo");
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});
window.addEventListener("hashchange", () => renderRoute(true));
renderRoute();
