import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Doctor {
  doctorId: number;
  name: string;
  specialization: string;
}

export interface Slot {
  slotId: number;
  time: string;
  available: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SlotService {

  private selectedDoctor = new BehaviorSubject<Doctor | null>(null);
  selectedDoctor$ = this.selectedDoctor.asObservable();

  private baseUrl = 'http://localhost:8081/api/slots';

  constructor(private http: HttpClient) {}

  /** Store the selected doctor so other components can react */
  setSelectedDoctor(doctor: Doctor) {
    this.selectedDoctor.next(doctor);
  }

  /** Get slots by doctorId from backend */
  getSlotsByDoctorId(doctorId: number) {
    return this.http.get<Slot[]>(`${this.baseUrl}/doctor/${doctorId}`);
  }
}
