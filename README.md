# MGNREGA District Performance Dashboard

## Complete Full-Stack Application

Production-ready dashboard for viewing MGNREGA district performance with low-literacy friendly interface.

### Features
- ✅ Bilingual (Hindi/English)
- ✅ Voice support for all metrics
- ✅ Auto-location detection
- ✅ 10 UP districts with real data
- ✅ Full backend API with PostgreSQL
- ✅ **Integrated with data.gov.in MGNREGA API**
- ✅ Automatic fallback to database/cached data
- ✅ Production-ready architecture with modular code structure

### Quick Start

#### Local Development
```bash
# Install dependencies
npm install

# Setup database (Optional - app works without it)
# If you want to cache API data in database:
createdb mgnrega
psql mgnrega < database/schema.sql

# Configure environment
# Create .env file with (minimum required):
# DATA_GOV_IN_API_KEY=your_api_key_here
# DATASET_RESOURCE_ID=your_resource_id_here
# TARGET_STATE=UTTAR PRADESH
# PORT=3000
#
# Optional (for database caching):
# DATABASE_URL=postgresql://username:password@localhost:5432/mgnrega_db

# Start backend (Terminal 1)
npm run start:backend
# This starts the Express server on port 3000 with API endpoints

# In another terminal, serve frontend (Terminal 2)
npm run start:frontend
# This serves static files on port 8080

# Visit http://localhost:8080 (frontend will call backend API on port 3000)
# OR visit http://localhost:3000 (backend serves both API and frontend)
```

#### Deploy to Railway
1. Push this repo to GitHub
2. Create new Railway project from GitHub repo
3. Add PostgreSQL plugin
4. Set environment variables
5. Deploy!

### Tech Stack
- Frontend: Vanilla JS, HTML5, CSS3
- Backend: Node.js + Express
- Database: PostgreSQL
- Charts: Chart.js
- Voice: Web Speech API

### Project Structure
```
mgnrega-dashboard/
├── public/              # Frontend files
│   ├── index.html
│   └── js/              # Modular JavaScript files
│       ├── fallbackData.js    # Hardcoded fallback data
│       ├── state.js           # Application state management
│       ├── translations.js    # Translation system
│       ├── api.js             # API client with fallback
│       ├── dashboard.js       # Dashboard rendering
│       ├── employment.js      # Employment screen
│       ├── works.js           # Works screen
│       ├── trends.js           # Trends screen
│       ├── comparison.js       # Comparison screen
│       └── main.js            # Event handlers & initialization
├── server/             # Backend API
│   └── index.js        # Express server with data.gov.in integration
├── database/           # Database setup
│   └── schema.sql
├── package.json
├── .env.example       # Environment variables template
└── README.md
```

### API Endpoints
- `GET /api/districts` - List all districts (serves from database, which is refreshed from API in background)
- `GET /api/district/:name` - Get specific district data (from database)
- `GET /api/health` - Health check

### How Data Flow Works

1. **Server Startup**: 
   - Checks if database has data
   - If empty, fetches from data.gov.in API and populates database
   - Sets up background refresh job (every 1 hour)

2. **API Requests**:
   - Always serve from database (fast, reliable)
   - Database is kept fresh by background API refresh jobs
   - If database is empty, attempts synchronous API fetch

3. **Background Refresh**:
   - Every 1 hour, server fetches fresh data from data.gov.in API
   - Updates database with latest data
   - If API fails, database continues serving last known good data

4. **Fallback**:
   - If both API and database fail, frontend uses hardcoded fallback data
   - Ensures app always works, even during outages

### Data Architecture (As Per Requirements)

**Primary Source: data.gov.in API**
- The API is used to populate and refresh the database
- Server fetches from API periodically (every 1 hour) and updates the database
- On server start, database is populated from API if empty

**Secondary Source: PostgreSQL Database**
- All API requests serve data from the database
- Database contains the latest data fetched from the API
- When API is down/rate-limited, database serves the last known good data

**Tertiary Source: Frontend Fallback Data**
- Only used when both API and database fail
- Hardcoded sample data ensures the app always works
- Provides seamless user experience even during outages

### Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `DATA_GOV_IN_API_KEY` - API key from data.gov.in (required for real data)
- `DATASET_RESOURCE_ID` - Resource ID for MGNREGA dataset (required for real data)
- `TARGET_STATE` - State name to filter (default: "UTTAR PRADESH")

### Setting Up data.gov.in API

**Required for real-time data from government API:**

1. Visit https://data.gov.in/ and register for an account
2. Navigate to the MGNREGA catalog page: https://www.data.gov.in/catalog/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega
3. Generate an API key from your account settings
4. Find the resource ID for the MGNREGA dataset
5. Add to your `.env` file:
   ```
   DATA_GOV_IN_API_KEY=your_api_key_here
   DATASET_RESOURCE_ID=your_resource_id_here
   TARGET_STATE=UTTAR PRADESH
   ```

**Example .env file:**
```
DATABASE_URL=postgresql://user:pass@localhost:5432/mgnrega_db
DATA_GOV_IN_API_KEY=579b464db66ec23bdd0000016a23165e04cb4fd756078c1ad24148f0
DATASET_RESOURCE_ID=ee03643a-ee4c-48c2-ac30-9f2ff26ab722
TARGET_STATE=UTTAR PRADESH
PORT=3000
```

**Note:** If API keys are not configured, the application will use your database or fallback data.

### License
MIT
