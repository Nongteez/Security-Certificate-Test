const letters = 'ABCD';
const paths = {
  clipboard: 'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3m-6 0a3 3 0 0 1 6 0v2H9zM8 11h8m-8 5h8',
  reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  correct: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-14 0 3 3 5-6',
  incorrect: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9l6 6m0-6-6 6',
  previous: 'm15 18-6-6 6-6',
  next: 'm9 18 6-6-6-6',
  translate: 'm5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2h1m14 20-5-10-5 10m2-4h6',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-4',
  risk: 'M3 3v18h18M7 15l4-5 4 2 5-6',
  documents: 'M6 5H3v16h13v-3M7 2h9l5 5v11H7zM16 2v5h5M10 11h7m-7 3h7',
  ethics: 'M12 3v17M5 21h14M3 7h18M5 7l-4 7h8Zm14 0-4 7h8Z',
  layers: 'm2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5'
};

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function icon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}

function button(label, className, iconName) {
  const element = node('button', className, label);
  element.type = 'button';
  if (iconName) element.prepend(icon(iconName));
  return element;
}

function readQuestions(host) {
  const ids = new Set();
  const questions = [];
  for (const source of host.querySelectorAll(':scope > [data-review-question]')) {
    const id = source.dataset.reviewQuestion;
    const stem = source.querySelector('[data-review-stem]');
    const prompt = stem?.querySelector('strong');
    const scenario = stem?.firstChild?.nodeType === 3 ? stem.firstChild.textContent.trim() : '';
    const stemTh = source.querySelector('[data-review-stem-th]');
    const promptThEl = stemTh?.querySelector('strong');
    const scenarioTh = stemTh?.firstChild?.nodeType === 3 ? stemTh.firstChild.textContent.trim() : '';
    const promptTh = promptThEl?.textContent.trim() || (!scenarioTh ? (stemTh?.textContent.trim() || '') : '');
    const explanation = source.querySelector('[data-review-explanation]')?.textContent.trim();
    const options = Array.from(source.querySelectorAll('li[data-review-option]'), option => ({
      id: option.dataset.reviewOption,
      label: option.textContent.trim(),
      labelTh: (option.dataset.reviewOptionTh || '').trim()
    }));
    const correct = source.dataset.reviewCorrect;
    if (!id || ids.has(id) || !prompt?.textContent.trim() || !explanation ||
        options.length < 2 || options.length > letters.length ||
        options.some(option => !option.id || !option.label) ||
        new Set(options.map(option => option.id)).size !== options.length ||
        !options.some(option => option.id === correct)) return [];
    const hasTranslation = Boolean(scenarioTh || promptTh || options.some(option => option.labelTh));
    ids.add(id);
    questions.push({
      id,
      scenario,
      prompt: prompt.textContent.trim(),
      scenarioTh,
      promptTh,
      hasTranslation,
      explanation,
      options,
      correct,
      lang: stem.lang
    });
  }
  return questions;
}

