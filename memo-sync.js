'use strict';

const memoRepository = 'hyunmook-lim/opic-notes';
const memoApiUrl = `https://api.github.com/repos/${memoRepository}`;
const pendingMemoPrefix = 'opic-practice-memo-pending-v1:';

function readMemoSyncStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function decodeGitHubMemoFile(file) {
  if (file.type !== 'file' || file.encoding !== 'base64' || !file.sha) {
    throw new Error('메모 파일을 읽을 수 없어요. 비공개 저장소의 notes.json을 확인해 주세요.');
  }

  let data;
  try {
    const bytes = Uint8Array.from(atob(file.content), character => character.charCodeAt(0));
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error('notes.json을 해석할 수 없어요. 이 브라우저의 메모는 그대로 저장돼 있어요.');
  }

  if (data?.version !== 1 || !data.memos || Array.isArray(data.memos) || typeof data.memos !== 'object'
      || Object.values(data.memos).some(value => typeof value !== 'string')) {
    throw new Error('notes.json의 메모 형식을 확인해 주세요.');
  }
  return new Map(Object.entries(data.memos));
}

function encodeGitHubMemoFile(memos) {
  const json = JSON.stringify({ version: 1, memos: Object.fromEntries(memos) }, null, 2) + '\n';
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(binary);
}

class GitHubMemoSync {
  constructor({ ids, readLocal, writeLocal, refreshMemos, onState }) {
    this.ids = ids;
    this.readLocal = readLocal;
    this.writeLocal = writeLocal;
    this.refreshMemos = refreshMemos;
    this.onState = onState;
    this.session = null;
    this.memoryQueue = new Map();
  }

  pendingMemo(id) {
    return this.memoryQueue.has(id) ? this.memoryQueue.get(id) : readMemoSyncStorage(pendingMemoPrefix + id);
  }

  queueMemo(id, text) {
    try {
      localStorage.setItem(pendingMemoPrefix + id, text);
      this.memoryQueue.delete(id);
    } catch {
      this.memoryQueue.set(id, text);
    }
    this.schedule();
  }

  clearPending(id) {
    try {
      localStorage.removeItem(pendingMemoPrefix + id);
      this.memoryQueue.delete(id);
    } catch {
      this.memoryQueue.set(id, null);
    }
  }

  connect(token) {
    if (this.session) return;
    this.session = { token, controller: new AbortController(), working: false, rerun: false, ready: false };
    this.sync();
  }

  disconnect(message = '연결이 해제됐어요. 이 브라우저의 메모는 계속 사용할 수 있어요.') {
    const session = this.session;
    if (session) {
      this.session = null;
      clearTimeout(session.timer);
      session.controller.abort();
    }
    this.onState({ state: 'disconnected', message });
  }

  schedule() {
    const session = this.session;
    if (!session) return;
    clearTimeout(session.timer);
    session.timer = setTimeout(() => this.sync(), 1600);
  }

  async request(session, path, options = {}) {
    const response = await fetch(memoApiUrl + path, {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${session.token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(options.body && { 'Content-Type': 'application/json' }),
      },
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: session.controller.signal,
    });

    if (!response.ok) {
      const error = new Error(response.status === 401 || response.status === 403 || response.status === 404
        ? 'GitHub 토큰의 유효 기간과 opic-notes의 Contents 읽기·쓰기 권한을 확인해 주세요.'
        : `GitHub 동기화에 실패했어요 (HTTP ${response.status}).`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  }

  prepareSync(memos) {
    const proposed = new Map(memos);
    const pending = new Map();
    const local = new Map();
    for (const id of this.ids) {
      const queued = this.pendingMemo(id);
      local.set(id, this.readLocal(id));
      pending.set(id, queued);
      if (queued) proposed.set(id, queued);
      if (queued === '') proposed.delete(id);
    }
    const changed = proposed.size !== memos.size
      || [...proposed].some(([id, value]) => memos.get(id) !== value);
    return { proposed, pending, local, changed };
  }

  applySync({ proposed, pending, local }) {
    for (const id of this.ids) {
      const queued = pending.get(id);
      if (this.pendingMemo(id) !== queued || this.readLocal(id) !== local.get(id)) continue;
      const next = proposed.get(id) ?? '';
      if (next !== local.get(id)) this.writeLocal(id, next);
      if (queued !== null) this.clearPending(id);
    }
    this.refreshMemos();
  }

  async sync() {
    const session = this.session;
    if (!session) return;
    if (session.working) {
      session.rerun = true;
      return;
    }

    clearTimeout(session.timer);
    session.working = true;
    this.onState({ state: session.ready ? 'syncing' : 'connecting', message: 'GitHub에서 메모를 동기화하는 중이에요.' });

    try {
      const connection = await this.request(session, '');
      if (connection.private !== true) {
        const error = new Error('opic-notes 저장소를 비공개로 설정한 뒤 연결해 주세요.');
        error.stop = true;
        throw error;
      }

      for (let attempt = 0; attempt < 3; attempt++) {
        const file = await this.request(session, '/contents/notes.json');
        const memos = decodeGitHubMemoFile(file);
        const batch = this.prepareSync(memos);

        if (batch.changed) {
          try {
            await this.request(session, '/contents/notes.json', {
              method: 'PUT',
              body: JSON.stringify({
                message: 'Sync OPIc answer memos',
                content: encodeGitHubMemoFile(batch.proposed),
                sha: file.sha,
              }),
            });
          } catch (error) {
            if (error.status === 409 && attempt < 2) continue;
            throw error;
          }
        }

        if (this.session !== session) return;
        this.applySync(batch);
        session.ready = true;
        this.onState({ state: 'connected', message: '이 기기의 메모를 GitHub와 동기화했어요.' });
        break;
      }
    } catch (error) {
      if (this.session !== session) return;
      const message = error instanceof TypeError
        ? 'GitHub에 연결할 수 없어요. 네트워크를 확인한 뒤 다시 시도해 주세요.'
        : error.message;
      if (!session.ready || error.stop || error.status === 401) this.disconnect(message);
      else this.onState({ state: 'error', message });
    } finally {
      session.working = false;
      if (this.session === session && session.rerun) {
        session.rerun = false;
        this.schedule();
      }
    }
  }
}
