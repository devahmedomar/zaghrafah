/* ===========================
   زخرفة | occasion.js — shared
   =========================== */

const CONFIG = {
  whatsappNumber: '201XXXXXXXXX',
};

function openWhatsapp(occasionName) {
  const msg = `السلام عليكم، أنا مهتم بخدمة "${occasionName}" 🌟 ممكن تعرفني بالتفاصيل والأسعار؟`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

document.querySelectorAll('.wa-btn, .btn-gold').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = document.querySelector('.occ-hero h1')?.textContent || 'مناسبة';
    openWhatsapp(title);
  });
});
