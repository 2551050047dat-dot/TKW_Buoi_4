// js/pricing.js — Tính năng 5: công tắc giá Tháng / Năm.   (tiết 4)
//
// Phần tử có sẵn trong HTML:
//   công tắc   : #cong-tac-gia  — <button role="switch" aria-checked="false">
//   số tiền    : <span data-price data-monthly="390000" data-yearly="3744000">
//   nhãn kỳ hạn: <span data-price-unit>/tháng</span>

const dong = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

export function initPricing() {
  const sw = document.getElementById("cong-tac-gia");
  if (!sw) return;

  const prices = [...document.querySelectorAll("[data-price]")];
  const units = [...document.querySelectorAll("[data-price-unit]")];
  if (prices.length === 0) return;

  function render(yearly) {
    // TODO 4 — ba việc:
    // a. sw.setAttribute("aria-checked", String(yearly))
    sw.setAttribute("aria-checked", String(yearly));

    // b. mỗi phần tử trong `prices`: đọc el.dataset.yearly hoặc el.dataset.monthly, đổi sang số, format
    prices.forEach((el) => {
      const val = yearly ? el.dataset.yearly : el.dataset.monthly;
      if (val !== undefined) {
        el.textContent = dong.format(Number(val));
      }
    });

    // c. mỗi phần tử trong `units`: "/năm" hoặc "/tháng"
    units.forEach((el) => {
      el.textContent = yearly ? "/năm" : "/tháng";
    });
  }

  // TODO 1 — vẽ lần đầu theo trạng thái đang có trong HTML:
  render(sw.getAttribute("aria-checked") === "true");

  // TODO 2 — bấm công tắc thì đảo trạng thái rồi gọi render()
  sw.addEventListener("click", () => {
    const current = sw.getAttribute("aria-checked") === "true";
    render(!current);
  });

  // TODO 3 — bàn phím: phím Space và Enter đều phải bật/tắt được.
  sw.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
      e.preventDefault();
      const current = sw.getAttribute("aria-checked") === "true";
      render(!current);
    }
  });
}
