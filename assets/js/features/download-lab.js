import {
  BYTES_PER_MIB,
  FILE_SIZE_MIB,
  PARALLEL_PROGRESS_PERCENT,
  RESUME_CHUNK_COUNT,
  createRangeChunks,
  createResumeRange
} from '../core/ranges.js';
import { byId, escapeHTML } from '../core/dom.js';

export function initDownloadLab() {
  let mode = 'resume';
  let tokenValid = true;

  const resumeGroup = byId('resume-group');
  const parallelGroup = byId('parallel-group');
  const chunkMap = byId('chunk-map');
  const responseStatus = byId('response-status');
  const outputNote = byId('output-note');
  const fileProgress = byId('file-progress');
  const progressBar = byId('download-progress');
  const trace = byId('header-trace-code');
  const downloadedInput = byId('downloaded');
  const parallelCount = byId('parallel-count');

  function setProgress(percent) {
    fileProgress.style.width = `${percent}%`;
    progressBar.setAttribute('aria-valuenow', String(percent));
  }

  function renderChunks(chunks, activeIndex = -1, completedCount = 0) {
    chunkMap.style.setProperty('--chunks', String(chunks.length));
    chunkMap.innerHTML = chunks.map((chunk, index) => {
      const state = index < completedCount ? 'done' : index === activeIndex ? 'active' : 'pending';
      const stateLabel = state === 'done' ? '已完成' : state === 'active' ? '下載中' : '待接收';
      return `<div class="chunk ${state}">
        <strong>區段 ${String(index + 1).padStart(2, '0')}：${stateLabel}</strong>
        <span>${chunk.startMiB}–${chunk.endMiB} MiB</span>
      </div>`;
    }).join('');
  }

  function renderRejectedRequest() {
    const ranges = mode === 'resume'
      ? [createResumeRange(FILE_SIZE_MIB, Number(downloadedInput.value))]
      : createRangeChunks(FILE_SIZE_MIB, Number(parallelCount.value));
    const chunks = mode === 'resume'
      ? createRangeChunks(FILE_SIZE_MIB, RESUME_CHUNK_COUNT)
      : ranges;
    const requestedRange = mode === 'resume'
      ? `bytes=${ranges[0].startByte}-`
      : `bytes=${ranges[0].startByte}-${ranges[0].endByte}`;

    responseStatus.textContent = '授權失敗：401 / 403';
    responseStatus.classList.add('is-error');
    renderChunks(chunks);
    setProgress(0);
    trace.innerHTML = `<span class="code-key">GET</span> /archive/film.iso HTTP/1.1
Authorization: <span class="code-token">Bearer expired…</span>
<span class="code-key">Range:</span> ${requestedRange}
<span class="code-key">If-Range:</span> "v7-strong-etag"

<span class="code-key">HTTP/1.1 401 Unauthorized</span>`;
    outputNote.textContent = '授權閘道先拒絕請求；伺服器不會因 Range 正確就略過存取控制。取得有效憑證後，再以相同檔案驗證器接續。';
  }

  function renderResume() {
    const percent = Number(downloadedInput.value);
    const range = createResumeRange(FILE_SIZE_MIB, percent);
    const chunks = createRangeChunks(FILE_SIZE_MIB, RESUME_CHUNK_COUNT);
    const completedCount = Math.floor(percent / (100 / RESUME_CHUNK_COUNT));
    const activeIndex = Math.min(completedCount, RESUME_CHUNK_COUNT - 1);
    renderChunks(chunks, activeIndex, completedCount);
    responseStatus.textContent = '預期回應：206';
    responseStatus.classList.remove('is-error');
    setProgress(percent);
    trace.innerHTML = `<span class="code-key">GET</span> /archive/film.iso HTTP/1.1
Authorization: <span class="code-token">Bearer eyJ…valid</span>
<span class="code-key">Range:</span> bytes=${range.startByte}-
<span class="code-key">If-Range:</span> "v7-strong-etag"

<span class="code-key">HTTP/1.1 206 Partial Content</span>
Content-Range: bytes ${range.startByte}-${range.endByte}/${range.totalBytes}
ETag: "v7-strong-etag"`;
    outputNote.textContent = `使用者端已有前 ${percent}% 的部分副本，從 byte ${range.startByte} 請求剩餘內容。若 If-Range 的 ETag 不符，伺服器忽略 Range 並回傳完整新版本（200），避免把舊尾段接到新檔案。`;
    byId('downloaded-value').textContent = `${percent}%（約 ${range.offsetMiB} MiB）`;
  }

  function renderParallel() {
    const count = Number(parallelCount.value);
    const chunks = createRangeChunks(FILE_SIZE_MIB, count);
    const completedCount = Math.ceil(count / 2);
    renderChunks(chunks, completedCount < count ? completedCount : -1, completedCount);
    responseStatus.textContent = `${count} 個 Range，預期 206`;
    responseStatus.classList.remove('is-error');
    setProgress(PARALLEL_PROGRESS_PERCENT);
    const requestRanges = chunks.map((chunk) =>
      `// stream ${chunk.index + 1}: bytes=${chunk.startByte}-${chunk.endByte}`
    ).join('\n');
    trace.innerHTML = `<span class="code-key">GET</span> /archive/film.iso HTTP/1.1
Authorization: <span class="code-token">Bearer eyJ…valid</span>
<span class="code-key">If-Range:</span> "v7-strong-etag"
<span class="code-key">Range:</span> 多個獨立請求，以下為區段分配：
${escapeHTML(requestRanges)}

<span class="code-key">HTTP/1.1 206 Partial Content</span>
Content-Range: 每個回應各自標明區間
ETag: "v7-strong-etag"（各區段需一致）`;
    outputNote.textContent = `使用者端對同一個 representation 發出 ${count} 個區段請求，再依 byte offset 組回完整檔案。各段都應驗證為同一 ETag；多數使用者端會用多條獨立 HTTP 請求，而非單一 Range 標頭。`;
  }

  function render() {
    if (!tokenValid) {
      renderRejectedRequest();
    } else if (mode === 'resume') {
      renderResume();
      responseStatus.classList.remove('is-error');
    } else {
      renderParallel();
      responseStatus.classList.remove('is-error');
    }
  }

  document.querySelectorAll('[data-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      resumeGroup.hidden = mode !== 'resume';
      parallelGroup.hidden = mode !== 'parallel';
      render();
    });
  });
  downloadedInput.addEventListener('input', render);
  parallelCount.addEventListener('change', render);
  byId('token-switch').addEventListener('click', (event) => {
    tokenValid = !tokenValid;
    event.currentTarget.setAttribute('aria-pressed', String(tokenValid));
    byId('token-status').textContent = tokenValid ? '有效' : '過期';
    render();
  });

  byId('token-status').textContent = '有效';
  render();
}

