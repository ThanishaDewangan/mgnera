// public/js/employment.js

window.renderEmploymentScreen = function renderEmploymentScreen() {
  const { currentDistrictKey, districtsByKey, charts, currentLanguage } = window.appState;
  if (!currentDistrictKey) return;

  const district = districtsByKey[currentDistrictKey];

  const ctx = document.getElementById('daysChart');
  if (charts.daysChart) charts.daysChart.destroy();

  window.appState.charts.daysChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        currentLanguage === 'hi' ? 'काम मिला' : 'Work Provided',
        currentLanguage === 'hi' ? 'बाकी' : 'Remaining'
      ],
      datasets: [{
        data: [district.avgDays, 100 - district.avgDays],
        backgroundColor: ['#16a34a', '#f0f0f0'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + ' ' + t('days');
            }
          }
        }
      },
      cutout: '70%'
    }
  });

  const wagesPercent = (district.wagesSpent / district.totalExpenditure * 100).toFixed(0);
  const materialsPercent = (district.materialsSpent / district.totalExpenditure * 100).toFixed(0);
  const adminPercent = (district.adminSpent / district.totalExpenditure * 100).toFixed(0);

  document.getElementById('expenditureBreakdown').innerHTML = `
    <div class="expenditure-item">
      <div class="expenditure-label">${t('wages')}</div>
      <div class="expenditure-bar wages" style="width: ${wagesPercent}%">
        ${formatIndianNumber(district.wagesSpent)} (${wagesPercent}%)
      </div>
    </div>
    <div class="expenditure-item">
      <div class="expenditure-label">${t('materials')}</div>
      <div class="expenditure-bar materials" style="width: ${materialsPercent}%">
        ${formatIndianNumber(district.materialsSpent)} (${materialsPercent}%)
      </div>
    </div>
    <div class="expenditure-item">
      <div class="expenditure-label">${t('admin')}</div>
      <div class="expenditure-bar admin" style="width: ${adminPercent}%">
        ${formatIndianNumber(district.adminSpent)} (${adminPercent}%)
      </div>
    </div>
  `;

  const totalWorkers = district.activeWorkers;
  const scPercent = (district.scWorkers / totalWorkers * 100).toFixed(0);
  const stPercent = (district.stWorkers / totalWorkers * 100).toFixed(0);
  const womenPercent = (district.womenWorkers / totalWorkers * 100).toFixed(0);

  document.getElementById('workerStats').innerHTML = `
    <div class="worker-stat">
      <div class="percentage">${scPercent}%</div>
      <div class="label">${t('scWorkers')}</div>
      <div class="count">${formatIndianNumber(district.scWorkers)}</div>
    </div>
    <div class="worker-stat">
      <div class="percentage">${stPercent}%</div>
      <div class="label">${t('stWorkers')}</div>
      <div class="count">${formatIndianNumber(district.stWorkers)}</div>
    </div>
    <div class="worker-stat">
      <div class="percentage">${womenPercent}%</div>
      <div class="label">${t('women')}</div>
      <div class="count">${formatIndianNumber(district.womenWorkers)}</div>
    </div>
  `;
};

