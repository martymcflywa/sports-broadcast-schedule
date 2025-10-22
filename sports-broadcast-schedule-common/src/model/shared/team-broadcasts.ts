import {GameBroadcast} from './game-broadcast';

export interface TeamBroadcasts {
  team: string;
  games: GameBroadcast[];
}
