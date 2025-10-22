import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {NbaBroadcastSchedule} from 'sports-broadcast-schedule-common/src';

@Injectable({
  providedIn: 'root',
})
export class NbaScheduleService {
  private apiUrl = 'http://localhost:3000/api/schedule/nba';

  constructor(private http: HttpClient) {}

  get nbaSchedule$(): Observable<NbaBroadcastSchedule> {
    return this.http.get<NbaBroadcastSchedule>(this.apiUrl);
  }
}
