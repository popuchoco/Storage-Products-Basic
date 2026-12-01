import { media } from '../data/media.js';
import { deviceDrawings } from '../data/device-drawings.js';
import { byId, escapeHTML } from '../core/dom.js';

const LAYER_STAGGER_MS = 55;

function createDeviceSvg(item) {
  const drawing = deviceDrawings[item.id];
  if (!drawing) throw new Error(`Missing cutaway illustration for media "${item.id}".`);
  const label = `${item.title} ${item.english} 的透視構造示意`;
  return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(label)}"><title>${escapeHTML(item.title)}：透視剖面與主要元件</title>${drawing}</svg>`;
}

export function initMediaExplorer() {
  const cards = byId('media-cards');
  const visualPane = byId('visual-pane');
  const illustration = byId('device-illustration');
  const layerDiagram = byId('stack-diagram');
  const mediaStatus = byId('media-status');
  let selectedMediaId = media[0]?.id;
  let visualMode = 'cutaway';

  function renderMode() {
    visualPane.dataset.view = visualMode;
    illustration.hidden = visualMode !== 'cutaway';
    layerDiagram.hidden = visualMode !== 'layers';
    visualPane.querySelectorAll('[data-view-mode]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.viewMode === visualMode));
    });
    const activeMedia = media.find((item) => item.id === selectedMediaId);
    mediaStatus.textContent = `${activeMedia.title}：${visualMode === 'cutaway' ? '透視剖面' : '分層拆解'}`;
  }

  function renderCards() {
    cards.innerHTML = media.map((item) => `
      <button class="media-card" type="button" data-media="${escapeHTML(item.id)}"
        aria-pressed="${item.id === selectedMediaId}"
        aria-label="查看${escapeHTML(item.title)} ${escapeHTML(item.english)}的構造">
        <div class="media-top">
          <span class="media-era">${escapeHTML(item.era)}</span>
          <span class="media-symbol" aria-hidden="true">${escapeHTML(item.mark)}</span>
        </div>
        <div>
          <h3>${escapeHTML(item.title)}<span>${escapeHTML(item.english)}</span></h3>
          <p class="media-summary">${escapeHTML(item.summary)}</p>
        </div>
      </button>`).join('');
  }

  function selectMedia(id) {
    const item = media.find((entry) => entry.id === id);
    if (!item) throw new Error(`Unknown media id "${id}".`);
    selectedMediaId = item.id;
    cards.querySelectorAll('[data-media]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.media === selectedMediaId));
    });

    illustration.innerHTML = createDeviceSvg(item);
    byId('media-detail-title').textContent = item.title;
    byId('media-detail-english').textContent = item.english;
    byId('media-detail-copy').textContent = item.copy;
    byId('stack-caption').textContent = `${item.caption} 透視圖為結構示意，非按比例。`;
    byId('media-facts').innerHTML = `
      <div><div class="fact-label">寫入方式</div><div class="fact-value">${escapeHTML(item.write)}</div></div>
      <div><div class="fact-label">存取方式</div><div class="fact-value">${escapeHTML(item.access)}</div></div>`;
    byId('media-note').innerHTML = `<strong>理解重點：</strong> ${escapeHTML(item.note)}`;
    layerDiagram.innerHTML = item.layers.map((layer, index) => `
      <div class="stack-layer" data-layer="${escapeHTML(layer.id)}" style="--layer-index:${index};--layer-stagger:${LAYER_STAGGER_MS}ms">
        <span>${escapeHTML(layer.name)}</span><small>${escapeHTML(layer.detail)}</small>
      </div>`).join('');
    renderMode();
  }

  cards.addEventListener('click', (event) => {
    const button = event.target.closest('[data-media]');
    if (button) selectMedia(button.dataset.media);
  });
  visualPane.querySelectorAll('[data-view-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      visualMode = button.dataset.viewMode;
      renderMode();
    });
  });

  renderCards();
  selectMedia(selectedMediaId);
}

