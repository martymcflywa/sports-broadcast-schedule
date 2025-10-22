import {TestBed} from '@angular/core/testing';

import {NbaScheduleService} from './nba-schedule.service';

describe('NbaScheduleService', () => {
  let service: NbaScheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NbaScheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
