import {GameBroadcast} from './game-broadcast';

export interface Week {
  [teamName: string]: GameBroadcast[];
}
