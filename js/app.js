// PUBG Sensitivity Pro - Core App
(function() {
  // Theme
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('psp_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeToggle) {
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('psp_theme', next);
      themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Mobile menu
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Toast
  window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toastContainer') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  function createToastContainer() {
    const c = document.createElement('div');
    c.className = 'toast-container';
    c.id = 'toastContainer';
    document.body.appendChild(c);
    return c;
  }

  // Simple localStorage DB helpers
  window.PSP = {
    get(key, def = []) {
      try {
        const raw = localStorage.getItem('psp_' + key);
        return raw ? JSON.parse(raw) : def;
      } catch { return def; }
    },
    set(key, value) {
      localStorage.setItem('psp_' + key, JSON.stringify(value));
    },
    // Seed initial data if empty
    init() {
      if (!localStorage.getItem('psp_players')) {
        this.set('players', [
          {
            id: 1,
            name: "TeoTemur",
            country: "Uzbekistan",
            device: "iPhone 14 Pro",
            fps: 60,
            gyro: "Always On",
            fingers: 4,
            camera: { noScope: 100, redDot: 85, x2: 70, x3: 55, x4: 45, x6: 30, x8: 20 },
            ads: { noScope: 90, redDot: 75, x2: 60, x3: 45, x4: 35, x6: 25, x8: 15 },
            gyroSens: { noScope: 300, redDot: 280, x2: 250, x3: 200, x4: 150, x6: 100, x8: 80 },
            adsGyro: { noScope: 280, redDot: 260, x2: 230, x3: 180, x4: 140, x6: 90, x8: 70 },
            layout: "4-finger claw",
            verified: false,
            source: "Demo / Placeholder",
            updated: "2026-01-15",
            note: "DEMO DATA — Not real player sensitivity. For UI only."
          },
          {
            id: 2,
            name: "AslamBoy",
            country: "Uzbekistan",
            device: "Samsung Galaxy S23",
            fps: 90,
            gyro: "Scope On",
            fingers: 3,
            camera: { noScope: 110, redDot: 90, x2: 75, x3: 60, x4: 50, x6: 35, x8: 25 },
            ads: { noScope: 95, redDot: 80, x2: 65, x3: 50, x4: 40, x6: 28, x8: 18 },
            gyroSens: { noScope: 250, redDot: 230, x2: 200, x3: 160, x4: 120, x6: 80, x8: 60 },
            adsGyro: { noScope: 230, redDot: 210, x2: 180, x3: 140, x4: 100, x6: 70, x8: 50 },
            layout: "3-finger",
            verified: false,
            source: "Demo / Placeholder",
            updated: "2026-01-10",
            note: "DEMO DATA — Not real player sensitivity. For UI only."
          }
        ]);
      }
      if (!localStorage.getItem('psp_devices')) {
        this.set('devices', [
          { id: 1, name: "iPhone 14 Pro", brand: "Apple", refresh: 120, fps: [60, 90, 120], screen: "6.1\" OLED" },
          { id: 2, name: "Samsung Galaxy S23", brand: "Samsung", refresh: 120, fps: [60, 90, 120], screen: "6.1\" AMOLED" },
          { id: 3, name: "Xiaomi 13", brand: "Xiaomi", refresh: 120, fps: [60, 90, 120], screen: "6.36\" AMOLED" },
          { id: 4, name: "POCO F5", brand: "POCO", refresh: 120, fps: [60, 90, 120], screen: "6.67\" AMOLED" },
          { id: 5, name: "OnePlus 11", brand: "OnePlus", refresh: 120, fps: [60, 90, 120], screen: "6.7\" AMOLED" },
          { id: 6, name: "Realme GT Neo 5", brand: "Realme", refresh: 144, fps: [60, 90, 120], screen: "6.74\" AMOLED" }
        ]);
      }
      if (!localStorage.getItem('psp_admin')) {
        // Default admin: admin / admin123 (change in production!)
        this.set('admin', { username: 'admin', password: 'admin123', role: 'superadmin' });
      }
    }
  };

  PSP.init();
})();
