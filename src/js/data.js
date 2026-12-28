/* اطلاعات محصولات. نام‌ها و قیمت‌ها نمونه‌اند؛ با اطلاعات واقعی عوض کن.
   عکس‌ها را با همین نام‌ها در پوشه images بگذار (اگر نباشند، تصویر جایگزین نشان داده می‌شود). */
const make = (id, name, price, oldPrice, rating, origin, roast, weight, bestseller = false) => ({
  id, name, price, oldPrice, rating, origin, roast, weight, bestseller,
  image: `./images/products/p${id}.png`,
});

export const products = [
  make(1, 'قهوه ترک ممتاز', 285000, 320000, 4.8, 'برزیل', 'متوسط', 250, true),
  make(2, 'دان قهوه اسپرسو', 640000, 0, 4.6, 'کلمبیا', 'تیره', 500, true),
  make(3, 'قهوه عربیکا تک‌خاستگاه', 720000, 800000, 4.9, 'اتیوپی', 'روشن', 500),
  make(4, 'ترکیب تجاری گلدن', 1150000, 0, 4.5, 'برزیل و ویتنام', 'تیره', 1000, true),
  make(5, 'کپسول قهوه (۱۰ عددی)', 390000, 450000, 4.3, 'ترکیبی', 'متوسط', 55),
  make(6, 'قهوه دمی کنیا', 410000, 0, 4.7, 'کنیا', 'روشن', 250, true),
  make(7, 'پودر هات چاکلت', 230000, 260000, 4.4, 'غنا', '—', 400, true),
  make(8, 'قهوه فرانسه', 340000, 0, 4.2, 'گواتمالا', 'متوسط', 250),
];

export const categories = [
  'دان قهوه', 'قهوه آسیاب‌شده', 'کپسول قهوه', 'پودر فوری', 'قهوه‌ساز',
].map((title, i) => ({ title, image: `./images/categories/category${i + 1}.png` }));

export const findProduct = (id) => products.find((p) => p.id === Number(id));
