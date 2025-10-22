import { TestBed } from '@angular/core/testing';

import { ExportScheduleService } from './export-schedule.service';

describe('ExportScheduleService', () => {
  let service: ExportScheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportScheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
