import { SensorRecord } from "./sensorRecord"

export interface Sensor {
  id:               number;
  uuid:             string;
  name:             string;
  colour?:          string;
  records:          SensorRecord[];
}
