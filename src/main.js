/* =========================================================
   گلدن کافی — نقطه شروع
   هر بخش سایت در یک فایل جدا داخل پوشه js است.
   ========================================================= */
import { initTheme } from './js/theme.js';
import { initMenu } from './js/menu.js';
import { initCart } from './js/cart.js';
import { initCatalog } from './js/catalog.js';
import { initCompare } from './js/compare.js';
import { initOrder } from './js/order.js';

initTheme();
initCatalog(); // اول کارت‌ها ساخته می‌شوند
initCart();
initCompare();
initOrder();
initMenu();
