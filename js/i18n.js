// Faqat o'zbek tili — til almashtirish o'chirilgan
const translations = {
  uz: {
    "nav.home": "Bosh sahifa",
    "nav.generator": "Generator",
    "nav.players": "Pro O'yinchilar",
    "nav.devices": "Qurilmalar",
    "nav.community": "Jamiyat",
    "nav.about": "Haqida",
    "nav.login": "Kirish",
    "nav.register": "Ro'yxatdan o'tish",
    "nav.tryGen": "Generatorni sinab ko'r",
    "nav.layouts": "Boshqaruv layoutlari",
    "nav.leaderboard": "Reyting",
    "nav.help": "Yordam markazi",
    "nav.contact": "Aloqa",
    "nav.admin": "Admin panel",
    "hero.badge": "Mustaqil fan loyihasi • Norasmiy",
    "hero.title": "PUBG SENSITIVITY PRO",
    "hero.subtitle": "Mukammal sezgirligingizni toping. Smart generator, tasdiqlangan pro sozlamalar, qurilmaga mos tavsiyalar.",
    "hero.cta1": "🚀 Smart Generator",
    "hero.cta2": "Pro o'yinchilarni ko'rish",
    "stats.players": "Pro profillar",
    "stats.devices": "Qurilmalar",
    "stats.settings": "Ulashilgan sozlamalar",
    "stats.langs": "Tillar",
    "features.title": "Nima uchun PUBG Sensitivity Pro?",
    "features.sub": "Raqobatbardosh o'yinchilar uchun premium vositalar",
    "features.f1t": "Smart Generator",
    "features.f1d": "Qurilma, FPS, giroskop, barmoq soni va o'yin uslubiga asoslangan tavsiyalar. Shaffof algoritm, soxta va'dalar yo'q.",
    "features.f2t": "Pro o'yinchilar bazasi",
    "features.f2d": "Eng yaxshi o'yinchilarning tasdiqlangan sezgirlik profillari. Tasdiqlangan va jamiyat ma'lumotlari aniq belgilangan.",
    "features.f3t": "Qurilmaga moslashgan",
    "features.f3d": "iPhone, Samsung, Xiaomi, POCO, OnePlus, Realme va boshqalar uchun sozlamalar.",
    "players.title": "Tanlangan Pro o'yinchilar",
    "players.sub": "Namoyish uchun misol profillar. Har doim rasmiy manbalardan tekshiring.",
    "players.notice": "Bu mustaqil fan loyihasi. Ko'rsatilgan sezgirlik qiymatlari UI namoyishi uchun. Haqiqiy o'yinchi ma'lumotlarini o'ylab topmang. Adminlar faqat ishonchli manbalardan tasdiqlangan qiymatlarni qo'shishi mumkin.",
    "players.viewAll": "Barcha o'yinchilar",
    "devices.title": "Qo'llab-quvvatlanadigan qurilmalar",
    "devices.sub": "Mashhur telefonlar uchun optimallashtirilgan tavsiyalar",
    "cta.title": "Mukammal sezgirligingizni topishga tayyormisiz?",
    "cta.sub": "Smart generatordan foydalaning — bepul, tez va sizning sozlamangizga mos.",
    "cta.btn": "Smart Generatorni ochish",
    "footer.desc": "Mustaqil norasmiy fan loyihasi. PUBG Mobile yoki KRAFTON bilan bog'liq emas.",
    "footer.product": "Mahsulot",
    "footer.community": "Jamiyat",
    "footer.account": "Hisob",
    "footer.disclaimer": "Bu mustaqil, norasmiy fan loyihasi. PUBG Mobile yoki KRAFTON bilan rasmiy aloqani bildirib qo'ymang."
  }
};

let currentLang = 'uz';

function setLanguage(lang) {
  currentLang = 'uz'; // faqat o'zbek
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations.uz && translations.uz[key]) {
      el.textContent = translations.uz[key];
    }
  });
  document.documentElement.lang = 'uz';
}

document.addEventListener('DOMContentLoaded', () => {
  setLanguage('uz');
  // Til almashtirish tugmalarini yashirish
  document.querySelectorAll('.lang-switch').forEach(el => {
    el.style.display = 'none';
  });
});
