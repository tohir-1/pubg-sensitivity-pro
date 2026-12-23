// Transparent Sensitivity Recommendation Algorithm
// No claims of no-recoil or permanent headshots.

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function generateSensitivity(opts) {
  const { brand, fps, gyro, fingers, style, weapon } = opts;

  // Base multipliers
  let baseCamera = 100;
  let baseADS = 85;
  let baseGyro = 250;
  let baseADSGyro = 220;

  // FPS influence: higher FPS → slightly higher sensitivity for smoother tracking
  const fpsMod = { 40: 0.85, 60: 1.0, 90: 1.08, 120: 1.12 }[fps] || 1.0;

  // Gyro influence
  const gyroOn = gyro !== 'off';
  if (!gyroOn) {
    baseCamera *= 1.15;
    baseADS *= 1.1;
    baseGyro = 0;
    baseADSGyro = 0;
  } else if (gyro === 'scope') {
    baseGyro *= 0.9;
    baseADSGyro *= 0.95;
  }

  // Finger count: more fingers → can handle higher sensitivity
  const fingerMod = { 2: 0.8, 3: 0.9, 4: 1.0, 5: 1.05, 6: 1.1 }[fingers] || 1.0;

  // Play style
  if (style === 'aggressive') {
    baseCamera *= 1.12;
    baseADS *= 1.1;
    baseGyro *= 1.08;
  } else if (style === 'sniper') {
    baseCamera *= 0.88;
    baseADS *= 0.85;
    baseGyro *= 0.9;
  }

  // Weapon preference
  if (weapon === 'smg') {
    baseCamera *= 1.08;
    baseADS *= 1.05;
  } else if (weapon === 'sniper' || weapon === 'dmr') {
    baseCamera *= 0.92;
    baseADS *= 0.9;
  }

  // Brand slight tweaks (touch latency / screen size perception)
  if (brand === 'apple') {
    baseCamera *= 0.98;
    baseGyro *= 1.02;
  } else if (brand === 'samsung' || brand === 'oneplus') {
    baseGyro *= 1.03;
  }

  // Apply mods
  baseCamera = clamp(baseCamera * fpsMod * fingerMod, 40, 200);
  baseADS = clamp(baseADS * fpsMod * fingerMod, 30, 180);
  baseGyro = gyroOn ? clamp(baseGyro * fpsMod * fingerMod, 50, 400) : 0;
  baseADSGyro = gyroOn ? clamp(baseADSGyro * fpsMod * fingerMod, 40, 380) : 0;

  // Scope scaling (higher zoom = lower sens)
  const scopes = ['noScope', 'redDot', 'x2', 'x3', 'x4', 'x6', 'x8'];
  const scale = { noScope: 1.0, redDot: 0.88, x2: 0.72, x3: 0.58, x4: 0.48, x6: 0.35, x8: 0.25 };

  const camera = {};
  const ads = {};
  const gyroSens = {};
  const adsGyro = {};

  scopes.forEach(s => {
    camera[s] = clamp(baseCamera * scale[s], 10, 200);
    ads[s] = clamp(baseADS * scale[s], 8, 180);
    gyroSens[s] = gyroOn ? clamp(baseGyro * scale[s] * 1.1, 0, 400) : 0;
    adsGyro[s] = gyroOn ? clamp(baseADSGyro * scale[s] * 1.05, 0, 380) : 0;
  });

  // Layout recommendation
  const layoutMap = {
    2: "Classic 2-thumb layout",
    3: "3-finger (left fire / right aim)",
    4: "4-finger claw (recommended for most)",
    5: "5-finger advanced claw",
    6: "6-finger full claw"
  };

  return {
    camera, ads, gyroSens, adsGyro,
    layout: layoutMap[fingers] || "4-finger claw",
    summary: {
      camera: camera.noScope,
      ads: ads.noScope,
      gyro: gyroSens.noScope,
      adsGyro: adsGyro.noScope
    },
    meta: {
      fps, gyro, fingers, style, weapon, brand,
      note: "Faqat boshlang'ich nuqta. Training mode da mashq qiling va his qilganingizga qarab ±10–20% sozlang."
    }
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  if (!generateBtn) return;

  function runGenerate() {
    const opts = {
      brand: document.getElementById('brand').value,
      model: document.getElementById('model').value,
      fps: parseInt(document.getElementById('fps').value),
      gyro: document.getElementById('gyro').value,
      fingers: parseInt(document.getElementById('fingers').value),
      style: document.getElementById('style').value,
      weapon: document.getElementById('weapon').value
    };

    const result = generateSensitivity(opts);
    window.lastResult = result;

    document.getElementById('resultsEmpty').classList.add('hidden');
    document.getElementById('resultsContent').classList.remove('hidden');

    document.getElementById('sensGrid').innerHTML = `
      <div class="sens-item"><div class="label">Camera (No Scope)</div><div class="value">${result.summary.camera}</div></div>
      <div class="sens-item"><div class="label">ADS (No Scope)</div><div class="value">${result.summary.ads}</div></div>
      <div class="sens-item"><div class="label">Gyroscope</div><div class="value">${result.summary.gyro || 'Off'}</div></div>
      <div class="sens-item"><div class="label">ADS Gyroscope</div><div class="value">${result.summary.adsGyro || 'Off'}</div></div>
    `;

    const scopes = [
      { key: 'noScope', label: 'No Scope / TPP' },
      { key: 'redDot', label: 'Red Dot / Holo' },
      { key: 'x2', label: '2x' },
      { key: 'x3', label: '3x' },
      { key: 'x4', label: '4x' },
      { key: 'x6', label: '6x' },
      { key: 'x8', label: '8x' }
    ];

    document.getElementById('scopeTable').innerHTML = scopes.map(s => `
      <tr>
        <td>${s.label}</td>
        <td>${result.camera[s.key]}</td>
        <td>${result.ads[s.key]}</td>
        <td>${result.gyroSens[s.key] || '—'}</td>
        <td>${result.adsGyro[s.key] || '—'}</td>
      </tr>
    `).join('');

    document.getElementById('layoutRec').textContent = result.layout;
    document.getElementById('algoNote').textContent = result.meta.note;

    showToast('Sezgirlik muvaffaqiyatli generatsiya qilindi!', 'success');
  }

  generateBtn.addEventListener('click', runGenerate);
  document.getElementById('regenerateBtn')?.addEventListener('click', runGenerate);

  document.getElementById('copyBtn')?.addEventListener('click', () => {
    if (!window.lastResult) return;
    const r = window.lastResult;
    const text = `PUBG Sensitivity Pro - Generated Settings
Camera (No Scope): ${r.summary.camera}
ADS (No Scope): ${r.summary.ads}
Gyroscope: ${r.summary.gyro || 'Off'}
ADS Gyro: ${r.summary.adsGyro || 'Off'}
Layout: ${r.layout}
--- Scope Details ---
${['noScope','redDot','x2','x3','x4','x6','x8'].map(s => 
  `${s}: Cam ${r.camera[s]} | ADS ${r.ads[s]} | Gyro ${r.gyroSens[s]||0} | ADSGyro ${r.adsGyro[s]||0}`
).join('\n')}
Note: ${r.meta.note}
Generated by PUBG Sensitivity Pro (unofficial fan project)`;
    navigator.clipboard.writeText(text).then(() => showToast('Buferga nusxalandi!', 'success'))
      .catch(() => showToast('Nusxa olish muvaffaqiyatsiz', 'error'));
  });

  document.getElementById('saveBtn')?.addEventListener('click', () => {
    if (!window.lastResult) return;
    const saved = PSP.get('savedSettings', []);
    saved.unshift({
      id: Date.now(),
      ...window.lastResult,
      created: new Date().toISOString()
    });
    PSP.set('savedSettings', saved.slice(0, 50));
    showToast('Sozlamalar qurilmangizga saqlandi!', 'success');
  });
});
