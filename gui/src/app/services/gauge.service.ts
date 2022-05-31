import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GaugeData } from '../Models/gaugeData';
import { Sensor } from '../Models/sensor';
import { SensorRecord } from '../Models/sensorRecord';

@Injectable({
  providedIn: 'root'
})
export class GaugeService {

  constructor() { }

  makeGagues_default(): any[] {

    return [
      {
        Type: "semi",
        Value: "loading",
        Label: "Temperature",
        AppendText: "'"
      },
      {
        Type: "semi",
        Value: "loading",
        Label: "Humidity",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: "loading",
        Label: "PM 2.5 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: "loading",
        Label: "CO2 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: "loading",
        Label: "VOC Level",
        AppendText: ""
      }
    ]

  }

  makeGauges_api(record: SensorRecord): GaugeData[] {

    return [
      {
        Type: "semi",
        Value: record.temperature,
        Label: "Temperature",
        AppendText: "'C"
      },
      {
        Type: "semi",
        Value: record.rHumidity,
        Label: "Humidity",
        AppendText: "%"
      },
      {
        Type: "semi",
        Value: record.pM25,
        Label: "PM 2.5 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: record.cO2,
        Label: "CO2 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: record.voc,
        Label: "VOC Level",
        AppendText: ""
      }
    ]
  }

  makeGauges_mq(record: any): GaugeData[] {

    return [
      {
        Type: "semi",
        Value: record.TEM,
        Label: "Temperature",
        AppendText: "'C"
      },
      {
        Type: "semi",
        Value: record.RH,
        Label: "Humidity",
        AppendText: "%"
      },
      {
        Type: "semi",
        Value: record.PM25,
        Label: "PM 2.5 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: record.CO2,
        Label: "CO2 Level",
        AppendText: ""
      },
      {
        Type: "semi",
        Value: record.VOC,
        Label: "VOC Level",
        AppendText: ""
      }
    ]
  }

}
