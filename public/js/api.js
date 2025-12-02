// Load districts either from local Postgres-backed API or fall back to hardcoded data

async function loadDistrictsFromApi() {
  try {
    // Determine API URL - use backend server URL if running separately, otherwise relative
    // Backend typically runs on port 3000, frontend on 8080
    // If frontend is on same origin as backend, use relative URL
    let apiUrl = '/api/districts';
    
    // If frontend is on port 8080 (separate dev server), call backend on 3000
    if (window.location.port === '8080' || window.location.port === '8081') {
      apiUrl = 'http://localhost:3000/api/districts';
    }
    
    console.log('🔄 Fetching districts from:', apiUrl);
    console.log('   Current location:', window.location.href);
    console.log('   Port:', window.location.port);
    
    const res = await fetch(apiUrl);
    
    if (!res.ok) {
      console.warn(`⚠️  API returned status ${res.status}`);
      throw new Error('API HTTP error: ' + res.status);
    }
    
    const json = await res.json();
    console.log('📦 API Response:', {
      success: json.success,
      source: json.source,
      count: json.count || (json.data ? json.data.length : 0)
    });
    
    if (!json.success || !Array.isArray(json.data)) {
      console.warn('⚠️  Unexpected API payload structure:', Object.keys(json));
      throw new Error('Unexpected API payload');
    }
    
    if (json.data.length === 0) {
      console.warn('⚠️  API returned empty data array');
      throw new Error('Empty data array');
    }

    const rows = json.data;
    const districtsByKey = {};

    rows.forEach(row => {
      // Handle data field - could be object (from API) or JSON string (from database)
      let extra = {};
      if (row.data) {
        if (typeof row.data === 'string') {
          try {
            extra = JSON.parse(row.data);
          } catch (e) {
            console.warn('Failed to parse data field for', row.name, e);
          }
        } else {
          extra = row.data;
        }
      }
      
      // Use the district name as key (normalize to match fallback data format)
      const districtKey = row.name;
      
      districtsByKey[districtKey] = {
        name: row.name,
        nameHindi: row.name_hindi || row.name,
        jobCards: parseInt(row.job_cards) || 0,
        activeWorkers: parseInt(row.active_workers) || 0,
        avgDays: Number(row.avg_days) || 0,
        totalExpenditure: parseInt(row.total_expenditure) || 0,
        scWorkers: parseInt(row.sc_workers) || 0,
        stWorkers: parseInt(row.st_workers) || 0,
        womenWorkers: parseInt(row.women_workers) || 0,
        worksCompleted: parseInt(row.works_completed) || 0,
        worksOngoing: parseInt(row.works_ongoing) || 0,
        rank: parseInt(row.rank) || 999,
        wagesSpent: parseInt(row.wages_spent) || 0,
        materialsSpent: parseInt(row.materials_spent) || 0,
        adminSpent: parseInt(row.admin_spent) || 0,
        monthlyData: extra.monthlyData || [],
        workCategories: extra.workCategories || { roads: 0, water: 0, agriculture: 0, buildings: 0 }
      };
    });
    
    console.log(`📊 Processed ${Object.keys(districtsByKey).length} districts`);
    if (Object.keys(districtsByKey).length > 0) {
      const firstDistrict = Object.values(districtsByKey)[0];
      console.log(`   Sample: ${firstDistrict.name} - ${firstDistrict.jobCards} job cards, ${firstDistrict.activeWorkers} workers`);
    }

    const list = Object.values(districtsByKey);
    const sum = list.reduce(
      (acc, d) => ({
        jobCards: acc.jobCards + (d.jobCards || 0),
        avgDays: acc.avgDays + (d.avgDays || 0)
      }),
      { jobCards: 0, avgDays: 0 }
    );
    const n = list.length || 1;

    const stateAverage = {
      jobCards: Math.round(sum.jobCards / n),
      avgDays: Math.round(sum.avgDays / n),
      personDays: 0 // can be computed if API provides this
    };

    console.log(`✅ Successfully loaded ${Object.keys(districtsByKey).length} districts from API`);
    console.log('   First 3 districts:', Object.keys(districtsByKey).slice(0, 3));
    return { districtsByKey, stateAverage };
  } catch (err) {
    console.error('❌ Failed to load data from backend API:', err);
    console.warn('⚠️  Falling back to local data. Error:', err.message);
    return null;
  }
}

window.loadAppData = async function loadAppData() {
  const apiResult = await loadDistrictsFromApi();
  if (apiResult) {
    window.appState.districtsByKey = apiResult.districtsByKey;
    window.appState.stateAverage = apiResult.stateAverage;
  } else {
    window.appState.districtsByKey = window.fallbackDistrictsData;
    window.appState.stateAverage = window.fallbackStateAverage;
  }
};



