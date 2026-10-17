import moment from 'moment-timezone';
import {Game} from 'sports-broadcast-schedule-common/src';
import {
  yearEnd,
  yearStart,
  isYearEndMonth,
} from '../shared/season-dates';

export function configureMomentTimezone(timezone: string): void {
  moment.tz.setDefault(timezone);
}

export function getIsoDateFromGame(game: Game): string {
  return moment(game.gameDateTimeEst.replace('Z', '')).format('YYYY-MM-DD');
}

/**
 * Parse TSN broadcast date in format "Friday, October 25, 2024" as ISO date.
 */
export function getIsoDateFromTsnDateString(dateString: string): string {
  if (dateString === 'TBD') {
    return dateString;
  }

  const formats = [
    'dddd, MMM. D, YYYY',
    'dddd, MMMM D, YYYY',
    'dddd, MMMM. D, YYYY',
    'dddd, MMMM DD, YYYY'
  ];
  let parsedDate = moment(dateString, formats, true);

  // handle cases where the incorrect year is provided by the schedule
  console.debug('isValid', parsedDate.isValid());
  if (!parsedDate.isValid()) {
    dateString = dateString.replace(/^\w+,/, '').trim();
    const formatsWithoutDay = ['MMM. D, YYYY', 'MMMM D, YYYY', 'MMMM. D, YYYY'];
    parsedDate = moment(dateString, formatsWithoutDay, true);
    console.debug('month', parsedDate.month());
    if (isYearEndMonth(parsedDate.month())) {
      parsedDate.year(yearEnd);
    }
  }

  console.debug('parsedDate', parsedDate);
  return parsedDate.format('YYYY-MM-DD');
}

/**
 * Parse Sportsnet date as ISO date in format "Friday, March 7" or "Tuesday, Dec. 31".
 * Sportsnet dates do not include year, so need to set the start year of the season here. It will then be appended to
 * the string. If the month is January, February, March or April, the year has rolled over and a year will be added to
 * the parsed date.
 */
export function getIsoDateFromSportsnetDateString(dateString: string): string {
  const year = yearStart;
  const formats = ['MMM. D', 'MMMM D'];

  const dateStringWithYear = `${dateString} ${year}`;
  const parsedDate = moment(dateStringWithYear, formats);

  if (isYearEndMonth(parsedDate.month())) {
    parsedDate.year(yearEnd);
  }
  return parsedDate.format('YYYY-MM-DD');
}
