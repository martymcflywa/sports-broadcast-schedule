import {GameDate} from './game-date';

export interface LeagueSchedule {
  seasonYear: string;
  gameDates: GameDate[];
}
