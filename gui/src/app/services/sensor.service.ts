import { environment as env } from 'src/environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, Subject } from 'rxjs';
import { MessageService } from './message.service';
import { catchError, map, tap } from 'rxjs/operators';
import { SensorRecord } from '../Models/sensorRecord';
import { Sensor } from '../Models/sensor';
import { IMqttMessage, MqttService } from 'ngx-mqtt';

@Injectable({
  providedIn: 'root'
})

export class SensorService {

  sensors_latest_records: SensorRecord[] = [];

  constructor(
    private http: HttpClient,
    private _mqttService: MqttService,
    private messageService: MessageService
    ) {}

  get_sensor_records(uuid: string): Observable<any> {
    return this.http.get(`${env.api_url}sensor?device=${uuid}&rows=10`).pipe(
      map(response =>  {
        return response;
      })
    )
  }

  subscribe_sensor_status(uuid: string): Observable<IMqttMessage> {
    return this._mqttService
    .observe(`${env.mq_url.sensor}/${uuid}/data`);
  }

  subscribe_sensor_rank(uuid: string): Observable<IMqttMessage> {
    return this._mqttService
    .observe(`${env.mq_url.sensor}/${uuid}/rank`);
  }

  ///////////////////////////////
  // ERROR HANDLING FROM TUTORIAL
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      // TODO: send the error to remote logging infrastructure
      console.error(error); // log to console instead
      // TODO: better job of transforming error for user consumption
      this.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  private log(message: string) {
    this.messageService.add(`SensorRecordService: ${message}`);
  }

}

