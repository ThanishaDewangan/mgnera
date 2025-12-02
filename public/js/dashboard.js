// Dashboard metrics rendering

function getSuffix(num) {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return num + 'st';
  if (j === 2 && k !== 12) return num + 'nd';
  if (j === 3 && k !== 13) return num + 'rd';
  return num + 'th';
}

window.renderDashboard = function renderDashboard() {
  const { currentDistrictKey, districtsByKey, currentLanguage } = window.appState;
  if (!currentDistrictKey) return;

  const district = districtsByKey[currentDistrictKey];
  const grid = document.getElementById('metricsGrid');

  const percentComplete = (district.avgDays / 100) * 100;
  const progressClass = percentComplete >= 50 ? 'success' : percentComplete >= 30 ? 'warning' : 'danger';
  const percentile = ((75 - district.rank) / 75 * 100).toFixed(0);

  grid.innerHTML = `
    <div class="metric-card success">
      <div class="metric-icon">💳</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">${formatIndianNumber(district.jobCards)}</div>
          <div class="metric-label">${t('jobCardsTitle')}</div>
          <div class="metric-sublabel">${t('jobCardsSubtitle')}</div>
        </div>
        <button class="voice-btn" onclick="speak('${
          currentLanguage === 'hi'
            ? 'आपके जिले में कुल ' + formatIndianNumber(district.jobCards) + ' जॉब कार्ड हैं'
            : 'Your district has total ' + formatIndianNumber(district.jobCards) + ' job cards'
        }')">
          🔊
        </button>
      </div>
    </div>

    <div class="metric-card info">
      <div class="metric-icon">👷</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">${formatIndianNumber(district.activeWorkers)}</div>
          <div class="metric-label">${t('activeWorkersTitle')}</div>
          <div class="metric-sublabel">${t('activeWorkersSubtitle')}</div>
        </div>
        <button class="voice-btn" onclick="speak('${
          currentLanguage === 'hi'
            ? 'इस महीने ' + formatIndianNumber(district.activeWorkers) + ' लोग काम कर रहे हैं'
            : 'This month ' + formatIndianNumber(district.activeWorkers) + ' people are working'
        }')">
          🔊
        </button>
      </div>
    </div>

    <div class="metric-card warning">
      <div class="metric-icon">📅</div>
      <div class="metric-card-header">
        <div style="width: 100%;">
          <div class="metric-value">${district.avgDays} ${t('days')}</div>
          <div class="metric-label">${t('avgDaysTitle')}</div>
          <div class="metric-sublabel">${t('avgDaysSubtitle')}</div>
          <div class="progress-bar">
            <div class="progress-fill ${progressClass}" style="width: ${percentComplete}%"></div>
          </div>
        </div>
        <button class="voice-btn" onclick="speak('${
          currentLanguage === 'hi'
            ? 'हर परिवार को औसत ' + district.avgDays + ' दिन काम मिला है, यह सौ दिन में से है'
            : 'Each family got average ' + district.avgDays + ' days of work out of 100 days'
        }')">
          🔊
        </button>
      </div>
    </div>

    <div class="metric-card primary">
      <div class="metric-icon">🏆</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">
            ${currentLanguage === 'hi'
              ? district.rank + 'वां'
              : getSuffix(district.rank)}
          </div>
          <div class="metric-label">${t('rankingTitle')}</div>
          <div class="metric-sublabel">75 ${t('outOf75')}</div>
          <div class="ranking-badge">${t('betterThan')} ${percentile}% जिलों से</div>
        </div>
        <button class="voice-btn" onclick="speak('${
          currentLanguage === 'hi'
            ? 'आपका जिला उत्तर प्रदेश में पचहत्तर जिलों में से ' + district.rank + ' वें स्थान पर है'
            : 'Your district ranks ' + district.rank + ' out of 75 in Uttar Pradesh'
        }')">
          🔊
        </button>
      </div>
    </div>
  `;

  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(fill => {
      const width = fill.style.width;
      fill.style.width = '0';
      setTimeout(() => {
        fill.style.width = width;
      }, 100);
    });
  }, 100);
};



