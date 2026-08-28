// js/faq.js — Tính năng 3: accordion câu hỏi thường gặp.   (tiết 3)
//
// Phần tử có sẵn trong HTML:
//   khu vực   : #cau-hoi
//   nút hỏi   : <button data-faq-trigger aria-expanded="false" aria-controls="faq-p1">
//   khối đáp  : <div id="faq-p1" hidden>
// Năm cặp trigger/panel đã đánh số faq-t1..t5 và faq-p1..p5.

export function initFaq() {
  const root = document.getElementById("cau-hoi");
  if (root) {
    setupFaqContainer(root);
  }

  // Hỗ trợ trang bảng giá (FAQ về thanh toán)
  const pricingFaq = document.querySelector("[aria-labelledby='faq-gia-title']");
  if (pricingFaq && pricingFaq !== root) {
    setupFaqContainer(pricingFaq);
  }
}

function setupFaqContainer(root) {
  const triggers = [...root.querySelectorAll("[data-faq-trigger]")];
  if (triggers.length === 0) return;

  // TODO 1 — hàm đổi trạng thái MỘT mục. Hai việc, luôn đi cùng nhau:
  // a. trigger.setAttribute("aria-expanded", String(open))
  // b. panel.hidden = !open
  function setOpen(trigger, open) {
    trigger.setAttribute("aria-expanded", String(open));
    const panelId = trigger.getAttribute("aria-controls");
    if (!panelId) return;
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.hidden = !open;
    }
  }

  // TODO 2 — MỘT listener cho cả nhóm (event delegation) trên root
  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger || !triggers.includes(trigger)) return;

    // 1. đọc trước xem mục vừa bấm SẼ mở hay SẼ đóng
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";

    // 2. đóng hết tất cả
    triggers.forEach((t) => setOpen(t, false));

    // 3. nếu là "sẽ mở" thì mở lại đúng cái vừa bấm
    if (willOpen) {
      setOpen(trigger, true);
    }
  });

  // TODO 3 — Mũi tên Lên/Xuống, phím Home/End chuyển tiêu điểm giữa các câu hỏi
  root.addEventListener("keydown", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger || !triggers.includes(trigger)) return;

    const idx = triggers.indexOf(trigger);
    if (idx === -1) return;

    let targetIdx = -1;
    if (e.key === "ArrowDown") {
      targetIdx = (idx + 1) % triggers.length;
    } else if (e.key === "ArrowUp") {
      targetIdx = (idx - 1 + triggers.length) % triggers.length;
    } else if (e.key === "Home") {
      targetIdx = 0;
    } else if (e.key === "End") {
      targetIdx = triggers.length - 1;
    }

    if (targetIdx !== -1) {
      e.preventDefault();
      triggers[targetIdx].focus();
    }
  });

  // TODO 4 — Trạng thái ban đầu: đóng hết
  triggers.forEach((t) => setOpen(t, false));
}
