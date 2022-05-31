import { environment as env } from 'src/environments/environment';
import { Injectable } from '@angular/core';
import { Observable, of, Subject, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { LabReport } from '../Models/labReport';

@Injectable({
  providedIn: 'root'
})
export class LabReportService {

  constructor(
    private http: HttpClient
  ) { }

  private baseURL = env.api_url + "GetLabReport/";
  private getAllURL = env.api_url + "GetLabReports";
  private postURL = env.api_url + "PostLabReport";
  private putURL = env.api_url + "PutLabReport";
  private deleteURL = env.api_url + "DeleteLabReport";
  private getLocationsURL = env.api_url + "locations";
  private getUsersURL = env.api_url + "users";

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  get_all_users(): Observable<any> {
    return this.http.get<LabReport[]>(this.getUsersURL).pipe(
      catchError(this.handleError)
    )
  }

  get_all_locations(): Observable<any> {
    return this.http.get<LabReport[]>(this.getLocationsURL).pipe(
      catchError(this.handleError)
    )
  }

  get_all_reports(): Observable<LabReport[]> {
    return this.http.get<LabReport[]>(this.getAllURL).pipe(
      catchError(this.handleError)
    )
  }

  get_report(id: number): Observable<LabReport> {
    const url = `${this.baseURL}/${id}`;
    return this.http.get<LabReport>(url).pipe(
      catchError(this.handleError)
    );
  }

  update_report(id: number, report: any): Observable<any> {
    return this.http.put(`${this.putURL}/${id}`, report, this.httpOptions).pipe(
      catchError(this.handleError)
    )
  }

  save_report(report: any): Observable<any> {
    return this.http.post(this.postURL, report, this.httpOptions).pipe(
      catchError(this.handleError)
    )
  }

  delete_report(id: number): Observable<LabReport> {
    const url = `${this.deleteURL}/${id}`;
    return this.http.delete<LabReport>(url, this.httpOptions).pipe(
      catchError(this.handleError)
    )
  }

  search_by_name(term: string): Observable<LabReport> {
    return of();
  }

  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      console.error('An error occurred:', error.error.message);
    } else {
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    return throwError( 'Something bad happened; please try again later.');
  };
}
