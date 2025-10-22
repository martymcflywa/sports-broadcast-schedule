import {Request, Response} from 'express';
import {scrapeRaptorsSportsnetCached$} from '../service/raptors-sportsnet-scraper.service';

export const getRaptorsSportsnetSchedule = async (
  req: Request,
  resp: Response,
) => {
  scrapeRaptorsSportsnetCached$(
    'https://www.sportsnet.ca/nba/article/sportsnet-announces-2025-26-raptors-broadcast-schedule/',
  ).subscribe({
    next: schedule => resp.json(schedule),
    error: err =>
      resp.status(500).json({
        error: 'Failed to scrape Raptors TSN schedule',
        details: err instanceof Error ? err.message : 'Unknown error',
      }),
  });
};
