import { media } from './data/media.js';
import { protocols } from './data/protocols.js';
import { validateMediaCatalog, validateProtocolCatalog } from './core/catalog.js';
import { initBackupChecklist } from './features/backup-checklist.js';
import { initDownloadLab } from './features/download-lab.js';
import { initMediaExplorer } from './features/media-explorer.js';
import { initNetworkDemo } from './features/network-demo.js';
import { initNavigation } from './features/navigation.js';
import { initProtocolExplorer } from './features/protocol-explorer.js';

function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    targets.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((element) => observer.observe(element));
}

validateMediaCatalog(media);
validateProtocolCatalog(protocols);
initMediaExplorer();
initProtocolExplorer();
initDownloadLab();
initNetworkDemo();
initBackupChecklist();
initNavigation();
initRevealAnimations();

