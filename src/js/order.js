/* پنجره خلاصه سفارش (فعلاً بدون پرداخت آنلاین) */
import { $, $$, toFa } from './utils.js';
import { getItems, getTotal } from './cart.js';
import { createPanel } from './panel.js';

export function initOrder() {
  const modal = createPanel({
    panel: $('#orderModal'),
    overlay: $('#orderOverlay'),
    openClass: 'flex',
  });

  const open = () => {
    $('#orderItems').innerHTML = getItems()
      .map(
        (i) => `
        <li class="flex items-center justify-between gap-3 py-2 text-sm">
          <span>${i.name} × ${toFa(i.qty)}</span>
          <span class="shrink-0">${toFa(i.price * i.qty)} تومان</span>
        </li>`,
      )
      .join('');
    $('#orderTotal').textContent = toFa(getTotal());
    modal.open();
  };

  $$('#checkoutBtn, #desktopCheckoutBtn').forEach((btn) => btn.addEventListener('click', open));
  ['#orderCloseBtn', '#orderDoneBtn'].forEach((s) => $(s).addEventListener('click', modal.close));
}
