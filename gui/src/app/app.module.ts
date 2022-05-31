import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { NgxGaugeModule } from 'ngx-gauge';
import { ChartsModule } from 'ng2-charts';
import { CronEditorModule } from 'ngx-i18n-cron-editor';
import { CronJobsModule } from 'ngx-cron-jobs';
import { NgxBootstrapIconsModule, allIcons } from 'ngx-bootstrap-icons';

import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

import { ReactiveFormsModule } from '@angular/forms';

import { environment as env } from '../environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { IMqttServiceOptions, MqttModule } from "ngx-mqtt";
import { AppComponent } from './app.component';
import { SensorComponent } from './sensor/sensor.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ChartComponent } from './chart/chart.component';
import { LabReportComponent } from './lab-report/lab-report.component';
import { SensorLightComponent } from './dashboard/sensor-light/sensor-light.component';
import { RobotComponent } from './robot/robot.component';
import { RobotStatusComponent } from './dashboard/robot-status/robot-status.component';
import { CronToVerbalPipe } from './cron.pipe';

const MQTT_SERVICE_OPTIONS: IMqttServiceOptions = {
  hostname: env.mqtt.server,
  port: env.mqtt.port,
  protocol: (env.mqtt.protocol === "wss") ? "wss" : "ws",
  // protocol: (env.mqtt.protocol === "ws") ? "ws" : "wss",
  path: '',
  username: env.ClientSettings.UserName,
  password: env.ClientSettings.Password
};

@NgModule({
  declarations: [
    AppComponent,
    SensorComponent,
    DashboardComponent,
    ChartComponent,
    LabReportComponent,
    SensorLightComponent,
    RobotComponent,
    RobotStatusComponent,
    CronToVerbalPipe,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    CronEditorModule, CronJobsModule, NgxBootstrapIconsModule.pick(allIcons),
    MqttModule.forRoot(MQTT_SERVICE_OPTIONS),
    BrowserAnimationsModule,
    MatSlideToggleModule, MatSelectModule, MatFormFieldModule, MatProgressSpinnerModule, MatCardModule, MatInputModule, MatButtonModule, MatTabsModule, MatGridListModule, MatDividerModule, MatProgressBarModule, MatIconModule,
    ReactiveFormsModule,
    NgxGaugeModule,
    ChartsModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