function mountQuiz(host, attempts) {
  const questions = readQuestions(host);
  const id = host.dataset.readingQuiz;
  if (!id || !questions.length) return;
  const multiple = questions.length > 1;
  const hasAnyTranslation = questions.some(question => question.hasTranslation);
  const needsTranslateControl = hasAnyTranslation || questions.some(question => question.lang && question.lang !== 'th');
  const title = host.dataset.reviewTitle || 'Knowledge Check';
  const attempt = attempts.get(id) || { index: 0, answers: new Map(), incorrectOnly: false, showThai: false };
  if (typeof attempt.showThai !== 'boolean') attempt.showThai = false;
  attempts.set(id, attempt);

  host.classList.add('reading-review');
  host.setAttribute('role', 'region');
  host.setAttribute('aria-label', title);

  const header = node('div', 'rr-header');
  const titleBlock = node('div', 'rr-title');
  const heading = node('h5', '', title);
  heading.lang = 'en';
  titleBlock.append(icon('clipboard'), heading);
  const headerActions = node('div', 'rr-header-actions');
  const translateBtn = button('แปลไทย', 'rr-button rr-translate', 'translate');
  translateBtn.lang = 'th';
  translateBtn.setAttribute('aria-pressed', 'false');
  if (!hasAnyTranslation) {
    translateBtn.disabled = true;
    translateBtn.title = 'ยังไม่มีคำแปลภาษาไทยสำหรับชุดนี้';
    translateBtn.setAttribute('aria-label', 'ยังไม่มีคำแปลภาษาไทยสำหรับชุดนี้');
  }
  const reset = button('Reset', 'rr-button rr-reset', 'reset');
  reset.setAttribute('aria-label', 'Reset ' + title);
  if (needsTranslateControl) headerActions.append(translateBtn);
  headerActions.append(reset);
  header.append(titleBlock, headerActions);

  const metadata = node('div', 'rr-meta');
  metadata.lang = 'en';
  const position = node('span');
  const count = node('span');
  position.id = 'rr-' + id + '-position';
  count.id = 'rr-' + id + '-count';
  metadata.append(position, count);
  const progress = node('progress', 'rr-progress');
  progress.max = questions.length;
  progress.setAttribute('aria-label', 'Questions answered');
  const body = node('div', 'rr-body');
  const navigation = node('nav', 'rr-navigation');
  navigation.setAttribute('aria-label', 'Quiz question navigation');
  navigation.lang = 'en';
  const results = node('div', 'rr-results');
  results.lang = 'en';
  const announcement = node('div', 'rr-sr');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-atomic', 'true');
  host.replaceChildren(header);
  if (multiple) host.append(metadata, progress);
  host.append(body);
  if (multiple) host.append(navigation, results);
  host.append(announcement);

  const isCorrect = question => attempt.answers.get(question.id) === question.correct;
  const wrongIndices = () => questions.flatMap((question, index) =>
    attempt.answers.has(question.id) && !isCorrect(question) ? [index] : []);

  function go(index) {
    attempt.index = index;
    render();
    body.querySelector('.rr-prompt').focus({ preventScroll: true });
    body.querySelector('.rr-stem').scrollIntoView({ block: 'nearest' });
  }

  let syncCurrentTranslation = () => {};

  function updateTranslateButton() {
    if (!hasAnyTranslation) return;
    const active = attempt.showThai;
    translateBtn.setAttribute('aria-pressed', String(active));
    translateBtn.replaceChildren(icon('translate'), document.createTextNode(active ? 'ซ่อนคำแปล' : 'แปลไทย'));
    translateBtn.setAttribute('aria-label', (active ? 'ซ่อนคำแปลภาษาไทย ' : 'แสดงคำแปลภาษาไทย ') + title);
  }

  translateBtn.addEventListener('click', () => {
    if (!hasAnyTranslation) return;
    attempt.showThai = !attempt.showThai;
    updateTranslateButton();
    syncCurrentTranslation();
    reset.disabled = attempt.answers.size === 0 && attempt.index === 0 && !attempt.showThai;
    announcement.lang = 'th';
    announcement.textContent = attempt.showThai ? 'แสดงคำแปลภาษาไทยแล้ว' : 'ซ่อนคำแปลภาษาไทยแล้ว';
  });

  function clear() {
    attempt.answers.clear();
    attempt.incorrectOnly = false;
    attempt.showThai = false;
    updateTranslateButton();
    announcement.lang = 'en';
    announcement.textContent = 'Review reset.';
    go(0);
  }
  reset.addEventListener('click', clear);

  function updateNavigation() {
    const answered = attempt.answers.size;
    const complete = answered === questions.length;
    const correctCount = questions.filter(isCorrect).length;
    position.textContent = 'Question ' + (attempt.index + 1) + ' of ' + questions.length;
    count.textContent = answered + '/' + questions.length + ' answered';
    progress.value = answered;
    reset.disabled = answered === 0 && attempt.index === 0 && !attempt.showThai;
    if (!multiple) return;

    const indices = attempt.incorrectOnly ? wrongIndices() : questions.map((_, index) => index);
    const current = indices.indexOf(attempt.index);
    const previous = button(attempt.incorrectOnly ? 'Previous missed' : 'Previous', 'rr-button', 'previous');
    const next = button(attempt.incorrectOnly ? 'Next missed' : 'Next', 'rr-button rr-next', 'next');
    previous.disabled = current <= 0;
    next.disabled = current < 0 || current === indices.length - 1;
    previous.addEventListener('click', () => go(indices[current - 1]));
    next.addEventListener('click', () => go(indices[current + 1]));
    const steps = node('div', 'rr-steps');
    indices.forEach(index => {
      const question = questions[index];
      const state = attempt.answers.has(question.id) ? isCorrect(question) ? 'correct' : 'incorrect' : 'unanswered';
      const step = button(String(index + 1), 'rr-step');
      step.dataset.state = state;
      if (state !== 'unanswered') step.append(icon(state));
      step.setAttribute('aria-label', 'Question ' + (index + 1) + ', ' + state);
      if (index === attempt.index) step.setAttribute('aria-current', 'step');
      step.addEventListener('click', () => go(index));
      steps.append(step);
    });
    navigation.replaceChildren(steps, previous, next);

    results.hidden = !complete;
    results.replaceChildren();
    if (!complete) return;

    results.append(node('h5', '', 'Review Complete'));
    const scores = node('div', 'rr-scores');
    scores.append(node('strong', '', correctCount + ' / ' + questions.length + ' correct'),
      node('span', '', Math.round(correctCount * 100 / questions.length) + '%'));
    results.append(scores, node('p', 'rr-result-counts',
      'Correct: ' + correctCount + ' · Incorrect: ' + (questions.length - correctCount) + ' · Total: ' + questions.length));
    const actions = node('div', 'rr-result-actions');
    if (correctCount < questions.length) {
      const review = button(attempt.incorrectOnly ? 'Show all questions' : 'Review incorrect answers', 'rr-button');
      review.addEventListener('click', () => {
        attempt.incorrectOnly = !attempt.incorrectOnly;
        go(attempt.incorrectOnly ? wrongIndices()[0] : attempt.index);
        announcement.lang = 'en';
        announcement.textContent = attempt.incorrectOnly ? 'Reviewing incorrect answers.' : 'Showing all questions.';
      });
      actions.append(review);
    }
    const retry = button('Try Again', 'rr-button', 'reset');
    retry.addEventListener('click', clear);
    actions.append(retry);
    results.append(actions);
  }

  function render() {
    const question = questions[attempt.index];
    const stem = node('div', 'rr-stem');
    const prompt = node('h6', 'rr-prompt', question.prompt);
    const descriptions = multiple ? [position.id, count.id] : [];
    prompt.tabIndex = -1;
    body.lang = question.lang || 'th';
    body.replaceChildren();
    if (question.scenario) {
      const scenario = node('p', 'rr-scenario', question.scenario);
      scenario.id = 'rr-' + id + '-scenario';
      descriptions.unshift(scenario.id);
      stem.append(scenario);
    }
    if (descriptions.length) prompt.setAttribute('aria-describedby', descriptions.join(' '));
    stem.append(prompt);
    let stemThBox = null;
    let unavailableNote = null;
    if (question.scenarioTh || question.promptTh) {
      stemThBox = node('div', 'rr-stem-th');
      stemThBox.lang = 'th';
      if (question.scenarioTh) stemThBox.append(node('p', 'rr-scenario-th', question.scenarioTh));
      if (question.promptTh) stemThBox.append(node('p', 'rr-prompt-th', question.promptTh));
      stem.append(stemThBox);
    } else if (hasAnyTranslation && !question.hasTranslation) {
      unavailableNote = node('p', 'rr-translation-unavailable', 'ยังไม่มีคำแปลภาษาไทยที่ผ่านการตรวจทานสำหรับคำถามข้อนี้');
      unavailableNote.lang = 'th';
      stem.append(unavailableNote);
    }
    body.append(stem);

    const options = node('div', 'rr-options');
    const feedback = node('div', 'rr-feedback');
    feedback.lang = 'th';
    const optionThNodes = [];
    const rows = question.options.map((option, index) => {
      const row = button('', 'rr-option');
      const letter = node('span', 'rr-letter', letters[index]);
      const textWrap = node('span', 'rr-option-text');
      const label = node('span', 'rr-option-label', option.label);
      if (question.lang) label.lang = question.lang;
      textWrap.append(label);
      if (option.labelTh) {
        const labelTh = node('span', 'rr-option-th', option.labelTh);
        labelTh.lang = 'th';
        labelTh.hidden = true;
        textWrap.append(labelTh);
        optionThNodes.push(labelTh);
      }
      const status = node('span', 'rr-option-status');
      row.dataset.option = option.id;
      row.append(letter, textWrap, status);
      row.addEventListener('click', () => {
        if (attempt.answers.has(question.id)) return;
        attempt.answers.set(question.id, option.id);
        showFeedback();
        updateNavigation();
        const answer = question.options.findIndex(item => item.id === question.correct);
        announcement.lang = 'en';
        announcement.textContent = (isCorrect(question) ? 'Correct. ' : 'Incorrect. ') +
          'Answer ' + letters[answer] + ': ' + question.options[answer].label +
          (multiple && attempt.answers.size === questions.length ?
            '. Review complete. ' + questions.filter(isCorrect).length + ' of ' + questions.length + ' correct.' : '');
      });
      options.append(row);
      return { option, row, status };
    });

    function showFeedback() {
      const selection = attempt.answers.get(question.id);
      feedback.hidden = !selection;
      if (!selection) return;
      for (const { option, row, status } of rows) {
        row.setAttribute('aria-disabled', 'true');
        if (option.id === selection) row.dataset.selected = 'true';
        if (option.id === question.correct || option.id === selection) {
          const state = option.id === question.correct ? 'correct' : 'incorrect';
          row.dataset.state = state;
          const label = state === 'incorrect' ? 'Your answer · Incorrect' :
            option.id === selection ? 'Your answer · Correct' : 'Correct answer';
          status.replaceChildren(icon(state), document.createTextNode(label));
        }
      }
      const answer = question.options.findIndex(option => option.id === question.correct);
      const state = isCorrect(question) ? 'correct' : 'incorrect';
      const verdict = node('strong', 'rr-verdict', state === 'correct' ? 'Correct' : 'Incorrect');
      verdict.lang = 'en';
      verdict.prepend(icon(state));
      const key = node('strong', 'rr-answer-key', letters[answer] + ' · ' + question.options[answer].label);
      if (state === 'incorrect') {
        const correctLabel = node('span', 'rr-correct-label', 'Correct answer: ');
        correctLabel.lang = 'en';
        key.prepend(correctLabel);
      }
      feedback.dataset.state = state;
      feedback.replaceChildren(verdict, key, node('p', '', question.explanation));
    }

    syncCurrentTranslation = () => {
      const show = hasAnyTranslation && attempt.showThai;
      if (stemThBox) stemThBox.hidden = !show;
      if (unavailableNote) unavailableNote.hidden = !show;
      for (const thNode of optionThNodes) thNode.hidden = !show;
    };

    body.append(options, feedback);
    updateTranslateButton();
    syncCurrentTranslation();
    showFeedback();
    updateNavigation();
  }
  render();
}

