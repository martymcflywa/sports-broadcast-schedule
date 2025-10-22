import {Broadcasters} from './broadcasters';
import {Team} from './team';

export interface Game {
  gameId: string;
  gameCode: string;
  gameStatus: number;
  gameStatusText: 'Final' | string; // Specific literal for known values
  gameSequence: number;
  gameDateEst: string;
  gameTimeEst: string;
  gameDateTimeEst: string;
  gameDateUTC: string;
  gameTimeUTC: string;
  gameDateTimeUTC: string;
  awayTeamTime: string;
  homeTeamTime: string;
  day: string;
  monthNum: number;
  weekNumber: number;
  weekName: string;
  ifNecessary: boolean;
  seriesGameNumber: string;
  gameLabel: string;
  gameSubLabel: string;
  seriesText: string;
  arenaName: string;
  arenaState: string;
  arenaCity: string;
  postponedStatus: string;
  branchLink: string;
  gameSubtype: string;
  isNeutral: boolean;
  broadcasters: Broadcasters;
  homeTeam: Team;
  awayTeam: Team;
}
