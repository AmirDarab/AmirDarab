/* =========================================================
   کنترل مشترک منو، سبد کشویی و مودال‌ها
   (قفل اسکرول، محبوس‌کردن فوکوس با inert، بستن با Escape)
   ========================================================= */
let current = null;

export function createPanel({ panel, overlay, closedClass, openClass, onChange }) {
  let opener = null;
  let blocked = [];
  let hideTimer;

  const api = {
    element: panel,
    open() {
      // اگر پنل دیگری باز است، دکمه بازکننده آن را نگه می‌داریم
      const from = current ? current.close() : document.activeElement;
      opener = from;
      current = api;
      clearTimeout(hideTimer);

      overlay.classList.remove('hidden');
      if (closedClass) panel.classList.remove(closedClass);
      if (openClass) panel.classList.remove('hidden'), panel.classList.add(openClass);
      overlay.getBoundingClientRect();
      overlay.classList.remove('opacity-0');
      panel.inert = false;

      // بقیه صفحه غیرفعال می‌شود تا فوکوس داخل پنل بماند
      blocked = [...document.body.children].filter(
        (el) => el !== panel && el !== overlay && !el.inert && !el.matches('script, .gc-toast'),
      );
      blocked.forEach((el) => (el.inert = true));
      document.documentElement.style.overflow = 'hidden';
      panel.querySelector('button')?.focus({ preventScroll: true });
      onChange?.(true);
    },
    close() {
      if (current !== api) return document.activeElement;
      current = null;
      blocked.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = '';
      if (closedClass) panel.classList.add(closedClass);
      if (openClass) panel.classList.add('hidden'), panel.classList.remove(openClass);
      panel.inert = true;
      overlay.classList.add('opacity-0');
      hideTimer = setTimeout(() => overlay.classList.add('hidden'), 300);
      opener?.focus({ preventScroll: true });
      onChange?.(false);
      return opener;
    },
  };

  overlay.addEventListener('click', api.close);
  return api;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') current?.close();
});

// با بزرگ شدن صفحه، پنل‌های مخصوص موبایل بسته می‌شوند
matchMedia('(min-width: 640px)').addEventListener('change', (e) => {
  if (e.matches && current?.element.classList.contains('sm:hidden')) current.close();
});
