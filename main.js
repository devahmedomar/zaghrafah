/* ===========================
   زخرفة | Zakhrafah — Scripts
   =========================== */

// ── Config — ضع بياناتك هنا ──
const CONFIG = {
  whatsappNumber: "201XXXXXXXXX", // رقم الواتساب بالصيغة الدولية بدون +
  whatsappMessage: "السلام عليكم، أنا مهتم بخدماتكم في زخرفة 🌟",
  instagramUrl: "https://instagram.com/zakhrafah",
};

// ── Smooth scroll للروابط ──
function scrollTo(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ── واتساب button ──
document.getElementById("waBtn").addEventListener("click", function () {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  window.open(url, "_blank");
});

// ── Smooth scroll لروابط الـ nav ──
document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ── Occasion cards — تواصل عند الضغط ──
// document.querySelectorAll('.occasion-card').forEach(function (card) {
//   card.addEventListener('click', function () {
//     const name = this.querySelector('h3').textContent;
//     const msg = `السلام عليكم، أنا مهتم بخدمة "${name}" 🌟 ممكن تعرفني بالتفاصيل؟`;
//     const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
//     window.open(url, '_blank');
//   });
// });
