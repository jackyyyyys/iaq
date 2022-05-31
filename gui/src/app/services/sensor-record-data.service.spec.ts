import { TestBed } from '@angular/core/testing';

import { SensorRecordDataService } from './sensor-record-data.service';

describe('SensorRecordDataService', () => {
  let service: SensorRecordDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SensorRecordDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
