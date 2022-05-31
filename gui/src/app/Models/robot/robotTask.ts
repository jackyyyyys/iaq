import { RobotPath } from "./robotPath";

export interface RobotTask {
  id: number;
  cron_expression: string;
  cron_verbal?: string;
  repeat_count?: number;
  robot_id: string;
  path?: number | string;
  task_name?: string;
  disabled?: boolean;
}
