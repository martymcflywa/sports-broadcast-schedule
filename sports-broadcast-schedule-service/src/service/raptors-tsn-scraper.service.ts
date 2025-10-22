import {catchError, from, map, Observable, shareReplay, throwError} from 'rxjs';
import axios from 'axios';
import {JSDOM} from 'jsdom';
import {getIsoDateFromTsnDateString} from './date-time.service';
import {GameBroadcast} from 'sports-broadcast-schedule-common/src';
import {requestHeaders} from '../shared/request-headers';

export function scrapeRaptorsTsnCached$(
  url: string,
): Observable<GameBroadcast[]> {
  return scrapeRaptorsTsn$(url).pipe(shareReplay(1));
}

export function scrapeRaptorsTsn$(url: string): Observable<GameBroadcast[]> {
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
      rows.forEach(row => {
        const cols = row.querySelectorAll('td');

        if (!cols[1].textContent) {
          console.debug('month title', cols[0].textContent);
          return;
        }
        const dateString = cols[0].textContent!.trim();
        console.debug('dateString', dateString);

        const isoDate = getIsoDateFromTsnDateString(dateString);
        console.debug('isoDate', isoDate);

        const broadcaster = cols[4].textContent!.trim().split('/')[0];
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
