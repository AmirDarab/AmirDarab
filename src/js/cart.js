/* =========================================================
   سبد خرید (مشترک بین موبایل و دسکتاپ)
   فقط «شناسه و تعداد» ذخیره می‌شود؛ قیمت همیشه از data.js می‌آید.
   ========================================================= */
import { findProduct } from './data.js';
import { $, $$, toFa, storage, toast, replay, useImageFallback } from './utils.js';
import { createPanel } from './panel.js';

const KEY = 'golden-coffee-cart-v1';
const MAX_QTY = 20;
let cart = load();

function load() {
  const data = storage.get(KEY, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (i) => i && findProduct(i.id) && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= MAX_QTY,
  );
}

export const getItems = () => cart.map((i) => ({ ...findProduct(i.id), qty: i.qty }));
export const getTotal = () => getItems().reduce((sum, i) => sum + i.price * i.qty, 0);

function change(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) {
    if (delta > 0) cart.push({ id, qty: 1 });
  } else if (item.qty + delta > MAX_QTY) {
    toast(`حداکثر ${toFa(MAX_QTY)} عدد از هر محصول`, 'error');
    return false;
  } else {
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i !== item);
  }
  storage.set(KEY, cart);
  render();
  return true;
}

const row = (i) => `
  <li class="flex gap-3 py-3">
    <img src="${i.image}" alt="" class="size-14 shrink-0 rounded-lg object-contain" />
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm">${i.name}</p>
      <p class="text-xs text-gray-500 dark:text-zinc-400">${toFa(i.price * i.qty)} تومان</p>
      <div class="mt-1.5 flex items-center gap-2">
        <button type="button" class="gc-qty-btn border-gray-200 dark:border-zinc-700" data-qty="1" data-id="${i.id}" aria-label="افزایش تعداد ${i.name}">+</button>
        <span class="min-w-5 text-center text-sm">${toFa(i.qty)}</span>
        <button type="button" class="gc-qty-btn border-gray-200 dark:border-zinc-700" data-qty="-1" data-id="${i.id}" aria-label="کاهش تعداد ${i.name}">−</button>
        <button type="button" class="ms-auto text-xs text-red-500" data-remove="${i.id}">حذف</button>
      </div>
    </div>
  </li>`;

function render() {
  const items = getItems();
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const html = items.map(row).join('');
  const focused = document.activeElement?.closest('#cartList, #desktopCartItems')
    ? { ...document.activeElement.dataset, list: document.activeElement.closest('ul').id }
    : null;

  ['#cartList', '#desktopCartItems'].forEach((sel) => {
    $(sel).innerHTML = html;
    useImageFallback($(sel));
  });
  ['#cartEmpty', '#desktopCartEmpty'].forEach((s) => $(s).classList.toggle('hidden', count > 0));
  ['#cartTotal', '#desktopCartTotal'].forEach((s) => ($(s).textContent = toFa(getTotal())));
  ['#checkoutBtn', '#desktopCheckoutBtn'].forEach((s) => ($(s).disabled = count === 0));
  $('#desktopCartCountText').textContent = `${toFa(count)} محصول در سبد`;

  ['#cartCountMobile', '#cartCountDesktop'].forEach((sel) => {
    const badge = $(sel);
    badge.textContent = toFa(count);
    badge.classList.toggle('hidden', count === 0);
    if (count) replay(badge, 'gc-badge-pop');
  });

  // بعد از ساخت دوباره لیست، فوکوس کیبورد سر جایش برگردد
  if (focused) {
    const list = $(`#${focused.list}`);
    const selector = focused.remove
      ? null
      : `[data-id="${focused.id}"][data-qty="${focused.qty}"]`;
    const target = (selector && $(selector, list)) || $('button', list);
    (target || $(focused.list === 'cartList' ? '#cartCloseBtn' : '#desktopCartToggle')).focus();
  }
}

function initDrawer() {
  const openBtn = $('#cartOpenBtn');
  const drawer = createPanel({
    panel: $('#cartDrawer'),
    overlay: $('#cartOverlay'),
    closedClass: '-translate-x-full',
    onChange: (open) => openBtn.setAttribute('aria-expanded', String(open)),
  });
  openBtn.addEventListener('click', drawer.open);
  $('#cartCloseBtn').addEventListener('click', drawer.close);
  $$('[data-open-cart]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      drawer.open();
    }),
  );
}

function initPopover() {
  const box = $('#desktopCart');
  const button = $('#desktopCartToggle');
  let pinned = false; // با کلیک باز شده؟
  let timer;

  const set = (open) => {
    clearTimeout(timer);
    if (!open) pinned = false;
    box.classList.toggle('gc-cart-open', open);
    button.setAttribute('aria-expanded', String(open));
  };

  button.addEventListener('click', () => {
    if (pinned) return set(false);
    set(true);
    pinned = true;
  });
  box.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && set(true));
  box.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !pinned) timer = setTimeout(() => set(false), 200);
  });
  // composedPath چون دکمه‌های داخل لیست بعد از کلیک از نو ساخته می‌شوند
  document.addEventListener('click', (e) => !e.composedPath().includes(box) && set(false));
  box.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false);
  });
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    set(false);
    button.focus();
  });
}

export function initCart() {
  initDrawer();
  initPopover();
  render();

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add], [data-qty], [data-remove]');
    if (!btn) return;
    if (btn.dataset.add) {
      if (change(Number(btn.dataset.add), 1)) {
        replay(btn, 'gc-added');
        toast('به سبد خرید اضافه شد');
      }
    } else if (btn.dataset.qty) {
      change(Number(btn.dataset.id), Number(btn.dataset.qty));
    } else {
      change(Number(btn.dataset.remove), -MAX_QTY);
    }
  });

  // هماهنگی سبد بین چند تب
  addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    cart = load();
    render();
  });
}
