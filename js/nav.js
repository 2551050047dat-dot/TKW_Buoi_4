// js/nav.js — Tính năng 1 (menu mobile), Tính năng 2 (navbar khi cuộn),
//             và bài khởi động (nút lên đầu trang).
//
// Phần tử có sẵn trong HTML, ĐÚNG TÊN NÀY, đừng đổi:
//   nút mở menu   : <button aria-expanded="false" aria-controls="nav-mobile">
//   khối menu     : #nav-mobile        (đang có class "hidden")
//   mốc cuộn      : #nav-sentinel      (thẻ rỗng cao 1px, đầu <body>)
//   nút lên đầu   : #nut-len-dau       (CSS hiện nó khi có class "is-visible")

/* ------------------------------------------------------------------ */
/* Tính năng 1 — Menu mobile                        (tiết 2)          */
/* ------------------------------------------------------------------ */
export function initNav() {
  const toggle = document.querySelector('[aria-controls="nav-mobile"]');
  const menu = document.getElementById("nav-mobile");
  if (!toggle || !menu) return;          // trang này không có menu → thoát êm

  // TODO 1 — MỘT hàm duy nhất chịu trách nhiệm đổi trạng thái menu.
  function setOpen(open) {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    document.body.classList.toggle("overflow-hidden", open);
  }

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  // TODO 2 — bấm nút thì đảo trạng thái.
  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  // TODO 3 — ba cách đóng:
  // a. phím ESC — trả tiêu điểm về nút
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // b. bấm ra ngoài vùng header
  document.addEventListener("click", (e) => {
    if (isOpen() && !e.target.closest("header")) {
      setOpen(false);
    }
  });

  // c. màn hình phóng lên desktop (>= 1024px)
  const mql = window.matchMedia("(min-width: 1024px)");
  mql.addEventListener("change", (e) => {
    if (e.matches && isOpen()) {
      setOpen(false);
    }
  });

  // Đóng khi click vào link bên trong menu mobile
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isOpen()) setOpen(false);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Tính năng 2 — Navbar đổi trạng thái khi cuộn      (tiết 2)         */
/* ------------------------------------------------------------------ */
export function initHeaderOnScroll() {
  const header = document.querySelector("header");
  const sentinel = document.getElementById("nav-sentinel");
  if (!header || !sentinel) return;

  // TODO 4 — dùng IntersectionObserver theo dõi #nav-sentinel.
  // Sentinel còn trong màn hình  → đang ở đầu trang.
  // Sentinel trôi mất            → đã cuộn: thêm "shadow-sm" và "is-scrolled"
  const observer = new IntersectionObserver(([entry]) => {
    const isScrolled = !entry.isIntersecting;
    header.classList.toggle("shadow-sm", isScrolled);
    header.classList.toggle("is-scrolled", isScrolled);
  });

  observer.observe(sentinel);
}

/* ------------------------------------------------------------------ */
/* Bài khởi động — nút "Lên đầu trang"               (tiết 1)         */
/* ------------------------------------------------------------------ */
export function initToTop() {
  const btn = document.getElementById("nut-len-dau");
  const sentinel = document.getElementById("nav-sentinel");
  if (!btn || !sentinel) return;

  // rootMargin 400px: nới vùng quan sát thêm 400px về phía trên
  const observer = new IntersectionObserver(
    ([entry]) => {
      btn.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { rootMargin: "400px 0px 0px 0px" }
  );
  observer.observe(sentinel);

  // TODO 6 — bấm nút thì cuộn lên đầu và trả tiêu điểm
  btn.addEventListener("click", () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });

    const skipLink = document.querySelector('a[href="#main"]');
    if (skipLink && typeof skipLink.focus === "function") {
      skipLink.focus();
    } else {
      window.focus();
    }
  });
}
