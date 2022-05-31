import { Component, OnInit, Input, SimpleChange, SimpleChanges, OnChanges } from '@angular/core';
import { Sensor } from '../Models/sensor';
import { SensorService } from '../services/sensor.service';
import { GaugeService } from '../services/gauge.service';
import { GaugeData } from '../Models/gaugeData';
import { SensorRecord } from '../Models/sensorRecord';
import { IMqttMessage, MqttService } from 'ngx-mqtt';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sensor',
  templateUrl: './sensor.component.html',
  styleUrls: ['./sensor.component.css']
})

export class SensorComponent implements OnInit {

  @Input() sensor! : Sensor;
  // records: SensorRecord[] = [];
  gauges: GaugeData[] = [];
  status_colour = false;
  status_message: any = "loading";

  // events: any[] = [];
  subscription!: Subscription;

  constructor(
    // private sensorService: SensorService,
    private gaugeService: GaugeService,
    private sensorService: SensorService
  ) {
    // Get sensor status
    console.log(this.sensor.id);

    // Subscribe MQ
    this.subscription = this.sensorService.subscribe_sensor_status(this.sensor.uuid)
    .subscribe((data: IMqttMessage) => {
      let record = JSON.parse(data.payload.toString());
      this.setStatusColour(record.ALM);
      // console.log(record);
      this.gauges = this.gaugeService.makeGauges_mq(record);
      // this.events.push(record);
    })
  }


  ngOnInit(): void {
    this.gauges = this.gaugeService.makeGagues_default();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
        this.subscription.unsubscribe();
    }
  }

  setStatusColour(alarm: boolean) {
      if (alarm == true) {
        this.status_colour = false;
        this.status_message = "warn";
      } else if (alarm == false) {
        this.status_colour = true;
        this.status_message = "ok";
      }
  }

  //ng gauge
  gsize = 120;

  getGauges(record: SensorRecord): void {
    this.gauges = this.gaugeService.makeGauges_mq(record);
  }

}
