import { RobotDestination } from "./robotDestination";

export interface RobotPath {
  path_name: string;
  pos2D: RobotDestination[] | any[];
}
