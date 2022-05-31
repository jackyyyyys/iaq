import { RobotTask } from "./robotTask";

export interface RobotTaskList {
  id: number,
  task_list: RobotTask[],
  robot_id: string,
}

export interface RobotTaskListJson {
  id?: number,
  json: string,
  robot_id: string,
}
