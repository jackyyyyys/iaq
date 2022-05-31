import { Time } from "@angular/common";

export interface LabReport {
  id:             number;
  location:       number;
  locationID?:    number;
  user:           number;
  userID?:        number;
  name:           string;
  remarks:        string;
  bacteriaCount?: number | string;
  moldCount?:     number | string;
  reportTime:     string;
  createdTime:    string;
}
