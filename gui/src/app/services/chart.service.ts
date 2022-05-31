import { Injectable } from '@angular/core';
import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { Color, BaseChartDirective, Label } from 'ng2-charts';
import { Sensor } from '../Models/sensor';
import { SensorRecord } from '../Models/sensorRecord';

@Injectable({
  providedIn: 'root'
})
export class ChartService {

  constructor() { }

  prepare_data(all: Sensor[]): Array<ChartDataSets[]> {

    let real_all_rows: Array<ChartDataSets[]> = [];
    let temp_all_rows: ChartDataSets[] = [];
    let hum_all_rows: ChartDataSets[] = [];
    let pm25_all_rows: ChartDataSets[] = [];
    let co2_all_rows: ChartDataSets[] = [];

    all.forEach(sensor => {
      let temp_one_row: ChartDataSets = {};
      let hum_one_row: ChartDataSets = {};
      let pm25_one_row: ChartDataSets = {};
      let co2_one_row: ChartDataSets = {};

      temp_one_row.label = sensor.name;
      hum_one_row.label = sensor.name;
      pm25_one_row.label = sensor.name;
      co2_one_row.label = sensor.name;

      sensor.records.forEach(record => {
        temp_one_row.data?.push(record.temperature);
        hum_one_row.data?.push(record.rHumidity);
        pm25_one_row.data?.push(record.pM25);
        co2_one_row.data?.push(record.cO2);
      })

      temp_all_rows.push(temp_one_row);
      hum_all_rows.push(hum_one_row);
      pm25_all_rows.push(pm25_one_row);
      co2_all_rows.push(co2_one_row);
    });

    real_all_rows.push(temp_all_rows);
    real_all_rows.push(hum_all_rows);
    real_all_rows.push(pm25_all_rows);
    real_all_rows.push(co2_all_rows);

    return real_all_rows;
  }

  make_charts_default(): ChartDataSets[]{
    let data = [
      { data: [0,0,0,0,0,0,0,0,0,0], label: "Sensor 1"},
      { data: [0,0,0,0,0,0,0,0,0,0], label: "Sensor 2"},
      { data: [0,0,0,0,0,0,0,0,0,0], label: "Sensor 3"}
    ]
    return data;
  }

  make_temp_chart_from_arrayOfRecords(all: Array<SensorRecord[]>): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all = all.slice(1,4);
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      let arr: number[] = [];
      one_row.label = sensor[0].deviceID;
      sensor.forEach(record => {
        arr.push(record.temperature);
      })
      one_row.data = arr.reverse();
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_humid_chart_from_arrayOfRecords(all: Array<SensorRecord[]>): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all = all.slice(1,4);
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      let arr: number[] = [];
      one_row.label = sensor[0].deviceID;
      sensor.forEach(record => {
        arr.push(record.rHumidity);
      })
      one_row.data = arr.reverse();
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_pm25_chart_from_arrayOfRecords(all: Array<SensorRecord[]>): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all = all.slice(1,4);
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      let arr: number[] = [];
      one_row.label = sensor[0].deviceID;
      sensor.forEach(record => {
        arr.push(record.pM25);
      })
      one_row.data = arr.reverse();
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_co2_chart_from_arrayOfRecords(all: Array<SensorRecord[]>): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all = all.slice(1,4);
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      let arr: number[] = [];
      one_row.label = sensor[0].deviceID;
      sensor.forEach(record => {
        arr.push(record.cO2);
      })
      one_row.data = arr.reverse();
      all_rows.push(one_row);
    });

    return all_rows;
  }


  make_temp_chart(all: Sensor[]): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      one_row.label = sensor.name;
      sensor.records.forEach(record => {
        one_row.data?.push(record.temperature);
      })
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_humid_chart(all: Sensor[]): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      one_row.label = sensor.name;
      sensor.records.forEach(record => {
        one_row.data?.push(record.rHumidity);
      })
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_pm25_chart(all: Sensor[]): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      one_row.label = sensor.name;
      sensor.records.forEach(record => {
        one_row.data?.push(record.pM25);
      })
      all_rows.push(one_row);
    });

    return all_rows;
  }

  make_co2_chart(all: Sensor[]): ChartDataSets[] {

    let all_rows: ChartDataSets[] = [];
    all.forEach(sensor => {
      let one_row: ChartDataSets = {};
      one_row.label = sensor.name;
      sensor.records.forEach(record => {
        one_row.data?.push(record.cO2);
      })
      all_rows.push(one_row);
    });

    return all_rows;
  }
}
