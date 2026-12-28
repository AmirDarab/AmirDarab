/* ساخت کارت محصولات، دسته‌بندی‌ها، اسلایدر پرفروش‌ها و انیمیشن ظاهر شدن */
// مسیر نسبی تا بدون باندلر (مثلاً با Live Server) هم کار کند
import Swiper from '../../node_modules/swiper/swiper-bundle.min.mjs';
import { products, categories } from './data.js';
import { $, $$, toFa, icon, useImageFallback } from './utils.js';

// استایل مشترک دکمه‌های مقایسه و سبد خرید
const ACTION =
  'rounded-xl p-2 text-gray-500 transition hover:bg-orange-50 hover:text-orange-500 active:scale-90 aria-pressed:bg-orange-50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:aria-pressed:bg-zinc-800';

function card(p) {
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
  <article class="group @container relative flex h-full flex-col rounded-2xl bg-white p-2.5 shadow-[0_2px_12px_rgb(0_0_0/0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgb(0_0_0/0.14)] sm:p-3 dark:bg-zinc-900">
    ${off ? `<span class="absolute right-3 top-3 z-10 rounded-full bg-orange-500 px-2 py-0.5 text-[11px] text-white">٪${toFa(off)} تخفیف</span>` : ''}
    <img src="${p.image}" alt="${p.name}" loading="lazy" width="300" height="300" class="aspect-square w-full rounded-xl object-contain" />
    <h3 class="mt-2 line-clamp-2 min-h-12 text-sm font-medium leading-6">${p.name}</h3>
    <div class="mt-1 flex items-center justify-between text-xs text-gray-400">
      <span>${toFa(p.weight)} گرم</span>
      <span class="flex items-center gap-1">${toFa(p.rating)} ${icon('star', 'size-3.5 fill-orange-400 text-orange-400')}</span>
    </div>
    <div class="mt-auto flex flex-col gap-2 pt-3 @min-[13rem]:flex-row @min-[13rem]:items-end @min-[13rem]:justify-between">
      <div class="min-w-0">
        <del class="block h-4 text-[11px] text-gray-400">${p.oldPrice ? toFa(p.oldPrice) : ''}</del>
        <span class="text-sm font-medium sm:text-base">${toFa(p.price)}</span>
        <span class="text-[11px]">تومان</span>
      </div>
      <div class="flex shrink-0 justify-end gap-1">
        <button type="button" data-compare="${p.id}" aria-pressed="false" aria-label="افزودن ${p.name} به مقایسه" title="مقایسه" class="${ACTION}">
          ${icon('icon-compare')}
        </button>
        <button type="button" data-add="${p.id}" aria-label="افزودن ${p.name} به سبد خرید" title="افزودن به سبد خرید" class="${ACTION}">
          ${icon('icon-cart')}
        </button>
      </div>
    </div>
  </article>`;
}

function reveal(items) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  });
  items.forEach((el, i) => {
    el.classList.add('gc-reveal');
    el.style.setProperty('--gc-reveal-delay', `${(i % 4) * 80}ms`);
    observer.observe(el);
  });
}

export function initCatalog() {
  const grid = $('#productGrid');
  // div بیرونی برای انیمیشن است تا با hover کارت تداخل نکند
  grid.innerHTML = products.map((p) => `<div>${card(p)}</div>`).join('');

  $('#bestsellerTrack').innerHTML = products
    .filter((p) => p.bestseller)
    // p-1.5 جا برای سایه کارت است تا بریده نشود
    .map((p) => `<div class="swiper-slide h-auto! p-1.5">${card(p)}</div>`)
    .join('');

  // دسته‌بندی‌ها: باکس سایه‌دار، عکس وسط و اسم دقیقاً زیرش
  $('#categoryTrack').innerHTML = categories
    .map(
      (c) => `
      <a href="#" class="group flex w-[calc((100%-1.5rem)/3)] flex-col items-center gap-2 rounded-2xl bg-white px-2 py-4 text-center shadow-[0_2px_12px_rgb(0_0_0/0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgb(249_115_22/0.25)] sm:w-[calc((100%-3rem)/5)] dark:bg-zinc-900">
        <img src="${c.image}" alt="" loading="lazy" width="96" height="96" class="size-16 object-contain transition duration-300 group-hover:scale-110 sm:size-24" />
        <span class="text-xs transition-colors group-hover:text-orange-500 sm:text-sm">${c.title}</span>
      </a>`,
    )
    .join('');

  new Swiper('.bestseller-swiper', {
    slidesPerView: 1.7,
    spaceBetween: 0,
    watchOverflow: true,
    navigation: { prevEl: '[data-bestseller-prev]', nextEl: '[data-bestseller-next]' },
    breakpoints: { 640: { slidesPerView: 3 }, 1024: { slidesPerView: 4 } },
  });

  useImageFallback(document.body);
  reveal($$('#productGrid > div'));
}
