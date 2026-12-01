import { byId } from '../core/dom.js';

const SHARED_BOTTLENECK_MBPS = 800;

export function initNetworkDemo() {
  const streamSelector = byId('streams');
  const shareValue = byId('share-value');
  const meterFill = byId('meter-fill');

  function update() {
    const streamCount = Number(streamSelector.value);
    const fairShare = Math.round(SHARED_BOTTLENECK_MBPS / streamCount);
    shareValue.textContent = `約 ${fairShare} Mb/s / 流`;
    meterFill.style.width = `${100 / streamCount}%`;
    meterFill.parentElement.setAttribute('aria-valuenow', String(Math.round(100 / streamCount)));
  }

  streamSelector.addEventListener('change', update);
  update();
}

