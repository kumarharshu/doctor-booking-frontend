import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  // ✅ Using port 8081 since your backend runs there
  private baseUrl = 'http://localhost:8081/api/doctors';

  constructor(private http: HttpClient) { }

  // Get all doctors
  getAllDoctors(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  // Get a single doctor by ID
  getDoctorById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  // ✅ Get slots for a doctor by doctorId
  getSlotsByDoctorId(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${id}/slots`);
  }
}
