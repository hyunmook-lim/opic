'use strict';

const get = id => document.getElementById(id);
const element = (tag, className, content) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
};

const storageKey = 'opic-practice-progress-v1';
const memoKeyPrefix = 'opic-practice-answer-memo-v1:';
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

const completed = loadProgress();
const recordings = new Map();
const unsavedMemos = new Map();
const byId = new Map(questions.map(question => [question.id, question]));
const byTopic = new Map();
for (const question of questions) {
  if (!byTopic.has(question.topicId)) byTopic.set(question.topicId, []);
  byTopic.get(question.topicId).push(question);
}

const categoryTabs = get('categories');
const topicList = get('topics');
const search = get('search');
const questionList = get('question-list');
const promptAudio = get('prompt-audio');
const player = get('player-template').content.firstElementChild.cloneNode(true);
get('library-player').append(player);
const promptText = get('active-prompt');
const revealButton = get('reveal');
const playButton = get('play');
const responseAudio = get('response-audio');
const recordButton = get('record');
const completeButton = get('complete');
const memoPanel = get('answer-memo');
const memoInput = get('memo-input');
const memoStatus = get('memo-status');

let category = questionBank[0];
let topicId = category.topics[0][0];
let activeQuestion = null;
let practice = null;
let playing = false;
let playRequest = 0;
let recording = null;

function showStatus(message) {
  const status = get('player-status');
  status.textContent = message;
  status.hidden = !message;
}

function syncRows() {
  for (const row of questionList.querySelectorAll('button')) {
    const selected = row.dataset.question === activeQuestion?.id;
    row.setAttribute('aria-current', String(selected));
    const icon = row.querySelector('.row-icon');
    icon.textContent = selected && playing ? '■' : completed.has(row.dataset.question) ? '✓' : '▶';
  }
}

function updatePlayButton() {
  playButton.classList.toggle('is-playing', playing);
  playButton.ariaPressed = String(playing);
  get('play-label').textContent = playing ? '재생 정지' : '질문 듣기';
  syncRows();
}

function stopAudio() {
  playRequest++;
  promptAudio.pause();
  playing = false;
  updatePlayButton();
}

async function toggleAudio() {
  if (!activeQuestion || playButton.disabled) return;
  if (playing) {
    stopAudio();
    return;
  }
  responseAudio.pause();
  showStatus('');
  const request = ++playRequest;
  const source = `audio/${activeQuestion.id}.m4a`;
  if (promptAudio.getAttribute('src') !== source) promptAudio.src = source;
  try {
    promptAudio.currentTime = 0;
    promptAudio.playbackRate = Number(get('speed').value);
    playing = true;
    updatePlayButton();
    await promptAudio.play();
  } catch {
    if (request !== playRequest) return;
    stopAudio();
    showStatus('질문 음성을 재생할 수 없어요. 파일이 있는지 확인한 뒤 다시 눌러 주세요.');
  }
}

function showRecording() {
  const url = recordings.get(activeQuestion?.id);
  get('review').hidden = !url;
  if (url && responseAudio.getAttribute('src') !== url) {
    responseAudio.src = url;
  } else if (!url && responseAudio.hasAttribute('src')) {
    responseAudio.removeAttribute('src');
    responseAudio.load();
  }
}

function readMemo(id) {
  if (unsavedMemos.has(id)) return unsavedMemos.get(id);
  try {
    return localStorage.getItem(memoKeyPrefix + id) ?? '';
  } catch {
    return '';
  }
}

function showMemoStatus(id, value) {
  const message = unsavedMemos.has(id)
    ? '이 탭에만 보관 중'
    : value ? '자동 저장됨' : '이 브라우저에 자동 저장';
  if (memoStatus.textContent !== message) memoStatus.textContent = message;
}

function showMemo() {
  const id = activeQuestion.id;
  const value = readMemo(id);
  if (memoInput.value !== value) memoInput.value = value;
  showMemoStatus(id, value);
}

function updateMemoBadge(id) {
  const badge = questionList.querySelector(`[data-question="${CSS.escape(id)}"] .memo-badge`);
  if (badge) badge.hidden = !readMemo(id);
}

function writeLocalMemo(id, value) {
  const key = memoKeyPrefix + id;
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
    unsavedMemos.delete(id);
  } catch {
    unsavedMemos.set(id, value);
  }
}

