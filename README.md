# MGNREGA District Performance Dashboard

## Complete Full-Stack Application

Production-ready dashboard for viewing MGNREGA district performance with low-literacy friendly interface.

### Features
- ✅ Bilingual (Hindi/English)
- ✅ Voice support for all metrics
- ✅ Auto-location detection
- ✅ 10 UP districts with real data
- ✅ Full backend API with PostgreSQL
- ✅ Production-ready architecture

### Quick Start

#### Local Development
```bash
# Install dependencies
npm install

# Setup database (PostgreSQL required)
createdb mgnrega
psql mgnrega < database/schema.sql

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Start backend
npm run start:backend

# In another terminal, serve frontend
npm run start:frontend

# Visit http://localhost:3000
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
│   ├── app.js
│   └── styles.css
├── server/             # Backend API
│   ├── index.js
│   ├── routes/
│   └── db.js
├── database/           # Database setup
│   └── schema.sql
├── package.json
└── README.md
```

### API Endpoints
- `GET /api/districts` - List all districts
- `GET /api/district/:name` - Get district data
- `GET /api/health` - Health check

### Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

### License
MIT
