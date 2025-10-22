import {Week} from './week';

export interface NbaBroadcastSchedule {
  [weekName: string]: Week;
}
