import { protocols } from '../data/protocols.js';
import { byId, escapeHTML } from '../core/dom.js';

export function initProtocolExplorer() {
  const tabList = document.querySelector('.protocol-tabs');
  if (!tabList) throw new Error('Required protocol tab list was not found.');
  const panel = byId('protocol-panel');
  let selectedProtocolId = protocols[0]?.id;

  function renderTabs() {
    tabList.innerHTML = protocols.map((protocol) => `
      <button type="button" class="tab" role="tab" id="tab-${escapeHTML(protocol.id)}"
        aria-controls="protocol-panel" aria-selected="${protocol.id === selectedProtocolId}"
        tabindex="${protocol.id === selectedProtocolId ? '0' : '-1'}" data-protocol="${escapeHTML(protocol.id)}">
        ${escapeHTML(protocol.label)}
      </button>`).join('');
  }

  function selectProtocol(id) {
    const protocol = protocols.find((item) => item.id === id);
    if (!protocol) throw new Error(`Unknown protocol id "${id}".`);
    selectedProtocolId = protocol.id;
    tabList.querySelectorAll('[data-protocol]').forEach((button) => {
      const selected = button.dataset.protocol === selectedProtocolId;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `tab-${protocol.id}`);
    panel.innerHTML = `
      <div class="protocol-side">
        <p class="eyebrow">${escapeHTML(protocol.layer)}</p>
        <h3>${escapeHTML(protocol.name)}</h3>
        <p class="category">${escapeHTML(protocol.category)}</p>
        <span class="layer-label">${escapeHTML(protocol.layer)}</span>
      </div>
      <div class="protocol-content">
        <h4>資料如何流動</h4>
        <p>${escapeHTML(protocol.how)}</p>
        <ol>${protocol.sequence.map((step) => `<li>${escapeHTML(step)}</li>`).join('')}</ol>
        <div class="protocol-pair">
          ${protocol.details.map(({ label, value }) => `
            <div class="protocol-detail"><strong>${escapeHTML(label)}</strong><span>${escapeHTML(value)}</span></div>`).join('')}
        </div>
      </div>`;
  }

  tabList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-protocol]');
    if (button) selectProtocol(button.dataset.protocol);
  });
  tabList.addEventListener('keydown', (event) => {
    const button = event.target.closest('[data-protocol]');
    if (!button || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...tabList.querySelectorAll('[data-protocol]')];
    const current = tabs.indexOf(button);
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? tabs.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[next].focus();
    selectProtocol(tabs[next].dataset.protocol);
  });

  renderTabs();
  selectProtocol(selectedProtocolId);
}

