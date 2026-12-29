new Swiper(".hero-swiper", {
  loop: true,
  speed: 600,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".hero-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".hero-next",
    prevEl: ".hero-prev",
  },
});
new Swiper(".amazing-swiper", {
  slidesPerView: "auto",
  spaceBetween: 2,
  navigation: {
    nextEl: ".amazing-next",
    prevEl: ".amazing-prev",
  },
});
const countdownEl = document.getElementById("countdown");
const toFa = (n) => String(n).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

function updateCountdown() {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  const diff = Math.max(0, endOfDay - now);
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor(diff / 60_000) % 60;
  const seconds = Math.floor(diff / 1_000) % 60;

  countdownEl.textContent = `${toFa(hours)} : ${toFa(minutes)} : ${toFa(seconds)}`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
new Swiper(".delivery-swiper", {
  slidesPerView: "auto",
  spaceBetween: 8,
  navigation: {
    nextEl: ".delivery-next",
    prevEl: ".delivery-prev",
  },
});
new Swiper(".vitamins-swiper", {
  slidesPerView: "auto",
  spaceBetween: 8,
  navigation: {
    nextEl: ".vitamins-next",
    prevEl: ".vitamins-prev",
  },
});
new Swiper(".phone-cases-swiper", {
  slidesPerView: "auto",
  spaceBetween: 8,
  navigation: {
    nextEl: ".phone-cases-next",
    prevEl: ".phone-cases-prev",
  },
});
