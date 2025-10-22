import {Request, Response} from 'express';
import {scrapeRaptorsTsnCached$} from '../service/raptors-tsn-scraper.service';

export const getRaptorsTsnSchedule = async (req: Request, resp: Response) => {
  scrapeRaptorsTsnCached$(
    'https://www.tsn.ca/nba/article/2025-26-raptors-on-tsn-schedule/',
  ).subscribe({
    next: schedule => resp.json(schedule),
    error: err =>
      resp.status(500).json({
        error: 'Failed to scrape Raptors TSN schedule',
        details: err instanceof Error ? err.message : 'Unknown error',
      }),
  });
};
