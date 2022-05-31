import { Component, Input, OnInit   } from '@angular/core';
import { Robot } from '../../Models/robot/robot';
import { RobotService } from '../../services/robot.service';
import { RobotTask } from '../../Models/robot/robotTask';
import { RobotDestination } from '../../Models/robot/robotDestination';

import { BehaviorSubject, Subscription } from 'rxjs';
import { IMqttMessage } from 'ngx-mqtt';

@Component({
  selector: 'app-robot-status',
  templateUrl: './robot-status.component.html',
  styleUrls: ['../../robot/robot.component.css']
})
export class RobotStatusComponent implements OnInit {

  @Input() robot!: Robot;

  destinations: RobotDestination[] = [];
  task_lists: RobotTask[][] = [];
  selectedTask!: RobotTask | any;
  cronform!: any;
  temperature!: any;

  robot_base_status_subscription!: Subscription;
  robot_dispenser_status_subscription!: Subscription;

  constructor(
    private robotService: RobotService,
  ) {
    this.temperature = {
      high: 60,
      medium: 40
    };
  } // constructor


  ngOnInit(): void {
    this.get_updates(this.robot.id);
  }

  get_updates(robot_id: any): void {
        // get robot ALL status from API
        this.robotService.get_robot_ALL_status(robot_id).subscribe(
          robotUpdate => {
            this.robot = Object.assign(this.robot, robotUpdate);
            this.robot.D_water_level = this.robotService.water_level(robotUpdate["d_WaterHigh"], robotUpdate["WaterLow"]);
          },
          error => {
            console.log(error)
          }
        );
        // get robot ALL status

        // subscribe base status from MQ
        this.robot_base_status_subscription = this.robotService
        .subscribe_robot_base_status(robot_id)
        .subscribe((data: IMqttMessage) => {
          let update = JSON.parse(data.payload.toString());
          console.log("robot: ", this.robot.id , " base status update: ", update);
          this.robot = Object.assign(this.robot, update)
        });
        // subscribe base status

        // subscribe disepncer status
        this.robotService.subscribe_robot_dispenser_status()
        .subscribe((data: IMqttMessage) => {
          let update = JSON.parse(data.payload.toString());
          console.log("dispenser status update: ", update);
          if (this.robot_ref(update.RId) == robot_id)
          {
            if (update.cmd == "WaterHigh")
            {
              this.robot.d_WaterHigh = update.val;
              this.robot.D_water_level = this.robotService.water_level(update.val, this.robot.d_WaterLow);
            }
            else if (update.cmd == "WaterLow")
            {
              this.robot.d_WaterLow = update.val;
              this.robot.D_water_level = this.robotService.water_level(this.robot.d_WaterHigh, update.val);
            }
            else if (update.cmd == "BattVoltage")
            {
              this.robot.d_BattVoltage = update.val;
            }
          }
        })
        // subscribe disepncer status

  }


  robot_ref(input: any): any{
    if (typeof(input) === 'string')
    {
      if (input == "DF9AEEDFF5E8F190D6E9F39B1A442A7D")
      {
        return 1;
      }
      else if (input == "DF9AC0D8F5E8F190D6E9F39B1A44047A")
      {
        return 2;
      }
    } else if (typeof(input) === 'number')
    {
      if (input == 1)
      {
        return "DF9AEEDFF5E8F190D6E9F39B1A442A7D";
      }
      else if (input == 2)
      {
        return "DF9AC0D8F5E8F190D6E9F39B1A44047A";
      }
    }
  }

}
