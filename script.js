/* ==========================================================================
   BinIT - Waste Management Gamification App
   JavaScript Router & Logic
   ========================================================================== */

const appState = {
  user: {
    name: 'Wojtyla',
    phone: '082184668503',
    bints: 3081,
    exp: 1000,
    expMax: 1500,
    voucherCount: 3,
    totalSetorKg: 14.5,
    rating: 4.8
  },
  currentScreen: 'screen-device-home',
  onboardingIndex: 0,
  selectedWasteType: 'Plastik',
  wasteRatePerKg: 50,
  weightKg: 2.5,
  darkMode: false,

  scannedItem: { name: 'Kaleng', bints: 1 },
  disposalMethod: null,

  activities: [
    {
      id: 0,
      name: 'Kaleng',
      date: '09 Januari 2025',
      status: 'done',
      img: 'assets/kaleng.jpg',
      bints: 125,
      exp: 25,
      participants: null,
      docPhoto: null
    },
    {
      id: 1,
      name: 'Beach Clean-Up',
      date: '15 April 2025',
      status: 'done',
      img: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=400&q=80',
      bints: 200,
      exp: 20,
      participants: [
        { name: 'Michael', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80', rating: 5 },
        { name: 'Ipin', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80', rating: 4 },
        { name: 'Upin', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', rating: 5 },
        { name: 'Mael', avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=100&q=80', rating: 4 }
      ],
      docPhoto: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'Park Sweep',
      date: '25 April 2025',
      status: 'progress',
      img: null,
      bints: 180,
      exp: 36,
      participants: [
        { name: 'Michael', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80', rating: 0 },
        { name: 'Ipin', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80', rating: 0 },
        { name: 'Upin', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', rating: 0 },
        { name: 'Mael', avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=100&q=80', rating: 0 }
      ],
      docPhoto: null
    }
  ],
  currentActivityIndex: null,

  rewards: [
    { brand: 'Indomaret', brandColor: '#207BBE', name: 'eVoucher Indomaret Rp50.000', code: 'XSFD2V' },
    { brand: 'GrabFood', brandColor: '#00B14F', name: 'eVoucher GrabFood Rp25.000', code: 'GF29KP' },
    { brand: 'DANA', brandColor: '#118EEA', name: 'Saldo DANA Rp10.000', code: 'DN7QRT' }
  ],

  friendRecommendations: [
    { name: 'Rahmat Maulana', status: 'Direkomendasikan untukmu', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80', following: false },
    { name: 'Paskal Irvaldi', status: 'Dari kontakmu', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80', following: false },
    { name: 'Alfi Syahrin', status: 'Mengikutimu', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80', following: false }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  // App opens on the phone-home-screen mockup; the splash/timer only
  // starts once the user actually taps the BinIT icon (see openBinItApp()).
  initOnboardingSlider();
  updateBintsUI();
  updateProfileUI();
  renderActivityList();
  renderRewardsList();
  renderFriendRecommendations();
  initDragScrollLists();
});

function navigateTo(screenId) {
  const screens = document.querySelectorAll('.screen');
  screens.forEach(s => s.classList.remove('active'));

  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    appState.currentScreen = screenId;
  }

  const bottomNav = document.getElementById('bottom-nav');
  const hideNavOnScreens = ['screen-device-home', 'screen-splash', 'screen-onboarding', 'screen-login', 'screen-register'];

  if (hideNavOnScreens.includes(screenId)) {
    bottomNav.style.display = 'none';
  } else {
    bottomNav.style.display = 'flex';
  }

  updateBottomNavState(screenId);
}

function updateBottomNavState(screenId) {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));

  const navMap = {
    'screen-home': 'nav-home',
    'screen-misi': 'nav-home',
    'screen-misi-detail': 'nav-home',
    'screen-leaderboard': 'nav-home',
    'screen-tpa-map': 'nav-home',
    'screen-voucher': 'nav-rewards',
    'screen-scan': 'nav-scan',
    'screen-pickup': 'nav-scan',
    'screen-selfstore': 'nav-scan',
    'screen-activity': 'nav-activity',
    'screen-activity-detail': 'nav-activity',
    'screen-profile': 'nav-profile',
    'screen-my-rewards': 'nav-profile',
    'screen-friends': 'nav-profile',
    'screen-badges': 'nav-profile'
  };

  const activeNavId = navMap[screenId];
  if (activeNavId) document.getElementById(activeNavId)?.classList.add('active');
}

/* ---------------- Phone home-screen mockup -> Splash -> Onboarding ---------------- */

function openBinItApp() {
  navigateTo('screen-splash');
  setTimeout(() => {
    navigateTo('screen-onboarding');
  }, 1800);
}

function initOnboardingSlider() {
  const btnNext = document.getElementById('btn-next-onboarding');
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (appState.onboardingIndex < 2) {
        appState.onboardingIndex++;
        updateOnboardingSlide();
      } else {
        navigateTo('screen-login');
      }
    });
  }
}

function updateOnboardingSlide() {
  const slider = document.getElementById('onboarding-slider');
  slider.style.transform = `translateX(-${appState.onboardingIndex * 33.333}%)`;
  updateOnboardingDots();
}

function updateOnboardingDots() {
  document.querySelectorAll('.onboarding-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === appState.onboardingIndex);
  });
}

function skipOnboarding() {
  navigateTo('screen-login');
}

function handleLogin() {
  navigateTo('screen-home');
}

function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

/* ---------------- Dark mode ---------------- */

function toggleDarkMode() {
  appState.darkMode = !appState.darkMode;
  document.documentElement.setAttribute('data-theme', appState.darkMode ? 'dark' : 'light');
}

/* ---------------- Drag-to-scroll for horizontal lists (Misi Terkini, Rekomendasi Teman, etc.) ---------------- */

function initDragScrollLists() {
  document.querySelectorAll('.horizontal-scroll-list').forEach(list => {
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let moved = false;

    const start = (x) => {
      isDown = true;
      moved = false;
      startX = x;
      scrollStart = list.scrollLeft;
      list.classList.add('dragging');
    };
    const move = (x) => {
      if (!isDown) return;
      const delta = x - startX;
      if (Math.abs(delta) > 4) moved = true;
      list.scrollLeft = scrollStart - delta;
    };
    const end = () => {
      isDown = false;
      list.classList.remove('dragging');
    };

    list.addEventListener('mousedown', (e) => start(e.pageX));
    list.addEventListener('mousemove', (e) => move(e.pageX));
    window.addEventListener('mouseup', end);
    list.addEventListener('mouseleave', end);

    list.addEventListener('click', (e) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);

    list.addEventListener('touchstart', (e) => start(e.touches[0].pageX), { passive: true });
    list.addEventListener('touchmove', (e) => move(e.touches[0].pageX), { passive: true });
    list.addEventListener('touchend', end);
  });
}

/* ---------------- Setor Sampah / Deposit Calculator ---------------- */

function selectWasteType(element, typeName, rate) {
  appState.selectedWasteType = typeName;
  appState.wasteRatePerKg = rate;

  document.querySelectorAll('.type-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');

  recalculateBints();
}

function adjustWeight(delta) {
  appState.weightKg = Math.max(0.5, parseFloat((appState.weightKg + delta).toFixed(1)));
  const weightDisplay = document.getElementById('weight-display');
  if (weightDisplay) weightDisplay.innerText = `${appState.weightKg} Kg`;
  recalculateBints();
}

function changeWeight(delta) {
  adjustWeight(delta);
}

function recalculateBints() {
  const bintsEarned = Math.round(appState.weightKg * appState.wasteRatePerKg);
  const expEarned = Math.round(bintsEarned / 5);
  const calcResult = document.getElementById('calc-result');
  if (calcResult) calcResult.innerText = `+${bintsEarned.toLocaleString()} Bints (+${expEarned} exp)`;
}

function processDeposit() {
  const earnedBints = Math.round(appState.weightKg * appState.wasteRatePerKg);
  const earnedExp = Math.round(earnedBints / 5);

  appState.user.bints += earnedBints;
  appState.user.exp += earnedExp;
  appState.user.totalSetorKg = parseFloat((appState.user.totalSetorKg + appState.weightKg).toFixed(1));

  updateBintsUI();
  updateProfileUI();

  showSuccessModal(`Penyetoran Berhasil! +${earnedBints} Bints (+${earnedExp} exp)`, () => {
    navigateTo('screen-home');
  });
}

function submitDeposit() {
  processDeposit();
}

/* ---------------- QR / Camera Scanner ---------------- */

function simulateScan() {
  const chip = document.getElementById('scan-item-chip');
  const capturedImg = document.getElementById('scan-captured-img');
  const laser = document.getElementById('scan-laser');
  const target = document.getElementById('scan-target');
  const hint = document.getElementById('scan-hint');
  const simulateBtn = document.getElementById('btn-simulate-scan');
  const actionRow = document.getElementById('scan-action-row');

  document.getElementById('scan-item-name').innerText = appState.scannedItem.name;
  document.getElementById('scan-item-bints-val').innerText = `${appState.scannedItem.bints} Bints`;

  if (laser) laser.style.display = 'none';
  if (target) target.style.display = 'none';
  if (hint) hint.style.display = 'none';
  if (simulateBtn) simulateBtn.style.display = 'none';
  if (capturedImg) {
    capturedImg.src = 'assets/kaleng.jpg';
    capturedImg.style.display = 'block';
  }
  if (chip) chip.style.display = 'flex';
  if (actionRow) actionRow.style.display = 'flex';
}

function resetScanScreen() {
  const chip = document.getElementById('scan-item-chip');
  const capturedImg = document.getElementById('scan-captured-img');
  const laser = document.getElementById('scan-laser');
  const target = document.getElementById('scan-target');
  const hint = document.getElementById('scan-hint');
  const simulateBtn = document.getElementById('btn-simulate-scan');
  const actionRow = document.getElementById('scan-action-row');

  if (laser) laser.style.display = 'block';
  if (target) target.style.display = 'block';
  if (hint) hint.style.display = 'block';
  if (simulateBtn) simulateBtn.style.display = 'flex';
  if (capturedImg) capturedImg.style.display = 'none';
  if (chip) chip.style.display = 'none';
  if (actionRow) actionRow.style.display = 'none';
}

function chooseDisposalMethod(method) {
  appState.disposalMethod = method;

  const targetScreen = method === 'pickup' ? 'screen-pickup' : 'screen-selfstore';
  const nameEls = document.querySelectorAll(`#${targetScreen} .disposal-item-name`);
  const bintsEls = document.querySelectorAll(`#${targetScreen} .disposal-item-bints`);
  nameEls.forEach(el => el.innerText = appState.scannedItem.name);
  bintsEls.forEach(el => el.innerText = `${appState.scannedItem.bints} Bints`);

  navigateTo(targetScreen);
}

function confirmPickup() {
  showSuccessModal('Penjemputan Terjadwal! Kurir kami akan tiba dalam 1-6 jam.', () => {
    resetScanScreen();
    navigateTo('screen-home');
  });
}

function confirmSelfStore() {
  showSuccessModal(`Penyetoran Berhasil! +${appState.scannedItem.bints} Bints`, () => {
    appState.user.bints += appState.scannedItem.bints;
    updateBintsUI();
    updateProfileUI();
    resetScanScreen();
    navigateTo('screen-home');
  });
}

/* ---------------- Misi: Join mission ---------------- */

// Track whether the user has already joined the current mission
let _misiJoined = false;

function ikutiMisi() {
  const btn = document.getElementById('btn-ikuti-misi');
  if (!btn) return;

  if (_misiJoined) {
    // Already joined — go to activity for documentation upload
    navigateTo('screen-activity');
    return;
  }

  _misiJoined = true;

  // Add user's avatar to participants
  const avatarsContainer = document.getElementById('misi-participant-avatars');
  const moreEl = document.getElementById('misi-avatar-more');
  const label = document.getElementById('misi-participant-label');

  if (avatarsContainer) {
    const userImg = document.createElement('img');
    userImg.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80';
    userImg.alt = appState.user.name;
    userImg.style.border = '2.5px solid var(--primary)';
    // Insert before the "+N" bubble
    if (moreEl) avatarsContainer.insertBefore(userImg, moreEl);
    else avatarsContainer.appendChild(userImg);
  }

  // Update participant count label
  if (label) label.innerText = 'Partisipan (13 Orang)';

  // Change button
  btn.innerHTML = '<i class="fa-solid fa-upload"></i> Unggah Dokumentasi';
  btn.style.background = 'var(--accent-gold)';
  btn.style.color = '#1a1a1a';
  btn.onclick = () => openActivityDetail(1); // index 1 = Beach Clean-Up

  showSuccessModal('Selamat! Kamu telah bergabung dalam misi Beach Clean Up 🎉');
}

/* ---------------- Voucher / Rewards ---------------- */

function redeemVoucher(voucherName, cost) {
  if (appState.user.bints < cost) {
    showErrorModal(`Bints tidak cukup! Kamu butuh ${cost.toLocaleString()} Bints, saldo kamu ${appState.user.bints.toLocaleString()} Bints.`);
    return;
  }

  appState.user.bints -= cost;
  updateBintsUI();
  updateProfileUI();
  showSuccessModal('Voucher Berhasil Ditukar! 🎉', () => {
    navigateTo('screen-home');
  });
}

/* ---------------- TPA Map ---------------- */

// Stores selected TPA name for the directions modal
let _currentTpaName = 'TPS 3R Medan Baru';
let _currentTpaCoords = '3.5952,98.6722'; // Medan coords placeholder

function selectTpaPin(el, name, address, distance, hours) {
  // Deactivate all pins
  document.querySelectorAll('.tpa-map-pin').forEach(p => p.classList.remove('active-pin'));
  el.classList.add('active-pin');

  // Update card
  const nameEl = document.getElementById('tpa-name');
  const addressEl = document.getElementById('tpa-address');
  const distEl = document.getElementById('tpa-dist-badge');
  const hoursEl = document.getElementById('tpa-hours');
  if (nameEl) nameEl.innerText = name;
  if (addressEl) addressEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${address}`;
  if (distEl) distEl.innerText = distance;
  if (hoursEl) hoursEl.innerText = hours;

  _currentTpaName = name;

  // Slide-in animation
  const card = document.getElementById('tpa-info-card');
  if (card) {
    card.classList.remove('tpa-card-slide-in');
    void card.offsetWidth; // reflow
    card.classList.add('tpa-card-slide-in');
  }
}

function openDirectionsModal() {
  const msgEl = document.getElementById('directions-modal-msg');
  if (msgEl) msgEl.innerText = `Anda akan diarahkan ke Google Maps untuk petunjuk arah menuju ${_currentTpaName}.`;
  document.getElementById('directions-modal').classList.add('active');
}

function confirmOpenMaps() {
  closeModal('directions-modal');
  // Open Google Maps directions in a new tab (works on mobile)
  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(_currentTpaName)}+Medan`;
  window.open(mapsUrl, '_blank');
}

// Legacy alias kept for any old callers
function showTpaDetail(name, distance) {
  const pin = document.querySelector('.tpa-map-pin');
  if (pin) selectTpaPin(pin, name, name + ' (' + distance + ')', distance, '08:00 - 17:00');
}

/* ---------------- Activity list + detail (rating & documentation) ---------------- */

function renderActivityList() {
  const container = document.getElementById('activity-list-container');
  if (!container) return;

  if (appState.activities.length === 0) {
    container.innerHTML = `<div class="activity-empty">Belum ada aktivitas.</div>`;
    return;
  }

  container.innerHTML = appState.activities.map((a, index) => {
    const thumb = a.img
      ? `<img src="${a.img}" alt="${a.name}" class="activity-thumb">`
      : `<div class="activity-thumb activity-thumb-placeholder"><i class="fa-regular fa-image"></i><span>image coming soon</span></div>`;
    const statusClass = a.status === 'done' ? 'status-done' : 'status-progress';
    const statusLabel = a.status === 'done' ? 'Selesai' : 'Berlangsung';

    return `
      <div class="activity-item" onclick="openActivityDetail(${index})">
        ${thumb}
        <div class="activity-info">
          <h4>${a.name}</h4>
          <span class="activity-date">${a.date}</span>
          <span class="activity-status ${statusClass}">${statusLabel}</span>
        </div>
        <button class="activity-delete-btn" onclick="event.stopPropagation(); deleteActivityItem(${index})">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>`;
  }).join('');
}

function deleteActivityItem(index) {
  const itemEls = document.querySelectorAll('#activity-list-container .activity-item');
  const item = itemEls[index];
  if (item) {
    item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateX(30px)';
  }
  setTimeout(() => {
    appState.activities.splice(index, 1);
    renderActivityList();
  }, 250);
}

function openActivityDetail(index) {
  appState.currentActivityIndex = index;
  const a = appState.activities[index];
  if (!a) return;

  document.getElementById('activity-detail-title').innerText = a.name;
  document.getElementById('activity-detail-date').innerText = a.date;

  const bannerImg = document.getElementById('activity-detail-banner');
  if (a.img) {
    bannerImg.src = a.img;
    bannerImg.style.display = 'block';
  } else {
    bannerImg.style.display = 'none';
  }

  const statusBadge = document.getElementById('activity-detail-status');
  statusBadge.innerText = a.status === 'done' ? 'Selesai' : 'Berlangsung';
  statusBadge.className = 'activity-status ' + (a.status === 'done' ? 'status-done' : 'status-progress');

  document.getElementById('activity-detail-bints').innerText = `+${a.bints} Bints`;
  document.getElementById('activity-detail-exp').innerText = `+${a.exp} exp`;

  const docPreview = document.getElementById('activity-doc-preview');
  const docPlaceholder = document.getElementById('activity-doc-placeholder');
  if (a.docPhoto) {
    docPreview.src = a.docPhoto;
    docPreview.style.display = 'block';
    docPlaceholder.style.display = 'none';
  } else {
    docPreview.style.display = 'none';
    docPlaceholder.style.display = 'flex';
  }

  const participantsSection = document.getElementById('activity-participants-section');
  const participantsList = document.getElementById('activity-participants-list');
  if (a.participants && a.participants.length) {
    participantsSection.style.display = 'block';
    participantsList.innerHTML = a.participants.map((p, pIndex) => `
      <div class="rating-participant-row">
        <img src="${p.avatar}" alt="${p.name}" class="rating-participant-avatar">
        <span class="rating-participant-name">${p.name}</span>
        <div class="rating-stars" data-participant="${pIndex}">
          ${[1, 2, 3, 4, 5].map(star => `<i class="fa-solid fa-star rating-star ${star <= p.rating ? 'filled' : ''}" onclick="rateParticipant(${pIndex}, ${star})"></i>`).join('')}
        </div>
      </div>`).join('');
  } else {
    participantsSection.style.display = 'none';
  }

  const finishBtn = document.getElementById('activity-finish-btn');
  finishBtn.innerText = a.status === 'progress' ? 'Selesai' : 'Bagikan';

  navigateTo('screen-activity-detail');
}

function rateParticipant(participantIndex, starValue) {
  const a = appState.activities[appState.currentActivityIndex];
  if (!a || !a.participants) return;
  a.participants[participantIndex].rating = starValue;

  const row = document.querySelectorAll(`.rating-stars[data-participant="${participantIndex}"] .rating-star`);
  row.forEach((starEl, i) => {
    starEl.classList.toggle('filled', i < starValue);
  });
}

function triggerDocUpload() {
  document.getElementById('activity-doc-input').click();
}

function handleDocUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const a = appState.activities[appState.currentActivityIndex];
    if (a) a.docPhoto = e.target.result;

    const docPreview = document.getElementById('activity-doc-preview');
    const docPlaceholder = document.getElementById('activity-doc-placeholder');
    docPreview.src = e.target.result;
    docPreview.style.display = 'block';
    docPlaceholder.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function finishActivity() {
  const a = appState.activities[appState.currentActivityIndex];
  if (!a) return;

  if (a.status === 'progress') {
    a.status = 'done';
    appState.user.bints += a.bints;
    appState.user.exp += a.exp;
    updateBintsUI();
    updateProfileUI();
    showSuccessModal(`Dokumentasi Terkirim! +${a.bints} Bints (+${a.exp} exp)`, () => {
      renderActivityList();
      navigateTo('screen-activity');
    });
  } else {
    showSuccessModal('Aktivitas dibagikan ke teman-temanmu!', () => {
      navigateTo('screen-activity');
    });
  }
}

/* ---------------- Shared UI updates ---------------- */

function updateBintsUI() {
  const valStr = appState.user.bints.toLocaleString();

  const homeBints = document.getElementById('home-bints-val');
  const headerBints = document.getElementById('header-bints-val');
  const voucherBints = document.getElementById('voucher-screen-bints');
  const homeExp = document.getElementById('home-exp-val');
  const homeSetor = document.getElementById('home-total-setor');

  if (homeBints) homeBints.innerHTML = `${valStr} <span>Bints</span>`;
  if (headerBints) headerBints.innerText = `${valStr} Bints`;
  if (voucherBints) voucherBints.innerText = `${valStr} Bints`;
  if (homeExp) homeExp.innerText = `${appState.user.exp.toLocaleString()} Exp`;
  if (homeSetor) homeSetor.innerText = `${appState.user.totalSetorKg} Kg`;
}

function updateProfileUI() {
  const profileBints = document.getElementById('profile-bints-val');
  const profileVoucher = document.getElementById('profile-voucher-val');
  const profileExpBar = document.getElementById('profile-exp-bar-fill');
  const profileExpLabel = document.getElementById('profile-exp-label');

  if (profileBints) profileBints.innerText = `${appState.user.bints.toLocaleString()} Bints`;
  if (profileVoucher) profileVoucher.innerText = `${appState.user.voucherCount} Voucher`;
  if (profileExpBar) {
    const pct = Math.min(100, Math.round((appState.user.exp / appState.user.expMax) * 100));
    profileExpBar.style.width = `${pct}%`;
  }
  if (profileExpLabel) profileExpLabel.innerText = `${appState.user.exp.toLocaleString()}/${appState.user.expMax.toLocaleString()} exp`;
}

function showSuccessModal(message, onCloseCallback) {
  const modal = document.getElementById('success-modal');
  const msgEl = document.getElementById('modal-msg');
  if (msgEl) msgEl.innerText = message;
  modal.classList.add('active');

  setTimeout(() => {
    closeModal('success-modal');
    if (onCloseCallback) onCloseCallback();
  }, 1800);
}

function showErrorModal(message) {
  const modal = document.getElementById('error-modal');
  const msgEl = document.getElementById('error-modal-msg');
  if (msgEl) msgEl.innerText = message;
  modal.classList.add('active');

  setTimeout(() => {
    closeModal('error-modal');
  }, 2200);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

/* ---------------- My Rewards (redeemed voucher codes) ---------------- */

function renderRewardsList() {
  const container = document.getElementById('rewards-list-container');
  if (!container) return;

  if (appState.rewards.length === 0) {
    container.innerHTML = `<div class="rewards-empty">Belum ada voucher yang ditukar.</div>`;
    return;
  }

  container.innerHTML = appState.rewards.map(r => `
    <div class="reward-ticket">
      <div class="reward-ticket-left">
        <span class="reward-ticket-brand" style="color:${r.brandColor}">${r.brand}</span>
        <span class="reward-ticket-name">${r.name}</span>
      </div>
      <div class="reward-ticket-divider"></div>
      <div class="reward-ticket-right">
        <small>Kode</small>
        <span class="reward-ticket-code">${r.code}</span>
      </div>
    </div>`).join('');
}

/* ---------------- Find Friends (Temukan Temanmu) ---------------- */

function renderFriendRecommendations() {
  const container = document.getElementById('friends-recommend-list');
  if (!container) return;

  if (appState.friendRecommendations.length === 0) {
    container.innerHTML = `<div class="rewards-empty">Belum ada rekomendasi teman saat ini.</div>`;
    return;
  }

  container.innerHTML = appState.friendRecommendations.map((f, index) => `
    <div class="friend-recommend-card">
      <button class="friend-recommend-dismiss" onclick="dismissFriendRecommendation(${index})"><i class="fa-solid fa-xmark"></i></button>
      <img src="${f.avatar}" alt="${f.name}" class="friend-recommend-avatar">
      <div class="friend-recommend-info">
        <span class="friend-recommend-name">${f.name}</span>
        <span class="friend-recommend-status">${f.status}</span>
      </div>
      <button class="friend-recommend-follow ${f.following ? 'following' : ''}" onclick="toggleFollowFriend(${index})">${f.following ? 'Diikuti' : 'Ikuti'}</button>
    </div>`).join('');
}

function dismissFriendRecommendation(index) {
  appState.friendRecommendations.splice(index, 1);
  renderFriendRecommendations();
}

function toggleFollowFriend(index) {
  const f = appState.friendRecommendations[index];
  if (!f) return;
  f.following = !f.following;
  renderFriendRecommendations();
}
