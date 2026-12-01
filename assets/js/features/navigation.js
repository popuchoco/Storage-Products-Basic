import { byId, queryRequired } from '../core/dom.js';

export function initNavigation() {
  const menu = queryRequired('.menu-toggle');
  const navigation = byId('site-nav');

  function closeMenu({ restoreFocus = false } = {}) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', '開啟導覽選單');
    navigation.classList.remove('is-open');
    if (restoreFocus) menu.focus();
  }

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
    navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu({ restoreFocus: true });
    }
  });
}

