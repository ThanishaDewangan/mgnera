// public/js/trends.js

window.renderTrendsScreen = function renderTrendsScreen() {
  const { currentDistrictKey, districtsByKey, charts, currentLanguage } = window.appState;
  if (!currentDistrictKey) return;

  const district = districtsByKey[currentDistrictKey];

  const ctx = document.getElementById('trendChart');
  if (charts.trendChart) charts.trendChart.destroy();

  const months = (district.monthlyData || []).map(d => d.month);
  const data = (district.monthlyData || []).map(d => d.personDays / 100000);

  window.appState.charts.trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: currentLanguage === 'hi'
          ? 'व्यक्ति-दिन (लाख में)'
          : 'Person-Days (in Lakhs)',
        data: data,
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#16a34a'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top' },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': ' +
                context.parsed.y.toFixed(1) + ' ' + t('lakh');
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value + ' L';
            }
          }
        }
      }
    }
  });
};

