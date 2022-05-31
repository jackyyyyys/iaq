import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SensorComponent } from './sensor/sensor.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RobotComponent } from './robot/robot.component';
import { LabReportComponent } from './lab-report/lab-report.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'labReport', component: LabReportComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'robots', component: RobotComponent },
  { path: 'sensor/:id', component: SensorComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
