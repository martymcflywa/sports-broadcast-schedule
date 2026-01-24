import express from 'express';
import cors from 'cors';
import path from 'path';
import nbaScheduleRoute from './route/nba-schedule.route';
import raptorsScheduleRoute from './route/raptors-schedule.route';
import {configureMomentTimezone} from './service/date-time.service';

const app = express();
const PORT = process.env.PORT || 80;

// Middleware
app.use(cors());
app.use(express.json());

// Configure moment tz globally as New York. All dates are EST.
configureMomentTimezone('America/New_York');

// API routes
app.use('/api/schedule/raptors', raptorsScheduleRoute);
app.use('/api/schedule/nba', nbaScheduleRoute);

// Serve Angular static files
const uiDistPath = path.join(
  __dirname,
  '../../ui/dist/sports-broadcast-schedule-ui/browser',
);
app.use(express.static(uiDistPath));

// Fallback to index.html for Angular routing (must be last)
app.get('*', (req, res) => {
  res.sendFile(path.join(uiDistPath, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.debug(`Server running on http://localhost:${PORT}`);
});
