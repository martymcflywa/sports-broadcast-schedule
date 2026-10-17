import {from, map, Observable, shareReplay} from 'rxjs';
import {ScheduleRoot} from 'sports-broadcast-schedule-common/src';
import axios from 'axios';
import {nbaRequestHeaders} from '../shared/request-headers';
import {parseScheduleRoot} from './nba-schedule-parser.service';

export function getScheduleRootCached$(url: string): Observable<ScheduleRoot> {
  return getScheduleRoot(url).pipe(shareReplay(1));
}

export function getScheduleRoot(url: string): Observable<ScheduleRoot> {
  return from(axios.get<never>(url, {headers: nbaRequestHeaders})).pipe(
    map(resp => parseScheduleRoot(resp.data)),
  );
}
