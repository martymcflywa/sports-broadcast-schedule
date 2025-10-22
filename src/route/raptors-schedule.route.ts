import {Router} from 'express';
import {getRaptorsTsnSchedule} from '../controller/raptors-tsn.controller';
import {getRaptorsSportsnetSchedule} from '../controller/raptors-sportsnet.controller';

const raptorsScheduleRoute = Router();

raptorsScheduleRoute.get('/tsn', getRaptorsTsnSchedule);
raptorsScheduleRoute.get('/sportsnet', getRaptorsSportsnetSchedule);

export default raptorsScheduleRoute;
