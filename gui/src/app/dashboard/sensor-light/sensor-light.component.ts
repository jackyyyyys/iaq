import { Component, OnInit, Input, SimpleChange, SimpleChanges, OnChanges } from '@angular/core';
import { Sensor } from '../../Models/sensor';
import { SensorService } from 'src/app/services/sensor.service';
import { IMqttMessage, MqttService } from 'ngx-mqtt';
import { Subscription } from 'rxjs';
import { SensorRecord } from 'src/app/Models/sensorRecord';

@Component({
  selector: 'app-sensor-light',
  templateUrl: './sensor-light.component.html',
  styleUrls: ['./sensor-light.component.css']
})

export class SensorLightComponent implements OnInit {

  @Input() sensor! : Sensor;
  record!: any;
  rank: number = 0;
  status_colour = false;
  status_message: any = "loading";

  constructor(
    private sensorService: SensorService
  ) {}

  ngOnInit(): void {
    // Get from API
    this.sensorService.get_sensor_records(this.sensor.uuid).subscribe(
      update => {
        let temp_record = {
          TEM: update[0].temperature,
          RH: update[0].rHumidity,
          CO2: update[0].cO2,
          VOC: update[0].voc,
          PM25: update[0].pM25,
          TIME: update[0].createdTime.toString(),
          Rank: update[0].rank,
        };
        this.record = temp_record;
        if (temp_record.Rank)
        this.rank = update[0].rank;
        else
        this.record.Rank = this.rank;
      },
      error => {
        console.log(error)
      }
    )

    // Subscribe to MQ for sensor status
    this.sensorService.subscribe_sensor_status(this.sensor.uuid)
    .subscribe((data: IMqttMessage) => {
        let record = JSON.parse(data.payload.toString());
        this.record! = record;
        this.record!.Rank = this.rank;
        // console.log("sensor ", this.sensor.id," | record", record);
        // console.log(this.record.TIME);
      },
      error => {
        console.log(error)
      }
    )

    this.sensorService.subscribe_sensor_rank(this.sensor.uuid)
    .subscribe((data: IMqttMessage) => {
      let r = JSON.parse(data.payload.toString());
      this.record!.Rank = r.rank;
    })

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
}
