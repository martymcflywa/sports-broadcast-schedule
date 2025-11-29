import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BroadcasterService {
  getName(originalName?: string): string {
    if (!originalName) {
      return '';
    }
    if (originalName.includes('/')) {
      originalName = originalName.split('/')[0];
    }
    if (originalName.startsWith('TNT')) {
      return 'TNT';
    }
    if (originalName.startsWith('ABC')) {
      return 'ABC';
    }
    if (originalName.startsWith('ESPN')) {
      return 'ESPN';
    }
    if (originalName.startsWith('KFAA')) {
      return 'KFAA';
    }
    if (originalName.startsWith("Arizona's")) {
      return 'KAZF';
    }
    if (originalName.startsWith('ALT/')) {
      return 'Altitude';
    }
    if (originalName.startsWith('FDSNOH')) {
      return 'FanDuel Sports Network - Ohio';
    }
    if (originalName.startsWith('FDSNSE-ATL')) {
      return 'FanDuel Sports Network - Southeast - Atlanta';
    }
    if (originalName.startsWith('FDSNSE-CHA')) {
      return 'FanDuel Sports Network - Southeast - Charlotte';
    }
    if (originalName.startsWith('FDSNDTX')) {
      return 'FanDuel Sports Network - Detroit';
    }
    if (originalName.startsWith('FDSNSE-MEM')) {
      return 'FanDuel Sports Network - Southeast - Memphis';
    }
    if (originalName.startsWith('FDSNOK')) {
      return 'FanDuel Sports Network - Oklahoma';
    }
    if (originalName.startsWith('FDSNIN')) {
      return 'FanDuel Sports Network - Indiana';
    }
    if (originalName.startsWith('FDSNWI')) {
      return 'FanDuel Sports Network - Wisconsin';
    }
    if (
      originalName.startsWith('FDSNNOX') ||
      originalName.startsWith('FDSNNO')
    ) {
      return 'FanDuel Sports Network - North';
    }
    if (originalName.startsWith('MNMT')) {
      return 'Monumental Sports Network';
    }
    if (originalName.startsWith('GCSEN')) {
      return 'GCSEN';
    }
    if (originalName.startsWith('KUNP') || originalName.startsWith('KATU')) {
      return 'KUNP';
    }
    if (originalName.includes('YES')) {
      return 'YES';
    }
    if (originalName === 'Gotham') {
      return 'MSG';
    }
    return originalName;
  }
}
