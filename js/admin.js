(function() {
  // Login o'chirilgan — to'g'ridan-to'g'ri ochiladi

  window.showSection = function(name) {
    document.querySelectorAll('[id^="section-"]').forEach(el => el.classList.add('hidden'));
    document.getElementById('section-' + name)?.classList.remove('hidden');
    document.querySelectorAll('.admin-nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.section === name);
    });
  };

  document.querySelectorAll('.admin-nav a[data-section]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      showSection(a.dataset.section);
    });
  });

  window.renderDashboard = function() {
    const players = PSP.get('players', []);
    const devices = PSP.get('devices', []);
    const saved = PSP.get('savedSettings', []);
    const el = document.getElementById('statCards');
    if (!el) return;
    el.innerHTML = `
      <div class="stat-card"><div class="num">${players.length}</div><div class="lbl">O'yinchilar</div></div>
      <div class="stat-card"><div class="num">${devices.length}</div><div class="lbl">Qurilmalar</div></div>
      <div class="stat-card"><div class="num">${saved.length}</div><div class="lbl">Saqlangan sozlamalar</div></div>
      <div class="stat-card"><div class="num">${players.filter(p=>p.verified).length}</div><div class="lbl">Tasdiqlangan</div></div>
    `;
  };

  window.renderPlayersTable = function() {
    const players = PSP.get('players', []);
    const tbody = document.getElementById('playersTable');
    if (!tbody) return;
    tbody.innerHTML = players.map(p => `
      <tr>
        <td>${p.name}</td>
        <td>${p.device || '—'}</td>
        <td>${p.fps || '—'}</td>
        <td><span class="badge ${p.verified ? 'badge-success' : 'badge-warning'}">${p.verified ? 'Tasdiqlangan' : 'Demo'}</span></td>
        <td>${p.updated || '—'}</td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="editPlayer(${p.id})">Tahrirlash</button>
          <button class="btn btn-sm" style="background:rgba(239,68,68,0.15);color:var(--danger);" onclick="deletePlayer(${p.id})">O'chirish</button>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="6" class="text-muted">Hali o\'yinchilar yo\'q</td></tr>';
  };

  window.renderDevicesTable = function() {
    const devices = PSP.get('devices', []);
    const tbody = document.getElementById('devicesTable');
    if (!tbody) return;
    tbody.innerHTML = devices.map(d => `
      <tr>
        <td>${d.name}</td>
        <td>${d.brand || '—'}</td>
        <td>${d.refresh || '—'} Hz</td>
        <td>${(d.fps || []).join(', ')}</td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="editDevice(${d.id})">Tahrirlash</button>
          <button class="btn btn-sm" style="background:rgba(239,68,68,0.15);color:var(--danger);" onclick="deleteDevice(${d.id})">O'chirish</button>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="text-muted">Qurilmalar yo\'q</td></tr>';
  };

  window.renderSettingsTable = function() {
    const saved = PSP.get('savedSettings', []);
    const tbody = document.getElementById('settingsTable');
    if (!tbody) return;
    tbody.innerHTML = saved.map(s => `
      <tr>
        <td>${s.id}</td>
        <td>${s.summary?.camera ?? '—'}</td>
        <td>${s.summary?.ads ?? '—'}</td>
        <td>${s.summary?.gyro ?? '—'}</td>
        <td>${s.created ? new Date(s.created).toLocaleDateString('uz-UZ') : '—'}</td>
        <td><button class="btn btn-sm" style="background:rgba(239,68,68,0.15);color:var(--danger);" onclick="deleteSetting(${s.id})">O'chirish</button></td>
      </tr>
    `).join('') || '<tr><td colspan="6" class="text-muted">Saqlangan sozlamalar yo\'q</td></tr>';
  };

  // Player CRUD
  document.getElementById('addPlayerBtn')?.addEventListener('click', () => {
    document.getElementById('playerFormTitle').textContent = 'O\'yinchi qo\'shish';
    document.getElementById('playerForm').reset();
    document.getElementById('playerId').value = '';
    document.getElementById('playerFormModal').classList.add('active');
  });

  window.closePlayerForm = function() {
    document.getElementById('playerFormModal').classList.remove('active');
  };

  window.editPlayer = function(id) {
    const players = PSP.get('players', []);
    const p = players.find(x => x.id === id);
    if (!p) return;
    document.getElementById('playerFormTitle').textContent = 'O\'yinchini tahrirlash';
    document.getElementById('playerId').value = p.id;
    document.getElementById('pName').value = p.name || '';
    document.getElementById('pCountry').value = p.country || '';
    document.getElementById('pDevice').value = p.device || '';
    document.getElementById('pFps').value = p.fps || 60;
    document.getElementById('pGyro').value = p.gyro || 'Scope On';
    document.getElementById('pFingers').value = p.fingers || 4;
    document.getElementById('pLayout').value = p.layout || '';
    document.getElementById('pSource').value = p.source || '';
    document.getElementById('pVerified').checked = !!p.verified;
    document.getElementById('playerFormModal').classList.add('active');
  };

  window.deletePlayer = function(id) {
    if (!confirm('Bu o\'yinchi profilini o\'chirasizmi?')) return;
    let players = PSP.get('players', []);
    players = players.filter(p => p.id !== id);
    PSP.set('players', players);
    renderPlayersTable();
    renderDashboard();
    showToast('O\'yinchi o\'chirildi', 'success');
  };

  document.getElementById('playerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    let players = PSP.get('players', []);
    const id = document.getElementById('playerId').value;
    const data = {
      name: document.getElementById('pName').value.trim(),
      country: document.getElementById('pCountry').value.trim(),
      device: document.getElementById('pDevice').value.trim(),
      fps: parseInt(document.getElementById('pFps').value),
      gyro: document.getElementById('pGyro').value,
      fingers: parseInt(document.getElementById('pFingers').value),
      layout: document.getElementById('pLayout').value.trim() || '4-finger claw',
      source: document.getElementById('pSource').value.trim() || 'Admin qo\'shgan',
      verified: document.getElementById('pVerified').checked,
      updated: new Date().toISOString().slice(0, 10),
      note: document.getElementById('pVerified').checked
        ? 'Admin tomonidan tasdiqlangan.'
        : 'Tasdiqlanmagan / Admin kiritgan ma\'lumot.',
      camera: { noScope: 100, redDot: 85, x2: 70, x3: 55, x4: 45, x6: 30, x8: 20 },
      ads: { noScope: 90, redDot: 75, x2: 60, x3: 45, x4: 35, x6: 25, x8: 15 },
      gyroSens: { noScope: 280, redDot: 260, x2: 220, x3: 180, x4: 140, x6: 90, x8: 70 },
      adsGyro: { noScope: 260, redDot: 240, x2: 200, x3: 160, x4: 120, x6: 80, x8: 60 }
    };

    if (id) {
      const idx = players.findIndex(p => p.id === parseInt(id));
      if (idx >= 0) {
        players[idx] = { ...players[idx], ...data, id: parseInt(id) };
      }
    } else {
      data.id = Date.now();
      players.push(data);
    }
    PSP.set('players', players);
    closePlayerForm();
    renderPlayersTable();
    renderDashboard();
    showToast(id ? 'O\'yinchi yangilandi' : 'O\'yinchi qo\'shildi', 'success');
  });

  // Device CRUD
  document.getElementById('addDeviceBtn')?.addEventListener('click', () => {
    const name = prompt('Qurilma nomi (masalan: iPhone 15 Pro):');
    if (!name) return;
    const brand = prompt('Brend (Apple/Samsung/Xiaomi/...):') || 'Other';
    let devices = PSP.get('devices', []);
    devices.push({
      id: Date.now(),
      name,
      brand,
      refresh: 120,
      fps: [60, 90, 120],
      screen: '—'
    });
    PSP.set('devices', devices);
    renderDevicesTable();
    renderDashboard();
    showToast('Qurilma qo\'shildi', 'success');
  });

  window.editDevice = function(id) {
    const devices = PSP.get('devices', []);
    const d = devices.find(x => x.id === id);
    if (!d) return;
    const name = prompt('Qurilma nomi:', d.name);
    if (name === null) return;
    d.name = name;
    PSP.set('devices', devices);
    renderDevicesTable();
    showToast('Qurilma yangilandi', 'success');
  };

  window.deleteDevice = function(id) {
    if (!confirm('Bu qurilmani o\'chirasizmi?')) return;
    let devices = PSP.get('devices', []);
    devices = devices.filter(d => d.id !== id);
    PSP.set('devices', devices);
    renderDevicesTable();
    renderDashboard();
    showToast('Qurilma o\'chirildi', 'success');
  };

  window.deleteSetting = function(id) {
    if (!confirm('Bu sozlamani o\'chirasizmi?')) return;
    let saved = PSP.get('savedSettings', []);
    saved = saved.filter(s => s.id !== id);
    PSP.set('savedSettings', saved);
    renderSettingsTable();
    renderDashboard();
    showToast('O\'chirildi', 'success');
  };

  // Sahifa yuklanganda ishga tushirish
  document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    renderPlayersTable();
    renderDevicesTable();
    renderSettingsTable();
  });
})();
