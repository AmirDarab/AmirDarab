/* مقایسه حداکثر سه محصول */
import { findProduct } from './data.js';
import { $, $$, toFa, toast } from './utils.js';
import { createPanel } from './panel.js';

const MAX = 3;
let selected = [];

function render() {
  const bar = $('#compareBar');
  bar.classList.toggle('hidden', selected.length === 0);
  bar.classList.toggle('flex', selected.length > 0);
  $('#compareCount').textContent = toFa(selected.length);

  $$('[data-compare]').forEach((btn) => {
    const on = selected.includes(Number(btn.dataset.compare));
    btn.classList.toggle('gc-compared', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

function table() {
  const list = selected.map(findProduct);
  const rows = [
    ['قیمت', (p) => `${toFa(p.price)} تومان`],
    ['امتیاز', (p) => toFa(p.rating)],
    ['خاستگاه', (p) => p.origin],
    ['درجه رست', (p) => p.roast],
    ['وزن', (p) => `${toFa(p.weight)} گرم`],
  ];
  return `
    <table class="w-full min-w-80 text-center text-sm">
      <thead><tr><th></th>${list.map((p) => `<th class="p-2 font-medium">${p.name}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows
          .map(
            ([label, get]) => `
          <tr class="border-t border-gray-100 dark:border-zinc-700">
            <th class="p-2 text-right font-normal text-gray-500 dark:text-zinc-400">${label}</th>
            ${list.map((p) => `<td class="p-2">${get(p)}</td>`).join('')}
          </tr>`,
          )
          .join('')}
      </tbody>
    </table>`;
}

export function initCompare() {
  const modal = createPanel({
    panel: $('#compareModal'),
    overlay: $('#compareOverlay'),
    openClass: 'flex',
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-compare]');
    if (!btn) return;
    const id = Number(btn.dataset.compare);
    if (selected.includes(id)) selected = selected.filter((x) => x !== id);
    else if (selected.length >= MAX) return toast(`حداکثر ${toFa(MAX)} محصول قابل مقایسه است`, 'error');
    else selected.push(id);
    render();
  });

  $('#compareClearBtn').addEventListener('click', () => {
    selected = [];
    render();
  });
  $('#compareOpenBtn').addEventListener('click', () => {
    if (selected.length < 2) return toast('حداقل دو محصول انتخاب کن', 'info');
    $('#compareContent').innerHTML = table();
    modal.open();
  });
  $('#compareCloseBtn').addEventListener('click', modal.close);
}
