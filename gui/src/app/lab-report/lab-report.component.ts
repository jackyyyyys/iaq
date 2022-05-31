import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { LabReportService } from '../services/lab-report.service';
import { LabReport } from '../Models/labReport';

@Component({
  selector: 'app-lab-report',
  templateUrl: './lab-report.component.html',
  styleUrls: ['./lab-report.component.css']
})
export class LabReportComponent implements OnInit {

  // two count must be recorded
  // - "Airborne Total Bacterial Count" and
  // - "Airborne Total Mold Count". Thanks

  // Angular 12 CRUD Example with Web API
  // https://www.freakyjolly.com/angular-12-crud-example-with-web-api-httpclient-rest-apis/#Book_Details_Component

  // Material icons
  // https://www.angularjswiki.com/angular/angular-material-icons-list-mat-icon-list/#mat-icon-list-category-toggle

  new_report_formGroup;
  update_report_formGroup;

  constructor(
    private reportService: LabReportService,
    private formBuilder: FormBuilder
  ) {
    this.new_report_formGroup = this.formBuilder.group({
      id: 1, location: 1, user: 1,
      name: "", remarks: '', bacteriaCount: '',
      moldCount: '', reportTime: '', createdTime: ''
    }),
    this.update_report_formGroup = this.formBuilder.group({
      id: 1, location: 1, user: 1,
      name: "", remarks: '', bacteriaCount: '',
      moldCount: '', reportTime: '', createdTime: ''
    })
    this.getALLUsers();
    this.getALLocations();
  }

  isReportAdded = false;

  reports?: LabReport[] | any[] = [];
  users: any;
  locations: any;

  selectedReport?: any;
  currentReport?: any;

  ngOnInit(): void {
    this.getALLReports();
  }

  getALLUsers() {
    this.reportService.get_all_users()
    .subscribe(
      users => {
        this.users = users;
      },
      error => {
        console.log(error)
      }
    )
  };

  getALLocations() {
    this.reportService.get_all_locations()
    .subscribe(
      locations => {
        this.locations = locations;
      },
      error => {
        console.log(error)
      }
    )
  };

  getALLReports() {
    this.reportService.get_all_reports()
    .subscribe(
      reports => {
        this.reports = reports;
        this.reports.forEach(report => {
          report.location = this.locations[report.locationID-1].name;
          report.user = this.users[report.userID-1].username;
        });
      },
      error => {
        console.log(error)
      }
    )
  };

  newReport(): void {
    this.isReportAdded = false;
  }

  addReport(formData?: any): void {
    const data = {
      LocationID: formData["location"],
      UserID: formData["user"],
      Name: formData["name"],
      Remarks: formData["remarks"],
      BacteriaCount: Number(formData["bacteriaCount"]),
      ReportTime: new Date(formData["reportTime"]).getTime(),
    };
    console.log(data);

    if (!data.LocationID) {
      alert("Please add location!");
      return;
    }

    if (!data.UserID) {
      alert("Please add staff!");
      return;
    }

    if (!data.Name) {
      alert('Please add name!');
      return;
    }

    if (!data.Remarks) {
      alert("Please add remarks!");
      return;
    }

    if (!data.BacteriaCount) {
      alert("Please add bacteriaCount!");
      return;
    }

    if (!data.ReportTime) {
      alert("Please add reportTime!");
      return;
    }

    // console.log(data);
    this.reportService.save_report(data)
      .subscribe(
        response => {
          // console.log(response);
          this.isReportAdded = true;
          this.selectedReport = "";
          this.getALLReports();
        },
        error => {
          console.log(error);
        }
    );
  }

  editReport(report: LabReport): void{
    this.selectedReport = report;
  }

  updateReport(formData?: any): void {
    const data = {
      id: this.selectedReport.id,
      Name: formData["name"],
      BacteriaCount: Number(formData["bacteriaCount"]),
      MoldCount: Number(formData["moldCount"]),
      UserID: formData["user"].id,
      LocationID: formData["location"].id,
      Remarks: formData["remarks"],
    };
    console.log("update: ", data);

    this.reportService.update_report(data.id, data)
      .subscribe(
        response => {
          this.getALLReports();
          this.selectedReport = null;
        },
        error => {
          console.log(error);
        });
  }

  cancelEdit(): void{
    this.selectedReport = "";
  }

  deleteReport(id: number) {
    this.reportService.delete_report(id)
    .subscribe(
      response => {
        console.log(`deleted report ${id}`);
        this.getALLReports();
      },
      error => {
        console.log(error);
      });
  }

  csvInputChange(fileInputEvent: any) {
    console.log(fileInputEvent.target.files[0]);
  }

}