function saveMemo() {
  if (!activeQuestion) return;
  const id = activeQuestion.id;
  const value = memoInput.value;
  writeLocalMemo(id, value);
  githubMemoSync.queueMemo(id, value);
  showMemoStatus(id, value);
  updateMemoBadge(id);
}

function refreshAllMemos() {
  for (const row of questionList.querySelectorAll('button[data-question]')) {
    row.querySelector('.memo-badge').hidden = !readMemo(row.dataset.question);
  }
  if (activeQuestion) showMemo();
}

function updateRecordButton() {
  const live = recording?.state === 'recording';
  const elapsed = live ? Math.floor((Date.now() - recording.started) / 1000) : 0;
  const time = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`;
  recordButton.classList.toggle('is-recording', live);
  recordButton.disabled = Boolean(recording && !live);
  playButton.disabled = Boolean(recording && recording.questionId === activeQuestion?.id);
  get('record-label').textContent = live ? `녹음 종료 ${time}` : '답변 녹음';
}

function releaseRecording(session) {
  clearInterval(session.clock);
  session.stream?.getTracks().forEach(track => track.stop());
  if (recording === session) {
    recording = null;
    updateRecordButton();
  }
}

function stopRecording() {
  if (!recording) return;
  if (recording.state === 'recording' && recording.recorder.state !== 'inactive') {
    recording.state = 'stopping';
    recording.recorder.stop();
    updateRecordButton();
  } else if (recording.state === 'pending') {
    releaseRecording(recording);
  }
}

async function toggleRecording() {
  if (recording) {
    stopRecording();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    showStatus('이 브라우저에서는 녹음을 사용할 수 없어요. localhost 또는 HTTPS에서 지원 브라우저로 열어 주세요.');
    return;
  }
  stopAudio();
  responseAudio.pause();
  showStatus('마이크를 연결하는 중이에요.');
  const session = { questionId: activeQuestion.id, state: 'pending', chunks: [] };
  recording = session;
  updateRecordButton();

  try {
    session.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (recording !== session) {
      releaseRecording(session);
      return;
    }
    session.recorder = new MediaRecorder(session.stream);
    session.recorder.addEventListener('dataavailable', event => {
      if (event.data.size) session.chunks.push(event.data);
    });
    session.recorder.addEventListener('stop', () => {
      if (session.chunks.length) {
        const previous = recordings.get(session.questionId);
        const blob = new Blob(session.chunks, { type: session.recorder.mimeType || session.chunks[0].type });
        recordings.set(session.questionId, URL.createObjectURL(blob));
        if (previous) URL.revokeObjectURL(previous);
        showRecording();
      }
      releaseRecording(session);
    });
    session.recorder.addEventListener('error', () => {
      releaseRecording(session);
      if (session.questionId === activeQuestion?.id) showStatus('녹음 중 문제가 생겼어요. 마이크를 확인해 주세요.');
    });
    session.recorder.start();
    session.started = Date.now();
    session.state = 'recording';
    session.clock = setInterval(updateRecordButton, 1000);
    updateRecordButton();
    showStatus('');
  } catch (error) {
    if (recording === session) {
      releaseRecording(session);
      showStatus(error.name === 'NotAllowedError'
        ? '마이크 사용이 허용되지 않았어요. 브라우저의 마이크 권한을 확인해 주세요.'
        : '마이크를 사용할 수 없어요. 연결을 확인해 주세요.');
    }
  }
}

function syncCompletion() {
  const relevantProgress = practice?.completed ?? completed;
  const isComplete = activeQuestion && relevantProgress.has(activeQuestion.id);
  completeButton.ariaPressed = String(Boolean(isComplete));
  get('complete-label').textContent = isComplete ? '완료됨' : '연습 완료';
  const count = questions.filter(question => completed.has(question.id)).length;
  get('progress-text').textContent = `완료 ${count} / ${questions.length}문항`;
  syncRows();
}

function toggleCompletion() {
  if (!activeQuestion) return;
  const id = activeQuestion.id;
  if (practice) {
    if (practice.completed.has(id)) {
      practice.completed.delete(id);
    } else {
      practice.completed.add(id);
      completed.add(id);
    }
  } else if (completed.has(id)) {
    completed.delete(id);
  } else {
    completed.add(id);
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch {
    showStatus('이 브라우저에서는 완료 기록을 이 탭에서만 볼 수 있어요.');
  }
  syncCompletion();
}

function showQuestion(question) {
  if (activeQuestion?.id !== question?.id) {
    stopRecording();
    stopAudio();
    responseAudio.pause();
    showStatus('');
    if (practice) memoPanel.open = false;
  }
  activeQuestion = question;
  player.hidden = !question;
  if (!question) return;
  promptText.textContent = question.prompt;
  promptText.hidden = Boolean(practice);
  revealButton.hidden = !practice;
  revealButton.ariaExpanded = 'false';
  revealButton.textContent = '질문 원문 보기';
  get('active-title').textContent = question.title;
  get('active-title').hidden = Boolean(practice);
  get('active-topic').textContent = practice ? `문항 ${practice.index + 1}` : question.topic;
  get('active-type').textContent = practice ? '모의 연습' : question.type;
  const report = practice ? null : reportSources.get(question.id);
  const reportLink = get('report-link');
  reportLink.hidden = !report;
  if (report) {
    reportLink.href = report.url;
    reportLink.textContent = `${report.level} 응시 후기`;
  }
  updateRecordButton();
  showRecording();
  showMemo();
  syncCompletion();
}

function categoryCount(id) {
  return questions.filter(question => question.category === id).length;
}

function selectSidebarEntry(list, selected) {
  for (const button of list.querySelectorAll('button')) {
    button.ariaPressed = String(button.dataset.id === selected);
  }
}

function renderTopics() {
  get('topic-count').textContent = `${category.topics.length}개`;
  topicList.replaceChildren(...category.topics.map(([id, label]) => {
    const button = element('button', 'topic-button');
    button.type = 'button';
    button.dataset.id = id;
    button.append(element('span', '', label), element('span', '', String(byTopic.get(id).length)));
    button.addEventListener('click', () => {
      topicId = id;
      search.value = '';
      renderLibrary();
    });
    return button;
  }));
}

function renderLibrary() {
  const query = search.value.normalize('NFKC').trim().toLowerCase();
  const tokens = query.split(/\s+/);
  const visible = query ? questions.filter(question => {
    const text = `${question.title} ${question.topic} ${question.type} ${question.prompt}`.toLowerCase();
    return tokens.every(token => text.includes(token));
  }) : byTopic.get(topicId);

  selectSidebarEntry(categoryTabs, query ? null : category.id);
  selectSidebarEntry(topicList, query ? null : topicId);
  get('list-title').textContent = query ? '검색 결과' : visible[0].topic;
  get('list-count').textContent = `${visible.length}문항`;
  get('empty').hidden = visible.length > 0;
  questionList.replaceChildren(...visible.map((question, index) => {
    const item = element('li');
    const row = element('button', 'question-row');
    row.type = 'button';
    row.dataset.question = question.id;
    const number = element('span', 'question-number', String(index + 1).padStart(2, '0'));
    number.ariaHidden = 'true';
    const title = element('span', 'question-title', question.title);
    const memoBadge = element('span', 'memo-badge', '메모 있음');
    memoBadge.hidden = !readMemo(question.id);
    title.append(' ', memoBadge);
    const type = element('span', 'question-type', query ? question.topic : question.type);
    const icon = element('span', 'row-icon');
    icon.ariaHidden = 'true';
    row.append(number, title, type, icon);
    row.addEventListener('click', () => {
      showQuestion(question);
      toggleAudio();
    });
    item.append(row);
    return item;
  }));
  const current = visible.find(question => question.id === activeQuestion?.id);
  showQuestion(current || visible[0]);
}

for (const group of questionBank) {
  const button = element('button', 'category', group.name);
  button.type = 'button';
  button.dataset.id = group.id;
  const count = categoryCount(group.id);
  button.ariaLabel = `${group.name} ${count}문항`;
  button.append(element('span', 'category-count', String(count)));
  button.addEventListener('click', () => {
    category = group;
    topicId = category.topics[0][0];
    search.value = '';
    renderTopics();
    renderLibrary();
  });
  categoryTabs.append(button);
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

const practiceHistoryKey = 'opic-practice-history-v1';
const practiceHistoryLimit = 24;

function loadPracticeHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(practiceHistoryKey));
    return Array.isArray(saved)
      ? saved.filter(round => Array.isArray(round) && round.every(id => typeof id === 'string')).slice(-practiceHistoryLimit)
      : [];
  } catch {
    return [];
  }
}

let practiceHistory = loadPracticeHistory();

function rememberPractice(queue) {
  practiceHistory = [...practiceHistory, queue.map(question => question.id)].slice(-practiceHistoryLimit);
  try {
    localStorage.setItem(practiceHistoryKey, JSON.stringify(practiceHistory));
  } catch {
    // Keep using the in-memory history when browser storage is unavailable.
  }
}

function pickLeastRecent(items, lastUsed) {
  const oldest = Math.min(...items.map(lastUsed));
  return pick(items.filter(item => lastUsed(item) === oldest));
}

function buildPractice(history = []) {
  const lastSeen = new Map();
  history.forEach((round, index) => {
    for (const id of round) lastSeen.set(id, index + 1);
  });
  const questionRecency = question => lastSeen.get(question.id) || 0;
  const topicRecency = id => Math.max(...byTopic.get(id).map(questionRecency));
  const pickTopic = ids => pickLeastRecent(ids, topicRecency);
  const used = new Set();
  const take = items => {
    const question = pickLeastRecent(items.filter(item => !used.has(item.id)), questionRecency);
    used.add(question.id);
    return question;
  };

  const surveyTopics = questionBank.find(group => group.id === 'survey').topics.map(([id]) => id);
  const unexpectedTopics = questionBank.find(group => group.id === 'unexpected').topics.map(([id]) => id);
  const backgroundTopics = surveyTopics.filter(id => id.endsWith('-background'));
  const firstSurvey = pickTopic(backgroundTopics);
  const secondBackground = Math.random() < (backgroundTopics.length - 1) / (surveyTopics.length - 1);
  const secondSurvey = pickTopic(surveyTopics.filter(id =>
    id !== firstSurvey && backgroundTopics.includes(id) === secondBackground
  ));
  const unexpected = pickTopic(unexpectedTopics);
  const discussion = pickTopic(unexpectedTopics.filter(id => id !== unexpected));

  const combo = id => {
    const items = byTopic.get(id);
    const opening = items.filter(question => ['묘사', '일상'].includes(question.type));
    const result = [take(opening.length ? opening : items)];
    while (result.length < 3) {
      const remaining = items.filter(question => !used.has(question.id));
      const varied = remaining.filter(question => !result.some(previous => previous.type === question.type));
      result.push(take(varied.length ? varied : remaining));
    }
    return result;
  };

  const firstCombo = combo(firstSurvey);
  const unexpectedCombo = combo(unexpected);
  const secondCombo = combo(secondSurvey);
  const discussionItems = byTopic.get(discussion);
  const advanced = [
    take(discussionItems.filter(question => question.type === '비교')),
    take(discussionItems.filter(question => question.type === '의견')),
  ];

  const roleplayOptions = roleplayScenarios.flatMap(scenario => {
    const experiences = scenario.experienceTopics.flatMap(id => byTopic.get(id))
      .filter(question => ['경험', '문제 해결'].includes(question.type) && !used.has(question.id));
    return experiences.length ? scenario.inquiries.map(id => ({
      inquiry: byId.get(id),
      problems: scenario.problems.map(problemId => byId.get(problemId)),
      experiences,
    })) : [];
  });
  const roleplay = pickLeastRecent(roleplayOptions, option => questionRecency(option.inquiry));
  return [
    introduction, ...firstCombo, ...unexpectedCombo, ...secondCombo,
    take([roleplay.inquiry]), take(roleplay.problems), take(roleplay.experiences), ...advanced,
  ];
}

function renderPractice(autoplay) {
  const { queue, index } = practice;
  const finished = index === queue.length;
  get('practice-count').textContent = finished ? '완료' : `${index + 1} / ${queue.length}문항`;
  get('practice-progress').max = queue.length;
  get('practice-progress').value = Math.min(queue.length, index + 1);
  get('practice-end').hidden = !finished;
  get('practice-controls').hidden = finished;
  get('previous').disabled = index === 0;
  get('next').firstChild.textContent = index === queue.length - 1 ? '연습 마치기 ' : '다음 문항 ';
  showQuestion(queue[index]);

  if (finished) {
    get('practice-result').textContent = `이번 15문항에서 ${practice.completed.size}문항을 완료로 표시했어요.`;
    get('practice-end-title').focus();
  } else if (autoplay) {
    toggleAudio();
  }
}

function startPractice() {
  const queue = buildPractice(practiceHistory);
  rememberPractice(queue);
  practice = { queue, index: 0, completed: new Set() };
  get('library').hidden = true;
  get('hero').hidden = true;
  get('start').hidden = true;
  get('practice').hidden = false;
  get('practice-player').append(player);
  renderPractice(true);
  get('practice-title').focus();
  window.scrollTo(0, 0);
}

function exitPractice() {
  if (!practice) return;
  practice = null;
  get('library').hidden = false;
  get('hero').hidden = false;
  get('start').hidden = false;
  get('practice').hidden = true;
  get('library-player').append(player);
  renderLibrary();
  get('start').focus();
}

const memoSyncDialog = get('memo-sync-dialog');
const memoSyncToken = get('memo-sync-token');
const githubMemoSync = new GitHubMemoSync({
  ids: [...byId.keys(), introduction.id],
  readLocal: readMemo,
  writeLocal: writeLocalMemo,
  refreshMemos: refreshAllMemos,
  onState({ state, message }) {
    const isConnecting = state === 'connecting';
    const isConnected = state !== 'disconnected' && !isConnecting;
    get('memo-sync-open').dataset.state = state;
    get('memo-sync-open').title = message;
    get('memo-sync-form').hidden = isConnected;
    get('memo-sync-actions').hidden = !isConnected;
    get('memo-sync-now').disabled = state === 'syncing';
    get('memo-sync-connect').disabled = isConnecting;
    memoSyncToken.disabled = isConnecting;
    const status = get('memo-sync-state');
    status.textContent = message;
    status.hidden = false;
  },
});

get('memo-sync-open').addEventListener('click', () => memoSyncDialog.showModal());
get('memo-sync-close').addEventListener('click', () => memoSyncDialog.close());
memoSyncDialog.addEventListener('close', () => { memoSyncToken.value = ''; });
get('memo-sync-form').addEventListener('submit', event => {
  event.preventDefault();
  const token = memoSyncToken.value.trim();
  memoSyncToken.value = '';
  if (token) githubMemoSync.connect(token);
});
get('memo-sync-now').addEventListener('click', () => githubMemoSync.sync());
get('memo-sync-disconnect').addEventListener('click', () => githubMemoSync.disconnect());
window.addEventListener('online', () => githubMemoSync.sync());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') githubMemoSync.sync();
});

promptAudio.addEventListener('ended', stopAudio);
playButton.addEventListener('click', toggleAudio);
get('speed').addEventListener('change', event => {
  promptAudio.playbackRate = Number(event.target.value);
});
recordButton.addEventListener('click', toggleRecording);
completeButton.addEventListener('click', toggleCompletion);
memoInput.addEventListener('input', saveMemo);
window.addEventListener('storage', event => {
  if (event.key?.startsWith(pendingMemoPrefix) && event.newValue !== null) githubMemoSync.schedule();
  if (!event.key?.startsWith(memoKeyPrefix)) return;
  const id = event.key.slice(memoKeyPrefix.length);
  updateMemoBadge(id);
  if (activeQuestion?.id === id) showMemo();
});
revealButton.addEventListener('click', () => {
  const reveal = promptText.hidden;
  promptText.hidden = !reveal;
  get('active-title').hidden = !reveal;
  revealButton.ariaExpanded = String(reveal);
  revealButton.textContent = reveal ? '질문 원문 가리기' : '질문 원문 보기';
});
search.addEventListener('input', renderLibrary);
get('start').addEventListener('click', startPractice);
get('restart').addEventListener('click', startPractice);
get('home').addEventListener('click', exitPractice);
get('exit-practice').addEventListener('click', exitPractice);
get('previous').addEventListener('click', () => {
  practice.index--;
  renderPractice(false);
});
get('next').addEventListener('click', () => {
  practice.index++;
  renderPractice(true);
});
window.addEventListener('pagehide', event => {
  stopAudio();
  stopRecording();
  if (!event.persisted) {
    for (const url of recordings.values()) URL.revokeObjectURL(url);
  }
});

get('total-count').textContent = questions.length;
renderTopics();
renderLibrary();
