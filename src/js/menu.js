/* منوی موبایل و زیرمنوی فروشگاه */
import { $ } from './utils.js';
import { createPanel } from './panel.js';

export function initMenu() {
  const openBtn = $('#menu-open');
  const menu = createPanel({
    panel: $('#mobile-menu'),
    overlay: $('#overlay'),
    closedClass: 'translate-x-full',
    onChange: (open) => openBtn.setAttribute('aria-expanded', String(open)),
  });

  openBtn.addEventListener('click', menu.open);
  $('#menu-close').addEventListener('click', menu.close);

  const toggle = $('#shop-toggle');
  const submenu = $('#shop-submenu');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    submenu.setAttribute('aria-hidden', String(!open));
  });
}
