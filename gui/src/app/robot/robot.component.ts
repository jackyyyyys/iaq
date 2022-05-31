import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Robot } from '../Models/robot/robot';
import { RobotService } from '../services/robot.service';
import { RobotTask } from '../Models/robot/robotTask';
import { RobotDestination } from '../Models/robot/robotDestination';
import { RobotTaskList, RobotTaskListJson } from '../Models/robot/robotTaskList';

import { CronEditorModule } from 'ngx-i18n-cron-editor';
import { CronGenComponent } from 'ngx-i18n-cron-editor';
import { CronOptions } from 'ngx-i18n-cron-editor';
import { CronJobsComponent } from 'ngx-cron-jobs/src/app/lib/cron-jobs/cron-jobs.component';
import { CronJobsConfig } from 'ngx-cron-jobs/src/app/lib/contracts/contracts';

import { Subscription } from 'rxjs';
import { IMqttMessage } from 'ngx-mqtt';

@Component({
  selector: 'app-robot',
  templateUrl: './robot.component.html',
  styleUrls: ['./robot.component.css']
})
export class RobotComponent implements OnInit {
  // !!! add timestamp

  robots: Robot[] = [];
  destinations: RobotDestination[] = [];
  task_lists: RobotTaskList[] = [];
  temperature!: any;
  timestamps: number[][] = [[0,0], [0,0]];

  selectedTask!: RobotTask | any;
  new_task = [false, false];
  task = new FormControl('');

  active_disinfection: number[] = [0, 0];
  disinfection_disabled: boolean[] = [false, false];

  cronform!: any;
  freq = '';
  freq_verbal = '';
  cronConfig: CronJobsConfig = {
    multiple: true,
    quartz: true,
    bootstrap: true
  };

  constructor(
    private robotService: RobotService,
  ) {
    this.robotService.get_robots().subscribe(
      robots => {
        this.robots = robots;
        this.robots.forEach((robot, index)  => {

          // get robot ALL status from API
          this.robotService.get_robot_ALL_status(robot.id).subscribe(
            robotUpdate => {
              this.robots[index] = Object.assign(robots[index], robotUpdate);
              this.robots[index].D_water_level = this.robotService.water_level(robotUpdate["d_WaterHigh"], robotUpdate["WaterLow"]);
            },
            error => {
              console.log(error)
            }
          );
          // get robot ALL status

          // get robot tasks lists from API
          this.robotService.get_robot_task_list(robot.id).subscribe(
            (robotTaskList: RobotTaskList) => {
              this.task_lists[this.robot_ref(robot.id)] = robotTaskList;
              this.task_lists[this.robot_ref(robot.id)].task_list.forEach(task => {
                // assign temp random id for task
                task.id = Math.random()*100000;
                task.robot_id = robot.id;
                task.cron_verbal = this.robotService.convert_cron(task.cron_expression);
              })
            },
            error => {
              console.log(error)
            }
          )

          // // get robot tasks
          // // deprecated, use RobotTaskList
          // // get robot tasks from API
          // this.robotService.get_robot_tasks(robot.id).subscribe(
          //   robotTasks => {
          //     this.task_lists[this.robot_ref(robot.id)] = robotTasks;
          //     this.task_lists.forEach(list => {
          //       list.forEach(task => {
          //         task.cron_verbal = this.robotService.convert_cron(task.cron_expression);
          //       })
          //     })
          //   },
          //   error => {
          //     console.log(error)
          //   }
          // )
          // // get robot tasks

          // subscribe base status
          this.robotService.subscribe_robot_base_status(robot.id)
          .subscribe((data: IMqttMessage) => {
            let update = JSON.parse(data.payload.toString());
            console.log("robot: ", robot.id , " base status update: ", update);
            this.robots[index] = Object.assign(this.robots[index], update);
            if (!data.retain) {this.timestamps![this.robot_ref(robot.id)][0] = Date.now();}
          });
          // subscribe base status

          // subscribe disepncer status
          this.robotService.subscribe_robot_dispenser_status()
          .subscribe((data: IMqttMessage) => {
            let update = JSON.parse(data.payload.toString());
            console.log("dispenser status update: ", update);
            if (update.cmd == "WaterHigh")
            {
              this.robots[update.RId-1].d_WaterHigh = update.val;
              this.robots[update.RId-1].D_water_level = robotService.water_level(update.val, this.robots[update.RId-1].d_WaterLow);
            }
            else if (update.cmd == "WaterLow")
            {
              this.robots[update.RId-1].d_WaterLow = update.val;
              this.robots[update.RId-1].D_water_level = robotService.water_level(this.robots[update.RId-1].d_WaterHigh, update.val);
            }
            else if (update.cmd == "BattVoltage")
            {
              this.robots[index].d_BattVoltage = update.val;
            }
            if (!data.retain) {this.timestamps![this.robot_ref(robot.id)][1] = Date.now();}
          })
          // subscribe disepncer status

          // subscribe disinfection status
          this.robotService.subscribe_robot_disinfection_status(robot.id)
          .subscribe((data: IMqttMessage) => {
            let status = JSON.parse(data.payload.toString());
            this.active_disinfection[this.robot_ref(robot.id)] = status.disinfection;
          })
          // subscribe disinfection status

          // subscribe robot task list
          this.robotService.subscribe_robot_task_list(robot.id)
          .subscribe((data: IMqttMessage) => {
            let list = JSON.parse(data.payload.toString());
            // this.task_lists[this.robot_ref(robot.id)] = Object.assign(this.task_lists[this.robot_ref(robot.id)], list);
            this.task_lists[this.robot_ref(robot.id)] = list;
          })
          // robot task list

        }); // foreach robot

      },
      error => {
        console.log(error)
      }
    ); // get_robots

    this.robotService.get_robot_destinations().subscribe(
      destinations => this.destinations = destinations
    )

    this.selectedTask = {
      id: 0,
      cron_expression: "",
    }

    this.temperature = {
      high: 60,
      medium: 40
    };

    this.robotService.get_robot_task_list(this.robot_ref(1)).subscribe();
    this.robotService.get_robot_task_list(this.robot_ref(2)).subscribe();
  } // constructor

