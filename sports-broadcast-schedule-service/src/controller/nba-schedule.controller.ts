import {Request, Response} from 'express';
import {scrapeRaptorsSportsnetCached$} from '../service/raptors-sportsnet-scraper.service';
import {scrapeRaptorsTsnCached$} from '../service/raptors-tsn-scraper.service';
import {buildSchedule} from '../service/nba-schedule-builder.service';
import {getScheduleRootCached$} from '../service/nba-schedule-web-service';
import {nbaScheduleJson, sportsnetSite, tsnSite} from '../shared/urls';

export const getNbaSchedule = async (req: Request, resp: Response) => {
  const scheduleRoot$ = getScheduleRootCached$(nbaScheduleJson);
  const scrapeTsn$ = scrapeRaptorsTsnCached$(tsnSite);
  const scrapeSportsnet$ = scrapeRaptorsSportsnetCached$(sportsnetSite);

  buildSchedule(scheduleRoot$, scrapeTsn$, scrapeSportsnet$).subscribe({
    next: schedule => {
      resp.json(schedule);
    },
    error: err => {
      console.error(err);
      resp.status(500).json({
        error: 'Failed to build NBA schedule',
        details: err instanceof Error ? err.stack : 'Unknown error',
      });
    },
  });
};
