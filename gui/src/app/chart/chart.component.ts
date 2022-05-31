import { Component, OnInit, Input, OnChanges, SimpleChange } from '@angular/core';
import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { Color, BaseChartDirective, Label } from 'ng2-charts';
import { Observable, of } from 'rxjs';
import { Sensor } from '../Models/sensor';
import { SensorRecord } from '../Models/sensorRecord';
import { SensorService } from '../services/sensor.service';
import { ChartService } from '../services/chart.service';
import { SensorRecordDataService } from '../services/sensor-record-data.service';
import { chartColors, chartLabels, chartLegend, chartOptions, chartType } from './chartSettings';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent implements OnInit {

  @Input() sensors : Sensor[] = [];

  sensor_records: any[] = [];

  temperatureData: ChartDataSets[] = [];
  humidityData: ChartDataSets[] = [];
  pm25Data: ChartDataSets[] = [];
  co2Data: ChartDataSets[] = [];

  constructor(
    private sensorService: SensorService,
    private dataSeervice: SensorRecordDataService,
    private chartService: ChartService,
  ) {}

  ngOnInChange(changes: SimpleChange): void {
    console.log("onChange: changes: ", changes);
  }

  ngOnInit(): void {

    this.sensors.forEach(sensor => {
      this.sensor_records[sensor.id] = setInterval(() => {
        this.getRecordsData(sensor);
        // console.log(sensor.id, sensor.uuid, this.sensor_records);
      }, 10000);
    });

    this.sensor_records[0] = setInterval(() =>
    {
        // console.log(this.sensor_records);
        this.updateCharts();
      }, 20000);
    }

    getRecordsData(sensor: Sensor) {
    this.sensorService.get_sensor_records(sensor.uuid).subscribe(
      response => {
        this.sensor_records[sensor.id] = response;
      }, error => {}
    )

  }

  updateCharts() {
    this.temperatureData = this.chartService.make_temp_chart_from_arrayOfRecords(this.sensor_records);
    this.humidityData = this.chartService.make_humid_chart_from_arrayOfRecords(this.sensor_records);
    this.pm25Data = this.chartService.make_pm25_chart_from_arrayOfRecords(this.sensor_records);
    this.co2Data = this.chartService.make_co2_chart_from_arrayOfRecords(this.sensor_records);
  }

  public lineChartLabels: Label[] = chartLabels;
  public lineChartOptions: ChartOptions = chartOptions;
  public lineChartColors: Color[] = chartColors;
  public lineChartLegend = chartLegend;
  public lineChartType: ChartType = chartType;

  // public chartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
  //   console.log(event, active);
  // }

  // public chartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
  //   console.log(event, active);
  // }

}
