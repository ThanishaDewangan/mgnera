// public/js/comparison.js

function getSuffix(num) {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return num + 'st';
  if (j === 2 && k !== 12) return num + 'nd';
  if (j === 3 && k !== 13) return num + 'rd';
  return num + 'th';
}

window.renderComparisonScreen = function renderComparisonScreen() {
  const { currentDistrictKey, districtsByKey, charts, stateAverage, currentLanguage } = window.appState;
  if (!currentDistrictKey) return;

  const district = districtsByKey[currentDistrictKey];

  const jobCardsDiff = district.jobCards > stateAverage.jobCards ? '↓' : '↑';
  const avgDaysDiff = district.avgDays > stateAverage.avgDays ? '↑' : '↓';
  const avgDaysColor = district.avgDays > stateAverage.avgDays ? 'up' : 'down';

  document.getElementById('mainComparison').innerHTML = `
    <div class="comparison-card highlight">
      <div class="comparison-badge">${t('yourDistrict')}</div>
      <div class="comparison-metrics">
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('jobCardsTitle')}</span>
          <span class="comparison-metric-value">${formatIndianNumber(district.jobCards)}</span>
        </div>
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('avgDaysTitle')}</span>
          <span class="comparison-metric-value">
            ${district.avgDays} ${t('days')}
            <span class="trend-indicator ${avgDaysColor}">${avgDaysDiff}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="comparison-card">
      <div class="comparison-badge" style="background: var(--color-text-secondary);">${t('stateAvg')}</div>
      <div class="comparison-metrics">
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('jobCardsTitle')}</span>
          <span class="comparison-metric-value">${formatIndianNumber(stateAverage.jobCards)}</span>
        </div>
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('avgDaysTitle')}</span>
          <span class="comparison-metric-value">${stateAverage.avgDays} ${t('days')}</span>
        </div>
      </div>
    </div>
  `;

  const ctx = document.getElementById('rankingChart');
  if (charts.rankingChart) charts.rankingChart.destroy();

  const rankingData = Array(75).fill(1);
  const backgroundColors = rankingData.map((_, i) => {
    if (i + 1 === district.rank) return '#2563eb';
    if (i + 1 <= 25) return '#16a34a';
    if (i + 1 <= 50) return '#eab308';
    return '#dc2626';
  });

  window.appState.charts.rankingChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: rankingData.map((_, i) => i + 1),
      datasets: [{
        label: currentLanguage === 'hi' ? 'जिला रैंकिंग' : 'District Ranking',
        data: rankingData,
        backgroundColor: backgroundColors,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: function(context) {
              const rank = Number(context[0].label);
              if (rank === district.rank) {
                return (currentLanguage === 'hi'
                  ? 'आपका जिला: '
                  : 'Your District: ') +
                  (currentLanguage === 'hi' ? rank + 'वां' : getSuffix(rank));
              }
              return (currentLanguage === 'hi' ? 'रैंक: ' : 'Rank: ') + rank;
            },
            label: function() {
              return '';
            }
          }
        }
      },
      scales: {
        y: { display: false },
        x: {
          ticks: {
            autoSkip: true,
            maxTicksLimit: 15
          }
        }
      }
    }
  });
};

