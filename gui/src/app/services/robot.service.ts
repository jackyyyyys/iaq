import { environment as env } from 'src/environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, Subject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { IMqttMessage, MqttService } from 'ngx-mqtt';
import cronstrue from 'cronstrue';

import { mqttTopoics } from './mqttTopics';
import { RobotControlCategories, RobotMessageCmdCategories} from '../Models/robot/robotCmdCategories'
import { RobotTask } from '../Models/robot/robotTask';
import { RobotTaskList, RobotTaskListJson } from '../Models/robot/robotTaskList';
import { RobotMovementMessage } from '../Models/robot/robotMovementMessage';
import { list } from 'ngx-bootstrap-icons';

@Injectable({
  providedIn: 'root'
})

export class RobotService {

  movement_duration = 5;
  movement_linear_x = 0.3;
  movement_angular_z = 0.8;

  topics: any;

  constructor(
    private http: HttpClient,
    private mqttService: MqttService,
  ) {
    this.topics = mqttTopoics;

  }
  robot_url = env.api_url + "robots";
  robot_ALL_status_url = env.api_url + "robotStatus/robot_sn";
  robot_tasks_url = env.api_url + "robotTasks/robot_sn";
  robot_destinations_url = env.api_url + "robotDestinations";
  robot_task_list_url = env.api_url + "robotTaskList/robot_sn";

  mq_publish_robot_task_list_route = env.mq_url.main + "<robot_sn>/task_list";
  mq_publish_robot_movement_route = env.mq_url.main + "<robot_sn>/movement";
  mq_robot_disinfection_route = env.mq_url.main + "<robot_sn>/disinfection";

  // cron parser
  convert_cron(cron: string): string{
    return cronstrue.toString(cron, {use24HourTimeFormat: true, verbose: true});
  }

  // API
  get_robots(): Observable<any> {
    return this.http
      .get(this.robot_url)
      .pipe(map(response => {
        return response
    }))
  }

  // API
  get_robot_ALL_status(robot_sn: string): Observable<any> {
    return this.http
      .get(this.robot_ALL_status_url
        .replace("robot_sn", robot_sn))
      .pipe(map(response => {
        return response
    }))
  }

  // API
  get_robot_tasks(robot_sn: string): Observable<any> {
    return this.http
    .get(this.robot_tasks_url
      .replace("robot_sn", robot_sn))
      .pipe(map(response => {
        return response
      }))
  }

  // API
  get_robot_task_list(robot_sn: string): Observable<any> {
    return this.http
    .get(this.robot_task_list_url
      .replace("robot_sn", robot_sn))
      .pipe(map((robotTaskList: any) => {
        let list: RobotTaskList = {
          id: robotTaskList.id,
          task_list: JSON.parse(robotTaskList.json).task_list,
          robot_id: robotTaskList.robot_id
        }
        return list;
      }))
  }

  // MQ Publish
  publish_robot_task_list(robot_sn: string, data: string): void {
    this.mqttService.unsafePublish(this.mq_publish_robot_task_list_route.replace("<robot_sn>", robot_sn), data, {qos: 1, retain: true});
    console.log("mqtt tx: ", robot_sn, data);
  }

  // MQ Publish
  publish_robot_movement(robot_sn: string, direction: string): void {
    var message!: RobotMovementMessage;
    if (direction == 'up')
    {
      message = {
        duration : this.movement_duration,
        velocity : {
          linear: {
            x: this.movement_linear_x * 1,
          },
          angular: {
            z: this.movement_angular_z * 0,
          }
        },
      }
    }
    else if (direction == 'down')
    {
      message = {
        duration : this.movement_duration,
        velocity : {
          linear: {
            x: this.movement_linear_x * -1,
          },
          angular: {
            z: this.movement_angular_z * 0,
          }
        },
      }
    }
    else if (direction == 'left')
    {
      message = {
        duration : this.movement_duration,
        velocity : {
          linear: {
            x: this.movement_linear_x * 0,
          },
          angular: {
            z: this.movement_angular_z * 1,
          }
        },
      }
    }
    else if (direction == 'right')
    {
      message = {
        duration : this.movement_duration,
        velocity : {
          linear: {
            x: this.movement_linear_x * 0,
          },
          angular: {
            z: this.movement_angular_z * -1,
          }
        },
      }
    }
    this.mqttService.unsafePublish(this.mq_publish_robot_movement_route.replace("<robot_sn>", robot_sn), JSON.stringify(message), {qos: 1, retain: false});
    console.log("mqtt tx: ", robot_sn, message);
  }

  // API
  get_robot_destinations(): Observable<any> {
    return this.http
    .get(this.robot_destinations_url)
    .pipe(
      map(response => {
        return response;
      })
    )
  }

  // MQ Subscribe
  subscribe_robot_dispenser_status(): Observable<IMqttMessage> {
    return this.mqttService
    .observe(this.topics.robot_dispenser_status.route)
  }

  // MQ Subscribe
  subscribe_robot_base_status(robot_sn: string): Observable<IMqttMessage> {
    return this.mqttService
    .observe(this.topics.robot_base_status.route
      .replace("<robot_sn>", robot_sn))
  }

  // MQ Subscribe
  subscribe_robot_task_list(robot_sn: string): Observable<IMqttMessage> {
    return this.mqttService
    .observe(this.topics.robot_task_list.route
      .replace("<robot_sn>", robot_sn))
  }

  // MQ Subscribe
  subscribe_robot_disinfection_status(robot_sn: string): Observable<IMqttMessage> {
    return this.mqttService
    .observe(this.mq_robot_disinfection_route
      .replace("<robot_sn>", robot_sn))
  }

  // MQ Publish
  publish_robot_disinfection_status(robot_sn: string, cmd: number): void {
     var data = {
      disinfection: cmd
    }
    this.mqttService.unsafePublish(this.mq_robot_disinfection_route.replace("<robot_sn>", robot_sn), JSON.stringify(data), {qos: 1, retain: false});
  }

  water_level(waterLvlHigh: any, waterLvlLow: any): string {
    // console.log(" High: ", waterLvlHigh, " | Low: ", waterLvlLow);
    if (waterLvlHigh && waterLvlLow) {
      // waterLvlHigh = 1 | waterLvlLow = 1
      // >>> overflow
      return "overflow";
    }
    else if (!waterLvlHigh && waterLvlLow) {
      // waterLvlHigh = 0 | waterLvlLow = 1
      // >>> normal
      return "normal";
    }
    else if (!waterLvlHigh && !waterLvlLow) {
      // waterLvlHigh = 0 | waterLvlLow = 0
      // >>> low
      return "low";
    }
    else if (waterLvlHigh && !waterLvlLow) {
      // waterLvlHigh = 1 | waterLvlLow = 0
      // >>> unexpected hardware failure
      return "!ERR";
    }
    else return "!ERR";
  }
}
