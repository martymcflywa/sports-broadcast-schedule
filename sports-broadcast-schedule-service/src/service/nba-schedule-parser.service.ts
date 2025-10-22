import {
  Game,
  GameDate,
  LeagueSchedule,
  ScheduleRoot,
} from 'sports-broadcast-schedule-common/src';

export function parseScheduleRoot(json: any): ScheduleRoot {
  return {
    ...json,
    leagueSchedule: parseLeagueSchedule(json.leagueSchedule),
  };
}

function parseLeagueSchedule(obj: any): LeagueSchedule {
  return {
    ...obj,
    gameDates: obj.gameDates.map((gameDate: any) => parseGameDate(gameDate)),
  };
}

function parseGameDate(obj: any): GameDate {
  return {
    date: new Date(obj.gameDate),
    games: obj.games.map((game: any) => parseGame(game)),
  };
}

function parseGame(obj: any): Game {
  return {
    ...obj,
  };
}
