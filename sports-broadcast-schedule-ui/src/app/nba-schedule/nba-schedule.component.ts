import {Component} from '@angular/core';
import {NbaScheduleService} from '../service/nba-schedule.service';
import {map, Observable, shareReplay} from 'rxjs';
import {
  GameBroadcast,
  NbaBroadcastSchedule,
  Week,
} from 'sports-broadcast-schedule-common/src';
import {AsyncPipe, DatePipe, NgForOf, NgIf} from '@angular/common';
import {MatFormField, MatLabel} from '@angular/material/input';
import {MatSelect} from '@angular/material/select';
import {MatOption} from '@angular/material/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import {BroadcasterService} from '../service/broadcaster.service';
import {MatFabButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ExportScheduleService} from '../service/export-schedule.service';

@Component({
  selector: 'app-nba-schedule',
  imports: [
    NgIf,
    AsyncPipe,
    MatFormField,
    MatSelect,
    MatLabel,
    MatOption,
    MatFormField,
    MatFormField,
    NgForOf,
    MatTable,
    MatColumnDef,
    DatePipe,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatIcon,
    MatFabButton,
  ],
  templateUrl: './nba-schedule.component.html',
  styleUrl: './nba-schedule.component.scss',
})
export class NbaScheduleComponent {
  nbaSchedule$: Observable<NbaBroadcastSchedule>;
  weeks$: Observable<string[]>;
  selectedWeek$: Observable<Week>;
  gameDates$: Observable<string[]>;

  selectedWeek = 'Week 1';

  constructor(
    private readonly broadcasterService: BroadcasterService,
    private readonly exportScheduleService: ExportScheduleService,
    private readonly nbaScheduleService: NbaScheduleService,
  ) {
    this.nbaSchedule$ = this.nbaScheduleService.nbaSchedule$.pipe(
      shareReplay(1),
    );

    this.weeks$ = this.nbaSchedule$.pipe(
      map(schedule => Object.keys(schedule)),
    );
    this.selectedWeek$ = this.updateSelectedWeek$();
    this.gameDates$ = this.updateGameDates$();
  }

  onWeekSelect(week: string) {
    this.selectedWeek = week;
    this.selectedWeek$ = this.updateSelectedWeek$();
    this.gameDates$ = this.updateGameDates$();
  }

  getTableDataSource(week: Week): any[] {
    return Object.keys(week)
      .sort()
      .map(team => ({
        team: team,
        games: week[team],
      }));
  }

  getDisplayedColumns(dates: string[]): string[] {
    return ['team', ...dates];
  }

  getBroadcasterForDate(games: GameBroadcast[], date: string): string {
    const game = games.find(g => g.isoDate === date);
    return this.broadcasterService.getName(game?.broadcaster);
  }

  onExportAsCsv(): void {
    this.exportScheduleService.asCsv(this.selectedWeek, this.selectedWeek$);
  }

  private updateSelectedWeek$(): Observable<Week> {
    return this.nbaSchedule$.pipe(map(schedule => schedule[this.selectedWeek]));
  }

  private updateGameDates$(): Observable<string[]> {
    return this.selectedWeek$.pipe(
      map(week => {
        const allDates = new Set<string>();
        Object.values(week).forEach(games => {
          games.forEach(game => allDates.add(game.isoDate));
        });
        return Array.from(allDates).sort();
      }),
    );
  }
}
