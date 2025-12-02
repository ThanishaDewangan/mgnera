// public/js/works.js

window.renderWorksScreen = function renderWorksScreen() {
  const { currentDistrictKey, districtsByKey, currentLanguage } = window.appState;
  if (!currentDistrictKey) return;

  const district = districtsByKey[currentDistrictKey];

  document.getElementById('completedCount').textContent =
    district.worksCompleted.toLocaleString('en-IN');

  const categories = district.workCategories || {};
  document.getElementById('categoryGrid').innerHTML = `
    <div class="category-item">
      <div class="icon">🛣️</div>
      <div class="count">${categories.roads || 0}</div>
      <div class="label">${t('roads')}</div>
    </div>
    <div class="category-item">
      <div class="icon">💧</div>
      <div class="count">${categories.water || 0}</div>
      <div class="label">${t('water')}</div>
    </div>
    <div class="category-item">
      <div class="icon">🌾</div>
      <div class="count">${categories.agriculture || 0}</div>
      <div class="label">${t('agriculture')}</div>
    </div>
    <div class="category-item">
      <div class="icon">🏛️</div>
      <div class="count">${categories.buildings || 0}</div>
      <div class="label">${t('buildings')}</div>
    </div>
  `;

  const ongoingWorks = [
    {
      icon: '🛣️',
      name: currentLanguage === 'hi'
        ? 'सड़क निर्माण - ग्राम पंचायत रामपुर'
        : 'Road Construction - Rampur Gram Panchayat',
      progress: 65,
      workers: 120
    },
    {
      icon: '💧',
      name: currentLanguage === 'hi'
        ? 'तालाब निर्माण - गाँव सीतापुर'
        : 'Pond Construction - Sitapur Village',
      progress: 45,
      workers: 85
    },
    {
      icon: '🌾',
      name: currentLanguage === 'hi'
        ? 'कृषि भूमि विकास - लखनपुर'
        : 'Agricultural Land Development - Lakhanpur',
      progress: 78,
      workers: 95
    },
    {
      icon: '🏛️',
      name: currentLanguage === 'hi'
        ? 'सामुदायिक भवन - गोपालपुर'
        : 'Community Building - Gopalpur',
      progress: 52,
      workers: 68
    }
  ];

  document.getElementById('workCards').innerHTML = ongoingWorks.map(work => `
    <div class="work-card">
      <div class="work-card-header">
        <div class="work-icon">${work.icon}</div>
        <div>
          <h4>${work.name}</h4>
        </div>
      </div>
      <div class="work-progress">
        <div class="work-progress-bar">
          <div class="work-progress-fill" style="width: ${work.progress}%"></div>
        </div>
        <div class="work-meta">
          <span>${work.progress}% ${currentLanguage === 'hi' ? 'पूर्ण' : 'Complete'}</span>
          <span>${work.workers} ${t('workers')}</span>
        </div>
      </div>
    </div>
  `).join('');
};

