/* ابزارهای مشترک */
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const toFa = (number) => Number(number).toLocaleString('fa-IR');

export const icon = (name, cls = 'size-5') =>
  `<svg class="${cls}" aria-hidden="true"><use href="#${name}"></use></svg>`;

// localStorage ممکن است در دسترس نباشد؛ برای همین داخل try است
export const storage = {
  get(key, fallback = null) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};

/* تصویر جایگزین برای عکس‌هایی که پیدا نمی‌شوند */
const placeholder =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff7ed"/><path d="M28 42h36v14a18 18 0 0 1-36 0zM64 46h4a8 8 0 0 1 0 16h-6M40 24v10M52 24v10" fill="none" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/></svg>',
  );
export function useImageFallback(root) {
  $$('img', root).forEach((img) => {
    img.addEventListener('error', () => (img.src = placeholder), { once: true });
  });
}

/* پیام کوتاه پایین صفحه */
let toastEl;
let toastTimer;
export function toast(message, type = 'success') {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'gc-toast';
    toastEl.setAttribute('role', 'status');
    document.body.append(toastEl);
    toastEl.getBoundingClientRect(); // تا انیمیشن بار اول هم اجرا شود
  }
  toastEl.textContent = message;
  toastEl.dataset.type = type;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
}

export function replay(el, className) {
  el.classList.remove(className);
  void el.offsetWidth; // ریست انیمیشن
  el.classList.add(className);
}