  ngOnInit(): void {
  }

  move(robot_id: string, cmd: string): void{
    this.robotService.publish_robot_movement(robot_id, cmd);
  }

  change_disinfection_state(robot_id: string, cmd: number): void{
    switch(cmd){
      case 0: // off
        this.disinfection_disabled[this.robot_ref(robot_id)] = true;
        this.robotService.publish_robot_disinfection_status(robot_id, 0);
        setTimeout(() => {
          this.disinfection_disabled[this.robot_ref(robot_id)] = false;
          this.active_disinfection[this.robot_ref(robot_id)] = cmd;
        }, 5000);
        break;

      default: // 1: ozone OR 2: air
        this.disinfection_disabled[this.robot_ref(robot_id)] = true;
        this.robotService.publish_robot_disinfection_status(robot_id, 0);
        setTimeout(() => {
        this.robotService
        .publish_robot_disinfection_status(robot_id, cmd);
        this.disinfection_disabled[this.robot_ref(robot_id)] = false;

        }, 5000);
      break;

    }
    this.active_disinfection[this.robot_ref(robot_id)] = cmd;
  }

  // Create New Task -> NOT REQUIRED for now
  // addTask(robot_id: string): void {
  //   this.new_task[this.robot_ref(robot_id)] = true;
  // }

  // saveTask(): void {
  // }
  // Create New Task -> NOT REQUIRED for now

  editTask(task: RobotTask): void {
    this.selectedTask = task;
    this.cronform = new FormControl(task.cron_expression);
    this.freq_verbal = this.robotService.convert_cron(this.selectedTask.freq);
  }

  updateTask(): void {
    var json_string = '{"task_list":[';
    this.task_lists[this.robot_ref(this.selectedTask.robot_id)].task_list.forEach(task => {
      if (task.id == this.selectedTask.id)
      {
        json_string = json_string.concat('{"cron_expression": "' + this.freq.toString() + '",');
      }
      else
      {
        json_string = json_string.concat('{"cron_expression": "' + task.cron_expression.toString() + '",');
      }
      json_string = json_string.concat(' "path": "' + task.path + '"},')
    })
    json_string = json_string.slice(0, -1);
    json_string = json_string.concat(']}');
    // console.log("updateTask" ,json_string);

    this.robotService.publish_robot_task_list(this.selectedTask.robot_id ,json_string);

    // update UI, to be replaced by mq subscription
    var task = this.task_lists[this.robot_ref(this.selectedTask.robot_id)].task_list.find(t => t.id === this.selectedTask.id);
    task!.cron_expression = this.freq;
    task!.cron_verbal = this.robotService.convert_cron(task!.cron_expression);

    this.selectedTask = '';
    // update UI
  }


  deleteTask(): void {
    var json_string = '{"task_list":[';
    this.task_lists[this.robot_ref(this.selectedTask.robot_id)].task_list.forEach(task => {
      if (task.id != this.selectedTask.id)
      {
        json_string = json_string.concat('{"cron_expression": "' + task.cron_expression.toString() + '",');
        json_string = json_string.concat(' "path": "' + task.path + '"},')
      }
    })
    json_string = json_string.slice(0, -1);
    json_string = json_string.concat(']}');
    // console.log("updateTask" ,json_string);

    this.robotService.publish_robot_task_list(this.selectedTask.robot_id ,json_string);
    this.selectedTask = '';

    // !!!!!!!!!!!!!!!!!!!
    // not yet able to delete task on GUI
  }

  cancelNew(robot_id?: string) {
    this.new_task[this.robot_ref(robot_id)] = false;
  }

  cancelEdit(): void {
    this.selectedTask = '';
  }


  robot_ref(input: any): any{
    if (typeof(input) === 'string')
    {
      if (input == "DF9AEEDFF5E8F190D6E9F39B1A442A7D")
      {
        return 0;
      }
      else if (input == "DF9AC0D8F5E8F190D6E9F39B1A44047A")
      {
        return 1;
      }
    } else if (typeof(input) === 'number')
    {
      if (input == 0)
      {
        return "DF9AEEDFF5E8F190D6E9F39B1A442A7D";
      }
      else if (input == 1)
      {
        return "DF9AC0D8F5E8F190D6E9F39B1A44047A";
      }
    }
  }

  parse(cron: string): string{
    return this.robotService.convert_cron(cron);
  }

}
