import {catchError, from, map, Observable, shareReplay, throwError} from 'rxjs';
import axios from 'axios';
import {JSDOM} from 'jsdom';
import {GameBroadcast} from 'sports-broadcast-schedule-common/src';
import {getIsoDateFromSportsnetDateString} from './date-time.service';
import {requestHeaders} from '../shared/request-headers';

export function scrapeRaptorsSportsnetCached$(
  url: string,
): Observable<GameBroadcast[]> {
  return scrapeRaptorsSportsnet$(url).pipe(shareReplay(1));
}

export function scrapeRaptorsSportsnet$(
  url: string,
): Observable<GameBroadcast[]> {
  return from(
    axios.get(url, {
      headers: requestHeaders,
    }),
  ).pipe(
    map(resp => {
      const dom = new JSDOM(resp.data);
      const document = dom.window.document;
      const games: GameBroadcast[] = [];

      const container = document.querySelector('body');
      const rows = container!.querySelectorAll('tbody tr');

      rows.forEach((row, index) => {
        // ignore header row
        if (index === 0) {
          return;
        }

        const cols = row.querySelectorAll('td');
        const dateString = cols[0].textContent!.trim();
        console.debug('dateString', dateString);
        const isoDate = getIsoDateFromSportsnetDateString(dateString);
        console.debug('isoDate', isoDate);
        const broadcaster = cols[4].textContent!.trim().split(',')[0];
        console.debug('broadcaster', broadcaster);

        games.push({
          isoDate: isoDate,
          broadcaster: broadcaster,
        });
      });
      return games;
    }),
    catchError(err => {
      console.error('Error scraping Raptors TSN schedule', err);
      return throwError(() => err);
    }),
  );
}
