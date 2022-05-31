import { Sensor } from '../Models/sensor';
import { SensorRecord } from '../Models/sensorRecord';
import { SensorService } from './sensor.service';

import { Subject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SensorRecordDataService {
  addRecords: Subject<SensorRecord>;
  records: Array<SensorRecord>;

  constructor() {
    this.addRecords = new Subject<SensorRecord>();
    this.records = new Array<SensorRecord>();
  }
}