function mountKeywordReference(host) {
  const groups = Array.from(host.querySelectorAll(':scope > [data-keyword-category]'), section => ({
    section,
    key: section.dataset.keywordCategory,
    label: section.dataset.keywordLabel,
    title: section.querySelector('h5'),
    rows: Array.from(section.querySelectorAll('tbody tr'), row => ({
      row,
      searchable: (row.textContent + ' ' + (row.dataset.keywordAliases || '')).normalize().toLocaleLowerCase()
    }))
  })).filter(group => group.title && group.label && paths[group.key] && group.rows.length);
  if (!groups.length) return;

  host.classList.add('reading-keyword-reference');
  const filters = node('div', 'rr-filters');
  const searchLabel = node('label', 'rr-field');
  const search = node('input');
  search.type = 'search';
  search.placeholder = 'เช่น MFA หรือ ความเสี่ยง';
  searchLabel.append(node('span', 'rr-field-label', 'ค้นหาคำใบ้หรือแนวคิด'), search);
  const categoryLabel = node('label', 'rr-field');
  const category = node('select');
  const all = node('option', '', 'All categories');
  all.value = '';
  category.append(all);
  categoryLabel.append(node('span', 'rr-field-label', 'หมวดหมู่'), category);
  const clear = button('Clear filters', 'rr-button', 'reset');
  filters.append(searchLabel, categoryLabel, clear);

  const status = node('p', 'rr-filter-count');
  status.setAttribute('role', 'status');
  status.lang = 'en';
  const empty = node('p', 'rr-empty', 'ไม่พบคำที่ตรงกัน ลองใช้คำอื่นหรือเลือกทุกหมวดหมู่');
  host.prepend(filters, status);
  host.append(empty);
  let total = 0;
  for (const group of groups) {
    total += group.rows.length;
    const option = node('option', '', group.label);
    option.value = group.key;
    category.append(option);
    group.title.prepend(icon(group.key));
  }

  function filter() {
    const terms = search.value.normalize().toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const group of groups) {
      let visible = 0;
      for (const { row, searchable } of group.rows) {
        row.hidden = (!!category.value && category.value !== group.key) || !terms.every(term => searchable.includes(term));
        if (!row.hidden) visible++;
      }
      group.section.hidden = visible === 0;
      matches += visible;
    }
    status.textContent = matches + ' of ' + total + ' keywords';
    empty.hidden = matches > 0;
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    search.value = '';
    category.value = '';
    filter();
    search.focus();
  });
  filter();
}

export function mountReadingReview(content, attempts) {
  for (const host of content.querySelectorAll('[data-reading-quiz]:not([data-review-ready]), [data-reading-keywords]:not([data-review-ready])')) {
    host.dataset.reviewReady = 'true';
    if (host.hasAttribute('data-reading-quiz')) mountQuiz(host, attempts);
    else mountKeywordReference(host);
  }
}
