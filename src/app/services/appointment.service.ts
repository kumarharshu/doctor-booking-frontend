import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface for Appointment (optional but recommended)
export interface Appointment {
  appointmentId?: number;
  status: string;
  description: string;
  diseaseDetail: string;
  patientId: number;
  doctorId: number;
  slotId: number;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  // Base URL for backend API
  private baseUrl = 'http://localhost:8081/api/appointments';

  constructor(private http: HttpClient) { }

  // Get all appointments for a patient
  getAppointmentsByPatientId(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/patient/${patientId}`);
  }

  // Get a specific appointment by ID
  getAppointmentById(appointmentId: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.baseUrl}/${appointmentId}`);
  }

  // Book a new appointment
  addAppointment(appointmentData: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.baseUrl, appointmentData);
  }

  // Update an existing appointment (optional)
  updateAppointment(appointmentId: number, data: Appointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.baseUrl}/${appointmentId}`, data);
  }
}
