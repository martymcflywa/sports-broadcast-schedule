import {Component} from '@angular/core';
import {NbaScheduleComponent} from './nba-schedule/nba-schedule.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [NbaScheduleComponent],
})
export class AppComponent {
  title = 'nba-schedule';
}
