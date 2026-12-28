/* حالت روشن / تاریک */
import { $, $$ } from './utils.js';

const KEY = 'golden-coffee-theme-v1'; // همان کلید اسکریپت داخل head
const system = matchMedia('(prefers-color-scheme: dark)');

const saved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

function apply(dark) {
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.style.colorScheme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#09090b' : '#ffffff');

  $$('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'فعال کردن حالت روشن' : 'فعال کردن حالت تاریک');
    $('[data-theme-icon]', btn)?.setAttribute('href', dark ? '#icon-sun' : '#icon-moon');
    const label = $('[data-theme-label]', btn);
    if (label) label.textContent = dark ? 'تم روشن' : 'تم تیره';
  });
}

export function initTheme() {
  apply(document.documentElement.classList.contains('dark'));

  $$('[data-theme-toggle]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dark = !document.documentElement.classList.contains('dark');
      try {
        localStorage.setItem(KEY, dark ? 'dark' : 'light');
      } catch {}
      apply(dark);
    }),
  );

  // تا وقتی کاربر خودش انتخاب نکرده، از سیستم پیروی کن
  system.addEventListener('change', (e) => !saved() && apply(e.matches));
}
