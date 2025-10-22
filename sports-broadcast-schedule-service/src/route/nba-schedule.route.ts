import {Router} from 'express';
import {getNbaSchedule} from '../controller/nba-schedule.controller';

const nbaScheduleRoute = Router();

nbaScheduleRoute.get('/', getNbaSchedule);

export default nbaScheduleRoute;
