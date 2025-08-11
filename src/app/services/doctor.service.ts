import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor } from '../models/doctor';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  private base = 'http://localhost:8080/api/doctors';

  constructor(private http: HttpClient) {}

  searchDoctors(
    specialty: string,
    plan: string,
    zipcode: string
  ): Observable<Doctor[]> {
    const params = new HttpParams()
      .set('specialty', specialty)
      .set('plan', plan)
      .set('zipcode', zipcode);
    return this.http.get<Doctor[]>(this.base, { params });
  }

  getPlans(): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/networks`);
  }

  getZipCodes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/zipcodes`);
  }
}
