const WHATSAPP_NUMBER = "9647819924326"; // رقمك بدون +

document.getElementById("year").textContent = new Date().getFullYear();



document.getElementById("contactBtn").addEventListener("click", () => {
  openWhatsApp("مرحباً، أريد الاستفسار عن خدمات المقاولات.");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("cName").value.trim();
  const city = document.getElementById("cCity").value.trim() || "غير محدد";
  const msg = document.getElementById("cMsg").value.trim();

  const text = `مرحباً، أنا ${name}
المدينة: ${city}
الطلب: ${msg}`;
});

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("contactBtn");
  const modal = document.getElementById("contactModal");

  if (!btn || !modal) return;

  const openModal = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  btn.addEventListener("click", openModal);

  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "1") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});