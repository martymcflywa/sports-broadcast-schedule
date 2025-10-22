import {Broadcaster} from './broadcaster';

export interface Broadcasters {
  nationalTvBroadcasters: Broadcaster[];
  nationalRadioBroadcasters: Broadcaster[];
  nationalOttBroadcasters: Broadcaster[];
  homeTvBroadcasters: Broadcaster[];
  homeRadioBroadcasters: Broadcaster[];
  homeOttBroadcasters: Broadcaster[];
  awayTvBroadcasters: Broadcaster[];
  awayRadioBroadcasters: Broadcaster[];
  awayOttBroadcasters: Broadcaster[];
  intlRadioBroadcasters: Broadcaster[];
  intlTvBroadcasters: Broadcaster[];
  intlOttBroadcasters: Broadcaster[];
}
