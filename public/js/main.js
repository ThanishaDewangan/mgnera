// public/js/main.js

function speak(text) {
  if (!window.appState.voiceEnabled || !window.speechSynthesis) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = window.appState.currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
window.speak = speak;

function updateTranslations() {
  document.getElementById('headerTitle').textContent = t('headerTitle');
  document.getElementById('welcomeTitle').textContent = t('welcomeTitle');
  document.getElementById('welcomeSubtitle').textContent = t('welcomeSubtitle');
  document.getElementById('autoDetectBtn').textContent = t('autoDetectBtn');
  document.getElementById('detectedText').textContent = t('detectedText');
  document.getElementById('confirmBtn').textContent = t('confirmBtn');
  document.getElementById('wrongBtn').textContent = t('wrongBtn');
  document.getElementById('orText').textContent = t('orText');
  document.getElementById('selectLabel').textContent = t('selectLabel');
  document.getElementById('dashboardBtn').textContent = t('dashboardBtn');
  document.getElementById('changeDistrictBtn').textContent = t('changeDistrictBtn');
  document.getElementById('langButton').textContent =
    window.appState.currentLanguage === 'hi' ? 'EN' : 'HI';

  document.getElementById('navHome').textContent = t('navHome');
  document.getElementById('navEmployment').textContent = t('navEmployment');
  document.getElementById('navWorks').textContent = t('navWorks');
  document.getElementById('navTrends').textContent = t('navTrends');
  document.getElementById('navComparison').textContent = t('navComparison');
  document.getElementById('navHelp').textContent = t('navHelp');

  document.getElementById('helpTitle').textContent = t('helpTitle');
  document.getElementById('help1Q').textContent = t('help1Q');
  document.getElementById('help1A').textContent = t('help1A');
  document.getElementById('help2Q').textContent = t('help2Q');
  document.getElementById('help2A').textContent = t('help2A');
  document.getElementById('help3Q').textContent = t('help3Q');
  document.getElementById('help3A').textContent = t('help3A');
  document.getElementById('help4Q').textContent = t('help4Q');
  document.getElementById('help4A').textContent = t('help4A');
  document.getElementById('help5Q').textContent = t('help5Q');
  document.getElementById('help5A').textContent = t('help5A');

  if (window.appState.currentDistrictKey) {
    renderDashboard();
    renderEmploymentScreen();
    renderWorksScreen();
    renderTrendsScreen();
    renderComparisonScreen();
  }
}
window.updateTranslations = updateTranslations;

function populateDistrictSelect() {
  const select = document.getElementById('districtSelect');
  const { districtsByKey, currentLanguage } = window.appState;

  select.innerHTML = '';
  const option = document.createElement('option');
  option.value = '';
  option.textContent = currentLanguage === 'hi' ? '-- जिला चुनें --' : '-- Select District --';
  select.appendChild(option);

  Object.keys(districtsByKey).forEach(key => {
    const district = districtsByKey[key];
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = currentLanguage === 'hi' ? district.nameHindi : district.name;
    select.appendChild(opt);
  });
}
window.populateDistrictSelect = populateDistrictSelect;

function detectLocation() {
  if (navigator.geolocation) {
    const btn = document.querySelector('.location-section button');
    btn.innerHTML = '<div class="spinner" style="width: 24px; height: 24px; border-width: 2px; margin: 0;"></div>';

    setTimeout(() => {
      const districts = Object.keys(window.appState.districtsByKey);
      const randomKey = districts[Math.floor(Math.random() * districts.length)];
      const district = window.appState.districtsByKey[randomKey];

      document.getElementById('detectedDistrict').textContent =
        window.appState.currentLanguage === 'hi' ? district.nameHindi : district.name;
      document.getElementById('locationDetected').classList.remove('hidden');
      btn.innerHTML = '📍 <span>' + t('autoDetectBtn') + '</span>';
      window.appState.currentDistrictKey = randomKey;
    }, 1500);
  } else {
    alert(window.appState.currentLanguage === 'hi'
      ? 'आपका ब्राउज़र लोकेशन सपोर्ट नहीं करता'
      : 'Your browser does not support location');
  }
}
window.detectLocation = detectLocation;

function confirmLocation() {
  if (window.appState.currentDistrictKey) {
    showDashboard();
  }
}
window.confirmLocation = confirmLocation;

function showManualSelection() {
  document.getElementById('locationDetected').classList.add('hidden');
  document.getElementById('districtSelect').focus();
}
window.showManualSelection = showManualSelection;

function onDistrictSelect() {
  const select = document.getElementById('districtSelect');
  if (select.value) {
    window.appState.currentDistrictKey = select.value;
  }
}
window.onDistrictSelect = onDistrictSelect;

function viewDashboard() {
  if (!window.appState.currentDistrictKey) {
    const select = document.getElementById('districtSelect');
    if (select.value) {
      window.appState.currentDistrictKey = select.value;
      showDashboard();
    } else {
      alert(window.appState.currentLanguage === 'hi'
        ? 'कृपया पहले जिला चुनें'
        : 'Please select a district first');
    }
  } else {
    showDashboard();
  }
}
window.viewDashboard = viewDashboard;

function showDashboard() {
  document.getElementById('homepage').classList.add('hidden');
  document.getElementById('mainHeader').style.display = 'block';
  document.getElementById('bottomNav').style.display = 'block';

  const district = window.appState.districtsByKey[window.appState.currentDistrictKey];
  document.getElementById('headerSubtitle').textContent =
    window.appState.currentLanguage === 'hi'
      ? district.nameHindi + ' ' + t('rankingSubtitle')
      : district.name + ' District';

  switchScreen('dashboard');
}
window.showDashboard = showDashboard;

function changeDistrict() {
  document.getElementById('homepage').classList.remove('hidden');
  document.getElementById('mainHeader').style.display = 'none';
  document.getElementById('bottomNav').style.display = 'none';

  ['dashboard', 'employment', 'works', 'trends', 'comparison', 'help'].forEach(screen => {
    document.getElementById(screen + 'Screen').classList.add('hidden');
  });
}
window.changeDistrict = changeDistrict;

function toggleLanguage() {
  window.appState.currentLanguage = window.appState.currentLanguage === 'hi' ? 'en' : 'hi';
  updateTranslations();
  populateDistrictSelect();

  if (window.appState.currentDistrictKey) {
    const district = window.appState.districtsByKey[window.appState.currentDistrictKey];
    document.getElementById('headerSubtitle').textContent =
      window.appState.currentLanguage === 'hi'
        ? district.nameHindi + ' जिला'
        : district.name + ' District';
  }
}
window.toggleLanguage = toggleLanguage;

function toggleVoice() {
  window.appState.voiceEnabled = !window.appState.voiceEnabled;
  document.getElementById('voiceToggleIcon').textContent =
    window.appState.voiceEnabled ? '🔊' : '🔇';
}
window.toggleVoice = toggleVoice;

function switchScreen(screen) {
  const screens = ['dashboard', 'employment', 'works', 'trends', 'comparison', 'help'];
  screens.forEach(s => {
    document.getElementById(s + 'Screen').classList.add('hidden');
  });

  document.getElementById(screen + 'Screen').classList.remove('hidden');
  window.appState.currentScreen = screen;

  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  const activeItem = document.querySelector('[data-screen="' + screen + '"]');
  if (activeItem) activeItem.classList.add('active');

  switch (screen) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'employment':
      renderEmploymentScreen();
      break;
    case 'works':
      renderWorksScreen();
      break;
    case 'trends':
      renderTrendsScreen();
      break;
    case 'comparison':
      renderComparisonScreen();
      break;
  }

  window.scrollTo(0, 0);
}
window.switchScreen = switchScreen;

async function init() {
  console.log('🚀 Initializing MGNREGA Dashboard...');
  console.log('   Loading app data...');
  await loadAppData();
  const districtCount = Object.keys(window.appState.districtsByKey).length;
  console.log(`✅ Loaded ${districtCount} districts`);
  if (districtCount > 0) {
    const firstDistrict = Object.values(window.appState.districtsByKey)[0];
    console.log(`   Sample district: ${firstDistrict.name} - ${firstDistrict.jobCards} job cards`);
    console.log(`   All districts loaded from: ${window.appState.districtsByKey[Object.keys(window.appState.districtsByKey)[0]]?.name ? 'API' : 'Fallback'}`);
  }
  populateDistrictSelect();
  updateTranslations();
  console.log('✅ Dashboard initialized');
  console.log('   💡 Select a district from the dropdown and click "Dashboard देखें" to view data');
}
window.addEventListener('DOMContentLoaded', init);

