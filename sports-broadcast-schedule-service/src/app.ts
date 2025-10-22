import express from 'express';
import cors from 'cors';
import nbaScheduleRoute from './route/nba-schedule.route';
import raptorsScheduleRoute from './route/raptors-schedule.route';
import {configureMomentTimezone} from './service/date-time.service';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure moment tz globally as New York. All dates are EST.
configureMomentTimezone('America/New_York');

// Simple route
app.get('/', (req, res) => {
  res.send('Express server is running!');
});

// Raptors schedule route
app.use('/api/schedule/raptors', raptorsScheduleRoute);
// Nba schedule route
app.use('/api/schedule/nba', nbaScheduleRoute);

// Start server
app.listen(PORT, () => {
  console.debug(`Server running on http://localhost:${PORT}`);
});
