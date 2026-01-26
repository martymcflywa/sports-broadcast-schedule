import {
  Game,
  GameBroadcast,
  GameDate,
  NbaBroadcastSchedule,
  ScheduleRoot,
  Team,
} from 'sports-broadcast-schedule-common/src';
import {combineLatest, forkJoin, map, Observable} from 'rxjs';
import {getIsoDateFromGame} from './date-time.service';

export function buildSchedule(
  scheduleRoot$: Observable<ScheduleRoot>,
  scrapeTsn$: Observable<GameBroadcast[]>,
  scrapeSportsnet$: Observable<GameBroadcast[]>,
): Observable<NbaBroadcastSchedule> {
  return combineLatest([
    scheduleRoot$,
    getRaptorsBroadcasts$(scrapeTsn$, scrapeSportsnet$),
  ]).pipe(
    map(([scheduleRoot, raptorsSchedule]) => {
      const schedule = {} as NbaBroadcastSchedule;
      const games = flattenGames(scheduleRoot.leagueSchedule.gameDates);
      return games.reduce(
        (acc, game) => groupGameByWeekAndTeam(acc, game, raptorsSchedule),
        schedule,
      );
    }),
  );
}

function getRaptorsBroadcasts$(
  scrapeTsn$: Observable<GameBroadcast[]>,
  scrapeSportsnet$: Observable<GameBroadcast[]>,
): Observable<Map<string, string>> {
  return forkJoin([scrapeTsn$, scrapeSportsnet$]).pipe(
    map(([tsnGames, sportsnetGames]) => [...tsnGames, ...sportsnetGames]),
    map(raptorsBroadcasts =>
      raptorsBroadcasts.reduce((map, broadcast) => {
        map.set(broadcast.isoDate, broadcast.broadcaster);
        return map;
      }, new Map<string, string>()),
    ),
  );
}

function flattenGames(gameDates: GameDate[]): Game[] {
  return gameDates.flatMap(gd => gd.games);
}

function groupGameByWeekAndTeam(
  schedule: NbaBroadcastSchedule,
  game: Game,
  raptorsBroadcasts: Map<string, string>,
): NbaBroadcastSchedule {
  const weekName = getWeekName(game);

  if (!schedule[weekName]) {
    schedule[weekName] = {};
  }

  schedule = pushGameBroadcast(
    schedule,
    weekName,
    game.homeTeam,
    game,
    raptorsBroadcasts,
  );
  schedule = pushGameBroadcast(
    schedule,
    weekName,
    game.awayTeam,
    game,
    raptorsBroadcasts,
  );

  return schedule;
}

function getWeekName(game: Game): string {
  const weekNumber = game.weekNumber;
  if (weekNumber === 0) {
    return `Week ${weekNumber} ${game.gameLabel}`;
  }
  if (game.weekName === 'All-Star' || game.weekName === 'PlayIn') {
    return `Week ${weekNumber} ${game.weekName}`;
  }
  return game.weekName;
}

function pushGameBroadcast(
  schedule: NbaBroadcastSchedule,
  weekName: string,
  team: Team,
  game: Game,
  raptorsBroadcasts: Map<string, string>,
): NbaBroadcastSchedule {
  if (!team.teamName || game.gameStatusText === 'TBD') {
    return handleTbdGames(schedule, weekName, game);
  }

  if (weekName.includes('All-Star')) {
    handleAllStarWeekend(schedule, weekName, game);
  }

  const teamKey = `${team.teamCity} ${team.teamName}`;
  if (!schedule[weekName][teamKey]) {
    schedule[weekName][teamKey] = [];
  }

  const isoDate = getIsoDateFromGame(game);
  let broadcaster: string | undefined =
    team === game.homeTeam
      ? game.broadcasters.homeTvBroadcasters[0]?.broadcasterDisplay
      : game.broadcasters.awayTvBroadcasters[0]?.broadcasterDisplay;

  if (team.teamName === 'Raptors') {
    broadcaster = getRaptorsBroadcastByDate(isoDate, raptorsBroadcasts);
  }

  if (!broadcaster) {
    const nationalBroadcasters = game.broadcasters.nationalTvBroadcasters;
    broadcaster = nationalBroadcasters[0]?.broadcasterDisplay;
    // Handle Telemundo broadcaster. Use next in the list.
    if (broadcaster === 'Telemundo') {
      console.warn(
        `${weekName} ${isoDate}: Broadcaster for ${teamKey} is Telemundo`,
      );
      broadcaster = undefined;
      if (nationalBroadcasters.length > 1) {
        broadcaster = nationalBroadcasters[1]?.broadcasterDisplay;
      }
    }
  }

  if (!broadcaster) {
    console.warn(
      `${weekName} ${isoDate}: Broadcaster for ${teamKey} is unknown`,
    );

    switch (teamKey) {
      case 'San Antonio Spurs':
        broadcaster = 'FanDuel Sports Network - Southwest';
        console.warn(`${teamKey} using default broadcaster ${broadcaster}`);
        break;
      default:
        broadcaster = 'UNKNOWN';
    }
  }

  addBroadcastToSchedule(schedule, weekName, teamKey, isoDate, broadcaster);
  return schedule;
}

function getRaptorsBroadcastByDate(
  isoDate: string,
  raptorsBroadcasts: Map<string, string>,
): string {
  return raptorsBroadcasts.get(isoDate)!;
}

function handleAllStarWeekend(
  schedule: NbaBroadcastSchedule,
  weekName: string,
  game: Game,
): NbaBroadcastSchedule {
  const teamKey = `${game.gameLabel} ${game.gameSubLabel}`;
  const isoDate = getIsoDateFromGame(game);
  const broadcaster =
    game.broadcasters.nationalTvBroadcasters[0]?.broadcasterDisplay;

  addBroadcastToSchedule(schedule, weekName, teamKey, isoDate, broadcaster);
  return schedule;
}

function handleTbdGames(
  schedule: NbaBroadcastSchedule,
  weekName: string,
  game: Game,
): NbaBroadcastSchedule {
  const teamKey = 'TBD';
  const isoDate = getIsoDateFromGame(game);
  const broadcaster =
    game.broadcasters.nationalTvBroadcasters[0]?.broadcasterDisplay;

  addBroadcastToSchedule(schedule, weekName, teamKey, isoDate, broadcaster);
  return schedule;
}

function addBroadcastToSchedule(
  schedule: NbaBroadcastSchedule,
  weekName: string,
  teamKey: string,
  isoDate: string,
  broadcaster: string,
): void {
  if (!schedule[weekName][teamKey]) {
    schedule[weekName][teamKey] = [];
  }

  schedule[weekName][teamKey].push({
    isoDate: isoDate,
    broadcaster: broadcaster,
  });
}
