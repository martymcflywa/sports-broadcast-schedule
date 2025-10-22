import {Injectable} from '@angular/core';
import {Observable, take} from 'rxjs';
import {Week} from 'sports-broadcast-schedule-common/src';
import {BroadcasterService} from './broadcaster.service';
import {format, parseISO} from 'date-fns';
import {seasonYear} from '../model/season-year';

@Injectable({
  providedIn: 'root',
})
export class ExportScheduleService {
  constructor(private readonly broadcasterService: BroadcasterService) {}

  asCsv(selectedWeek: string, selectedWeek$: Observable<Week>) {
    selectedWeek$
      .pipe(
        take(1), // Take only the latest value
      )
      .subscribe(week => {
        const data = this.prepareCsvData(week);
        const allDates = this.getAllUniqueDates(week);
        const startDate = format(parseISO(allDates[0]), 'MMM-d');
        const endDate = format(
          parseISO(allDates[allDates.length - 1]),
          'MMM-d',
        );
        const filename =
          `nba-schedule-${seasonYear}-${selectedWeek}-(${startDate}--${endDate}).csv`
            .replace(' ', '-')
            .toLowerCase();
        this.downloadCsv(data, filename);
      });
  }

  private prepareCsvData(week: Week): string[][] {
    // Get all teams and dates
    const teams = Object.keys(week).sort();
    const dates = this.getAllUniqueDates(week);

    // Prepare header row
    const header = ['Team', ...dates];
    const rows = [header];

    // Prepare data rows
    teams.forEach(team => {
      const teamRow = [team];
      dates.forEach(date => {
        const game = week[team].find(g => g.isoDate === date);
        teamRow.push(this.broadcasterService.getName(game?.broadcaster));
      });
      rows.push(teamRow);
    });

    return rows;
  }

  private getAllUniqueDates(week: Week): string[] {
    const allDates = new Set<string>();
    Object.values(week).forEach(games => {
      games.forEach(game => allDates.add(game.isoDate));
    });
    return Array.from(allDates).sort();
  }

  private downloadCsv(data: string[][], filename: string) {
    // Convert to CSV string
    const csvContent = data
      .map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');

    // Create download link
    const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
