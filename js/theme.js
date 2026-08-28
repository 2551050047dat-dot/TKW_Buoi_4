// js/theme.js — Tính năng 4: công tắc nền sáng / nền tối.   (tiết 3)
//
// Phần tử có sẵn: nút #nut-nen-toi trong navbar.
//
// LƯU Ý QUAN TRỌNG: việc BẬT nền tối lúc tải trang KHÔNG nằm ở file này mà ở
// đoạn script inline trong <head> (xem TODO trong index.html). File này nạp ở
// cuối <body>, lúc đó trình duyệt đã vẽ nền trắng rồi — đặt ở đây thì người
// dùng thấy một cú chớp trắng mỗi lần tải trang.
// File này chỉ lo phần BẤM NÚT ĐỂ ĐỔI.

const KEY = "theme";

export function initTheme() {
  const btn = document.getElementById("nut-nen-toi");
  if (!btn) return;

  const root = document.documentElement;
  const isDark = () => root.classList.contains("dark");

  function sync() {
    // TODO 4 — nút này là một công tắc hai trạng thái:
    const dark = isDark();
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? "Chuyển sang nền sáng" : "Chuyển sang nền tối");
  }

  // TODO 1 — đồng bộ nút với trạng thái mà script inline đã đặt sẵn.
  sync();

  // TODO 2 — bấm nút thì làm ba việc:
  btn.addEventListener("click", () => {
    // a. root.classList.toggle("dark")
    root.classList.toggle("dark");
    // b. localStorage.setItem(KEY, ...)
    localStorage.setItem(KEY, isDark() ? "dark" : "light");
    // c. sync()
    sync();
  });

  // TODO 3 — người dùng đổi cài đặt hệ điều hành trong lúc đang mở trang.
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  if (media && typeof media.addEventListener === "function") {
    media.addEventListener("change", (e) => {
      // Chỉ nghe theo hệ điều hành khi người dùng CHƯA từng tự chọn
      if (!localStorage.getItem(KEY)) {
        root.classList.toggle("dark", e.matches);
        sync();
      }
    });
  }
}
