const cards = [...document.querySelectorAll(".card")];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const SPRING = "cubic-bezier(.34,1.56,.64,1)";
const SOFT = "cubic-bezier(.2,.8,.2,1)";

/* ---------- ۱) ورود پله‌ای ---------- */
function enter(card, order) {
  card.classList.add("is-in");
  if (calm) return;

  const base = order * 130;
  const from = (el, frame, delay, duration = 900, easing = SPRING) =>
    el.animate([frame, {}], { duration, delay: base + delay, easing, fill: "backwards" });

  from(card, { opacity: 0, translate: "0 70px", filter: "blur(10px)" }, 0);
  from(card.querySelector(".drink"), { opacity: 0, translate: "0 -90px", rotate: "14deg" }, 220);
  card.querySelectorAll(".fruit").forEach((el, i) =>
    from(el, { opacity: 0, scale: 0.2, rotate: "-90deg" }, 420 + i * 90)
  );
  card.querySelectorAll(".card__title, .card__flavor").forEach((el, i) =>
    from(el, { opacity: 0, translate: "0 14px" }, 560 + i * 110, 600, SOFT)
  );
}

function start() {
  if (!("IntersectionObserver" in window)) return cards.forEach((c) => enter(c, 0));
  const io = new IntersectionObserver(
    (entries) =>
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          io.unobserve(e.target);
          enter(e.target, i);
        }),
    { threshold: 0.25 }
  );
  cards.forEach((c) => io.observe(c));
}
if (document.readyState === "complete") start();
else addEventListener("load", start, { once: true });

/* ---------- ۲) موبایل: با لمس باز و بسته می‌شود ---------- */
if (!canHover) {
  document.addEventListener("click", (e) => {
    const hit = e.target.closest(".card");
    cards.forEach((c) =>
      c.classList.toggle("is-active", c === hit && !c.classList.contains("is-active"))
    );
  });
}

/* ---------- ۳) پاشیدن آبمیوه ---------- */
function splash(card, x, y) {
  if (calm) return;

  // لیوان یک لحظه له می‌شود و برمی‌گردد
  card.querySelector(".drink").animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.07, 0.93)", offset: 0.3 },
      { transform: "scale(0.98, 1.03)", offset: 0.65 },
      { transform: "scale(1)" },
    ],
    { duration: 520, easing: "ease-out" }
  );

  // قطره‌ها به بالا می‌پرند و با جاذبه می‌افتند
  for (let i = 0; i < 16; i++) {
    const drop = document.createElement("span");
    const size = 5 + Math.random() * 9;
    const angle = -Math.PI * Math.random();
    const reach = 60 + Math.random() * 80;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach;

    drop.className = "drop";
    drop.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
    card.append(drop);

    drop.animate(
      [
        { translate: "0 0", scale: 1, opacity: 1, easing: "ease-out" },
        { translate: `${dx}px ${dy}px`, scale: 1, opacity: 1, offset: 0.45, easing: "ease-in" },
        { translate: `${dx * 1.4}px ${dy + 120}px`, scale: 0.3, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 400 }
    ).onfinish = () => drop.remove();
  }
}

cards.forEach((card) => {
  card.addEventListener("pointerdown", (e) => {
    const r = card.getBoundingClientRect();
    splash(card, e.clientX - r.left, e.clientY - r.top);
  });
  card.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    splash(card, card.offsetWidth / 2, card.offsetHeight / 2);
  });
});

/* ---------- ۴) تیلت و پارالاکس با حرکت نرم ---------- */
if (canHover && !calm) {
  const clamp = (v) => Math.max(-1, Math.min(1, v));

  cards.forEach((card) => {
    const cur = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let raf = 0;

    const step = () => {
      cur.x += (goal.x - cur.x) * 0.14;
      cur.y += (goal.y - cur.y) * 0.14;
      const done = Math.abs(goal.x - cur.x) < 0.002 && Math.abs(goal.y - cur.y) < 0.002;
      if (done) Object.assign(cur, goal);
      card.style.setProperty("--mx", cur.x.toFixed(3));
      card.style.setProperty("--my", cur.y.toFixed(3));
      raf = done ? 0 : requestAnimationFrame(step);
    };
    const aim = (x, y) => {
      goal.x = x;
      goal.y = y;
      raf ||= requestAnimationFrame(step);
    };

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      aim(
        clamp(((e.clientX - r.left) / r.width) * 2 - 1),
        clamp(((e.clientY - r.top) / r.height) * 2 - 1)
      );
    });
    card.addEventListener("pointerleave", () => aim(0, 0));
  });
}
