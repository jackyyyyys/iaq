import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { SENSORS } from '../Models/tempSensors';
import { SensorRecord } from '../Models/sensorRecord';
import { IMqttMessage } from 'ngx-mqtt';
import { Sensor } from '../Models/sensor';
import { Robot } from '../Models/robot/robot';
import { RobotService } from '../services/robot.service';
import { temp_robots } from "../Models/robot/tempRobots";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: [ './dashboard.component.css' ]
})

export class DashboardComponent implements OnInit {

  source_sensors = SENSORS;
  source_robots = temp_robots;
  sensors: Sensor[] = [];
  robots: Robot[] = [];

  // https://stackoverflow.com/questions/53260269/angular-6-add-items-into-observable

  constructor(
    private robotService: RobotService,
  )
  {
    this.sensors = this.source_sensors;
    this.robots = this.source_robots;
    this.robotService.get_robots().subscribe(
      robots => this.robots = robots
    )
  }

  ngOnInit() {
  }
}
