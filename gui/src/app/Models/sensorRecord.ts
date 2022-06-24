import { Time } from "@angular/common";
import { GaugeData } from "./gaugeData";

export interface SensorRecord {
  id:           number;
  deviceID:     string;
  device:       string;
  alert:        number;
  pM25:         number;
  temperature:  number;
  rHumidity:    number;
  voc:          number;
  cO2:          number;
  createdTime:  string;
  rank?:        number;
  gauges?:      GaugeData[];
}
