import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';

interface Slot {
  slotId: number;
  time: string;
}

interface Doctor {
  doctorId: number;
  name: string;
  specialization: string;
  slots: Slot[];
}

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {

  doctors: Doctor[] = [];
  loading = true;
  error = '';

  selectedDoctor: Doctor | null = null; // store clicked doctor

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.doctorService.getAllDoctors().subscribe({
      next: (res: Doctor[]) => {
        this.doctors = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching doctors:', err);
        this.error = '⚠️ Failed to load doctors. Please try again.';
        this.loading = false;
      }
    });
  }

  onSelectDoctor(doctor: Doctor): void {
    this.selectedDoctor = doctor;
  }
}
