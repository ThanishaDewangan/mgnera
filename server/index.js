const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const https = require('https');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection (optional - app works without it using fallback data)
let pool = null;
try {
  if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('username')) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });
    console.log('✅ Database connection configured');
  } else {
    console.log('⚠️  DATABASE_URL not configured or using placeholder values.');
    console.log('   App will use API data directly and fallback to frontend data if API fails.');
  }
} catch (error) {
  console.log('⚠️  Database connection error:', error.message);
  console.log('   App will work with API and fallback data only.');
}

// Configuration
const API_REFRESH_INTERVAL = 60 * 60 * 1000; // Refresh database from API every 1 hour
let lastApiRefresh = null;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Helper function to fetch from data.gov.in API
async function fetchFromDataGovAPI() {
  return new Promise((resolve, reject) => {
    const apiKey = process.env.DATA_GOV_IN_API_KEY || process.env.DATA_GOV_API_KEY || '';
    const resourceId = process.env.DATASET_RESOURCE_ID || process.env.MGNREGA_RESOURCE_ID || '';
    const targetState = process.env.TARGET_STATE || 'UTTAR PRADESH';
    
    if (!apiKey || !resourceId) {
      console.log('⚠️  API key or resource ID not configured. Will use database/fallback data.');
      console.log('   Set DATA_GOV_IN_API_KEY and DATASET_RESOURCE_ID in .env file');
      return resolve(null);
    }

    // Construct API URL for data.gov.in
    // Format: https://api.data.gov.in/resource/{resource-id}?api-key={api-key}&format=json&filters[field]=value
    // Use offset and limit for pagination if needed
    const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=10000&offset=0&filters[state_name]=${encodeURIComponent(targetState)}`;
    
    console.log('🔄 Fetching data from data.gov.in API...');
    console.log(`   Resource ID: ${resourceId}`);
    console.log(`   State: ${targetState}`);
    console.log(`   URL: ${url.replace(apiKey, '***')}`); // Don't log API key
    
    const request = https.get(url, (res) => {
      let data = '';
      let dataLength = 0;
      const maxSize = 50 * 1024 * 1024; // 50MB limit
      
      // Handle rate limiting or errors
      if (res.statusCode === 429) {
        console.warn('⚠️  API rate limit reached. Using database/fallback data.');
        return resolve(null);
      }
      
      if (res.statusCode !== 200) {
        console.warn(`⚠️  API returned status ${res.statusCode}. Using database/fallback data.`);
        let errorData = '';
        res.on('data', chunk => errorData += chunk);
        res.on('end', () => {
          console.warn('   Response:', errorData.substring(0, 200));
        });
        return resolve(null);
      }
      
      // Check content type
      const contentType = res.headers['content-type'] || '';
      if (!contentType.includes('json')) {
        console.warn(`⚠️  API returned non-JSON content: ${contentType}`);
      }
      
      res.on('data', (chunk) => {
        dataLength += chunk.length;
        if (dataLength > maxSize) {
          console.error('❌ API response too large (>50MB). Aborting.');
          request.destroy();
          return resolve(null);
        }
        data += chunk;
      });
      
      res.on('end', () => {
        if (!data || data.length === 0) {
          console.warn('⚠️  Empty response from API');
          return resolve(null);
        }
        
        console.log(`📦 Received ${(dataLength / 1024 / 1024).toFixed(2)} MB from API`);
        
        // Check if response looks complete (ends with } or ])
        const trimmedData = data.trim();
        if (!trimmedData.endsWith('}') && !trimmedData.endsWith(']')) {
          console.warn('⚠️  Response may be truncated (does not end with } or ])');
          // Try to fix by finding the last complete JSON object
          const lastBrace = trimmedData.lastIndexOf('}');
          if (lastBrace > 0) {
            const fixedData = trimmedData.substring(0, lastBrace + 1);
            console.log('   Attempting to parse truncated response...');
            data = fixedData;
          }
        }
        
        try {
          // Try to parse JSON
          const jsonData = JSON.parse(data);
          
          // Log response structure for debugging
          console.log('📋 API Response keys:', Object.keys(jsonData));
          
          // data.gov.in API typically returns: { records: [...], total: N }
          if (jsonData.records && Array.isArray(jsonData.records)) {
            console.log(`✅ Fetched ${jsonData.records.length} records from API`);
            if (process.env.DEBUG_API === 'true' && jsonData.records.length > 0) {
              console.log('📋 Sample record fields:', Object.keys(jsonData.records[0]));
              console.log('📋 Sample record:', JSON.stringify(jsonData.records[0], null, 2).substring(0, 500));
            }
            resolve(jsonData.records);
          } else if (jsonData.data && Array.isArray(jsonData.data)) {
            // Alternative response format
            console.log(`✅ Fetched ${jsonData.data.length} records from API`);
            resolve(jsonData.data);
          } else if (jsonData.fields && jsonData.records) {
            // Some APIs return { fields: [...], records: [[...], [...]] } format
            console.log(`✅ Fetched ${jsonData.records.length} records (fields format)`);
            // Convert to object format
            const fields = jsonData.fields;
            const records = jsonData.records.map(recordArray => {
              const record = {};
              fields.forEach((field, index) => {
                record[field] = recordArray[index];
              });
              return record;
            });
            resolve(records);
          } else {
            console.warn('⚠️  Unexpected API response format. Keys:', Object.keys(jsonData));
            if (process.env.DEBUG_API === 'true') {
              console.warn('⚠️  Full response structure:', JSON.stringify(jsonData, null, 2).substring(0, 1000));
            }
            resolve(null);
          }
        } catch (error) {
          console.error('❌ Error parsing API response:', error.message);
          console.error(`   Response size: ${(dataLength / 1024 / 1024).toFixed(2)} MB`);
          console.error('   First 500 chars:', data.substring(0, 500));
          console.error('   Last 500 chars:', data.substring(Math.max(0, data.length - 500)));
          
          // Try to find where JSON breaks
          if (error.message.includes('position')) {
            const match = error.message.match(/position (\d+)/);
            if (match) {
              const pos = parseInt(match[1]);
              const start = Math.max(0, pos - 100);
              const end = Math.min(data.length, pos + 100);
              console.error(`   Around error position (${pos}):`, data.substring(start, end));
            }
          }
          
          resolve(null);
        }
      });
      
      res.on('error', (error) => {
        console.error('❌ Error reading API response stream:', error.message);
        resolve(null);
      });
    });
    
    request.on('error', (error) => {
      console.error('❌ Error fetching from data.gov.in API:', error.message);
      resolve(null); // Don't reject, fall back to database
    });
    
    // Set timeout
    request.setTimeout(30000, () => {
      console.error('❌ API request timeout (30s)');
      request.destroy();
      resolve(null);
    });
  });
}

// Transform API data to our database format
// Mapping actual data.gov.in API field names to our format
function transformAPIData(apiRecords) {
  if (!apiRecords || !Array.isArray(apiRecords)) return null;
  
  // Group by district and aggregate monthly data
  const districtMap = {};
  
  apiRecords.forEach(record => {
    // Use actual API field names from the response
    let districtName = record.district_name || '';
    if (!districtName) return;
    
    // Normalize district name (API returns "BIJNOR", we want "Bijnor" or keep as is)
    // Convert to title case: "BIJNOR" -> "Bijnor", "LUCKNOW" -> "Lucknow"
    districtName = districtName.toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    
    // Get month for monthly aggregation
    const month = record.month || '';
    const finYear = record.fin_year || '';
    
    // Create unique key for district (use original for matching)
    const districtKey = districtName.toUpperCase().trim();
    
    if (!districtMap[districtKey]) {
      districtMap[districtKey] = {
        name: districtName,
        name_hindi: districtName, // API doesn't provide Hindi names, use English
        job_cards: 0,
        active_workers: 0,
        avg_days: 0,
        total_expenditure: 0,
        sc_workers: 0,
        st_workers: 0,
        women_workers: 0,
        works_completed: 0,
        works_ongoing: 0,
        wages_spent: 0,
        materials_spent: 0,
        admin_spent: 0,
        rank: 0,
        monthlyData: [],
        workCategories: { roads: 0, water: 0, agriculture: 0, buildings: 0 }
      };
    }
    
    const district = districtMap[districtKey];
    
    // Map actual API fields to our format
    // Use latest/max values for cumulative metrics, sum for monthly metrics
    
    // Job Cards - take the maximum (latest value)
    const jobCards = parseInt(record.Total_No_of_JobCards_issued || record.Total_No_of_Active_Job_Cards || 0) || 0;
    if (jobCards > district.job_cards) district.job_cards = jobCards;
    
    // Active Workers - take the maximum (latest value)
    const activeWorkers = parseInt(record.Total_No_of_Active_Workers || 0) || 0;
    if (activeWorkers > district.active_workers) district.active_workers = activeWorkers;
    
    // Average Days - take the maximum (best performance)
    const avgDays = parseFloat(record.Average_days_of_employment_provided_per_Household || 0) || 0;
    if (avgDays > district.avg_days) district.avg_days = Math.round(avgDays);
    
    // Total Expenditure - sum all months (API returns in crores, convert to rupees)
    const totalExp = parseFloat(record.Total_Exp || 0) || 0;
    if (totalExp > 0) {
      district.total_expenditure += Math.round(totalExp * 10000000); // Crores to rupees
    }
    
    // SC Workers - take maximum
    const scWorkers = parseInt(record.SC_workers_against_active_workers || 0) || 0;
    if (scWorkers > district.sc_workers) district.sc_workers = scWorkers;
    
    // ST Workers - take maximum
    const stWorkers = parseInt(record.ST_workers_against_active_workers || 0) || 0;
    if (stWorkers > district.st_workers) district.st_workers = stWorkers;
    
    // Women Workers - estimate from Women_Persondays
    // Women_Persondays / Average_days gives approximate women workers
    const womenPersondays = parseInt(record.Women_Persondays || 0) || 0;
    const avgDaysForCalc = avgDays > 0 ? avgDays : 30; // Default to 30 if not available
    if (womenPersondays > 0) {
      const estimatedWomen = Math.round(womenPersondays / avgDaysForCalc);
      if (estimatedWomen > district.women_workers) district.women_workers = estimatedWomen;
    }
    
    // Works Completed - sum all months (cumulative)
    const completedWorks = parseInt(record.Number_of_Completed_Works || 0) || 0;
    if (completedWorks > 0) {
      // Only add if this is higher than current (works are cumulative)
      if (completedWorks > district.works_completed) {
        district.works_completed = completedWorks;
      }
    }
    
    // Works Ongoing - take maximum
    const ongoingWorks = parseInt(record.Number_of_Ongoing_Works || 0) || 0;
    if (ongoingWorks > district.works_ongoing) district.works_ongoing = ongoingWorks;
    
    // Wages - sum all months (API returns in crores)
    const wages = parseFloat(record.Wages || 0) || 0;
    if (wages > 0) {
      district.wages_spent += Math.round(wages * 10000000); // Crores to rupees
    }
    
    // Materials - sum all months (API returns in crores)
    const materials = parseFloat(record.Material_and_skilled_Wages || 0) || 0;
    if (materials > 0) {
      district.materials_spent += Math.round(materials * 10000000); // Crores to rupees
    }
    
    // Admin Expenditure - sum all months (API returns in crores)
    const adminExp = parseFloat(record.Total_Adm_Expenditure || 0) || 0;
    if (adminExp > 0) {
      district.admin_spent += Math.round(adminExp * 10000000); // Crores to rupees
    }
    
    // Collect monthly data - use Total_Individuals_Worked as personDays
    // This represents total person-days generated in that month
    if (month) {
      // Use Total_Individuals_Worked as proxy for person-days (or calculate from households * days)
      const totalHouseholds = parseInt(record.Total_Households_Worked || 0) || 0;
      const avgDaysThisMonth = parseFloat(record.Average_days_of_employment_provided_per_Household || 0) || 0;
      const personDays = totalHouseholds > 0 && avgDaysThisMonth > 0 
        ? Math.round(totalHouseholds * avgDaysThisMonth)
        : parseInt(record.Total_Individuals_Worked || 0) || 0;
      
      // Check if we already have data for this month
      const existingMonth = district.monthlyData.find(m => m.month === month);
      if (existingMonth) {
        // Take the maximum for that month (in case of multiple records)
        existingMonth.personDays = Math.max(existingMonth.personDays, personDays);
      } else if (personDays > 0) {
        district.monthlyData.push({ month, personDays });
      }
    }
  });
  
  // Calculate ranks based on avg_days
  const districts = Object.values(districtMap);
  districts.sort((a, b) => b.avg_days - a.avg_days);
  districts.forEach((district, index) => {
    district.rank = index + 1;
  });
  
  // Sort monthly data by month order
  const monthOrder = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  districts.forEach(district => {
    district.monthlyData.sort((a, b) => {
      const aIndex = monthOrder.indexOf(a.month);
      const bIndex = monthOrder.indexOf(b.month);
      return aIndex - bIndex;
    });
  });
  
  console.log(`✅ Transformed ${districts.length} districts from API data`);
  return districts;
}

// Function to update database from API
async function updateDatabaseFromAPI() {
  try {
    const apiRecords = await fetchFromDataGovAPI();
    
    if (!apiRecords || apiRecords.length === 0) {
      console.log('📦 No data from API. Will use database/fallback data.');
      return false;
    }
    
    const transformedData = transformAPIData(apiRecords);
    if (!transformedData || transformedData.length === 0) {
      console.log('📦 Could not transform API data. Will use database/fallback data.');
      return false;
    }
    
    // Update database with fresh API data (if database is available)
    if (!pool) {
      console.log(`✅ Fetched ${transformedData.length} districts from API (database not configured, data available for direct use)`);
      return true; // Return true even without DB - data is available
    }
    
    console.log(`💾 Updating database with ${transformedData.length} districts from API...`);
    
    for (const district of transformedData) {
      await pool.query(`
        INSERT INTO districts (
          name, name_hindi, job_cards, active_workers, avg_days, total_expenditure,
          sc_workers, st_workers, women_workers, works_completed, works_ongoing,
          wages_spent, materials_spent, admin_spent, rank, data, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, NOW())
        ON CONFLICT (name) DO UPDATE SET
          job_cards = EXCLUDED.job_cards,
          active_workers = EXCLUDED.active_workers,
          avg_days = EXCLUDED.avg_days,
          total_expenditure = EXCLUDED.total_expenditure,
          sc_workers = EXCLUDED.sc_workers,
          st_workers = EXCLUDED.st_workers,
          women_workers = EXCLUDED.women_workers,
          works_completed = EXCLUDED.works_completed,
          works_ongoing = EXCLUDED.works_ongoing,
          wages_spent = EXCLUDED.wages_spent,
          materials_spent = EXCLUDED.materials_spent,
          admin_spent = EXCLUDED.admin_spent,
          rank = EXCLUDED.rank,
          data = EXCLUDED.data,
          updated_at = NOW()
      `, [
        district.name,
        district.name_hindi,
        district.job_cards,
        district.active_workers,
        district.avg_days,
        district.total_expenditure,
        district.sc_workers,
        district.st_workers,
        district.women_workers,
        district.works_completed,
        district.works_ongoing,
        district.wages_spent,
        district.materials_spent,
        district.admin_spent,
        district.rank,
        JSON.stringify({
          monthlyData: district.monthlyData,
          workCategories: district.workCategories
        })
      ]);
    }
    
    lastApiRefresh = Date.now();
    console.log('✅ Database successfully updated with fresh API data');
    return true;
  } catch (error) {
    console.error('❌ Error updating database from API:', error.message);
    return false;
  }
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Get all districts - PRIMARY: Serve from database (populated by API)
// The database is kept fresh by background API refresh jobs
app.get('/api/districts', async (req, res) => {
  console.log('📥 GET /api/districts - Request received');
  try {
    // Check if we need to refresh from API (background refresh)
    const now = Date.now();
    const needsRefresh = !lastApiRefresh || (now - lastApiRefresh) > API_REFRESH_INTERVAL;
    
    // If refresh is needed, do it in background (non-blocking)
    if (needsRefresh) {
      // Don't await - let it run in background
      updateDatabaseFromAPI().catch(err => {
        console.error('Background API refresh failed:', err.message);
      });
    }
    
    // PRIMARY: Try to serve from database (if available)
    if (pool) {
      try {
        console.log('📦 Serving data from database...');
        const result = await pool.query('SELECT * FROM districts ORDER BY name');
        
        if (result.rows.length > 0) {
          return res.json({ 
            success: true, 
            data: result.rows,
            source: 'database',
            lastUpdated: result.rows[0]?.updated_at || null
          });
        }
        
        // If database is empty, try to fetch from API synchronously (first time setup)
        console.log('⚠️  Database is empty. Attempting initial fetch from API...');
        const apiSuccess = await updateDatabaseFromAPI();
        
        if (apiSuccess && pool) {
          // Retry database query
          const retryResult = await pool.query('SELECT * FROM districts ORDER BY name');
          if (retryResult.rows.length > 0) {
            return res.json({ 
              success: true, 
              data: retryResult.rows,
              source: 'api-then-database',
              lastUpdated: retryResult.rows[0]?.updated_at || null
            });
          }
        }
      } catch (dbError) {
        console.error('⚠️  Database error:', dbError.message);
        // Continue to try API directly
      }
    }
    
    // If no database or database failed, try API directly
    console.log('📦 Fetching data directly from API...');
    const apiRecords = await fetchFromDataGovAPI();
    
    if (apiRecords && apiRecords.length > 0) {
      const transformedData = transformAPIData(apiRecords);
      if (transformedData && transformedData.length > 0) {
        // Format for frontend
        const formattedData = transformedData.map(d => ({
          name: d.name,
          name_hindi: d.name_hindi,
          job_cards: d.job_cards || 0,
          active_workers: d.active_workers || 0,
          avg_days: d.avg_days || 0,
          total_expenditure: d.total_expenditure || 0,
          sc_workers: d.sc_workers || 0,
          st_workers: d.st_workers || 0,
          women_workers: d.women_workers || 0,
          works_completed: d.works_completed || 0,
          works_ongoing: d.works_ongoing || 0,
          wages_spent: d.wages_spent || 0,
          materials_spent: d.materials_spent || 0,
          admin_spent: d.admin_spent || 0,
          rank: d.rank || 999,
          data: {
            monthlyData: d.monthlyData || [],
            workCategories: d.workCategories || { roads: 0, water: 0, agriculture: 0, buildings: 0 }
          }
        }));
        
        console.log(`✅ Sending ${formattedData.length} districts to frontend`);
        console.log(`   Sample district: ${formattedData[0]?.name} - Job Cards: ${formattedData[0]?.job_cards}, Active Workers: ${formattedData[0]?.active_workers}`);
        
        return res.json({ 
          success: true, 
          data: formattedData,
          source: 'api-direct',
          message: 'Served directly from API (database not configured)',
          count: formattedData.length
        });
      }
    }
    
    // If both API and database failed, return error (frontend will use fallback)
    return res.status(503).json({ 
      success: false, 
      error: 'No data available from API or database.',
      message: 'The application will use fallback data in the frontend.',
      source: 'fallback'
    });
    
  } catch (error) {
    console.error('❌ Error in /api/districts:', error);
    
    // Last resort: try database one more time (if available)
    if (pool) {
      try {
        const result = await pool.query('SELECT * FROM districts ORDER BY name');
        if (result.rows.length > 0) {
          return res.json({ 
            success: true, 
            data: result.rows,
            source: 'database-error-recovery'
          });
        }
      } catch (dbError) {
        console.error('❌ Database query also failed:', dbError.message);
      }
    }
    
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch data from database.',
      message: 'The application will use fallback data in the frontend.',
      source: 'fallback'
    });
  }
});

// Get specific district
app.get('/api/district/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const result = await pool.query(
      'SELECT * FROM districts WHERE name = $1 OR name_hindi = $1',
      [name]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'District not found' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching district:', error);
    res.status(500).json({ success: false, error: 'Database error' });
  }
});

// Initialize: Try to populate database from API on server start
async function initializeServer() {
  console.log('🚀 Starting MGNREGA Dashboard Server...');
  
  // Check if database has data (if database is configured)
  if (pool) {
    try {
      const result = await pool.query('SELECT COUNT(*) as count FROM districts');
      const count = parseInt(result.rows[0]?.count || 0);
      
      if (count === 0) {
        console.log('📦 Database is empty. Fetching initial data from API...');
        await updateDatabaseFromAPI();
      } else {
        console.log(`✅ Database has ${count} districts. Will refresh from API periodically.`);
        // Do a background refresh to ensure data is fresh
        updateDatabaseFromAPI().catch(err => {
          console.log('⚠️  Initial API refresh failed, but database has data to serve.');
        });
      }
    } catch (error) {
      console.error('⚠️  Error checking database:', error.message);
      console.log('📦 Database not available. Will fetch from API on-demand.');
    }
  } else {
    console.log('📦 Database not configured. Will fetch from API on-demand.');
    // Test API connection
    console.log('🔄 Testing API connection...');
    const testRecords = await fetchFromDataGovAPI();
    if (testRecords && testRecords.length > 0) {
      console.log(`✅ API is working! Fetched ${testRecords.length} records.`);
    } else {
      console.log('⚠️  API test failed. App will use fallback data.');
    }
  }
  
  // Set up periodic background refresh from API (only if database is available)
  if (pool) {
    setInterval(() => {
      console.log('🔄 Scheduled background refresh from API...');
      updateDatabaseFromAPI().catch(err => {
        console.error('Background refresh failed:', err.message);
      });
    }, API_REFRESH_INTERVAL);
    console.log(`✅ Server initialized. API refresh scheduled every ${API_REFRESH_INTERVAL / 60000} minutes.`);
  } else {
    console.log('✅ Server initialized. API will be called on-demand (no database caching).');
  }
}

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 MGNREGA Dashboard API running on port ${PORT}`);
  console.log(`📍 Frontend: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api`);
  console.log('');
  
  // Initialize database from API
  await initializeServer();
});
