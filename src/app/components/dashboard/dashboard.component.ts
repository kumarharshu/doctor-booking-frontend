import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  patient: any = {};
  doctors: any[] = [];
  loadingPatient: boolean = true;
  loadingDoctors: boolean = true;
  error: string = '';

  constructor(
    private patientService: PatientService,
    private doctorService: DoctorService
  ) { }

  ngOnInit(): void {
    this.loadPatient();
    this.loadDoctors();
  }

  loadPatient() {
    const storedPatient = localStorage.getItem('patient');
    if (storedPatient) {
      const patientData = JSON.parse(storedPatient);
      this.patientService.getPatientById(patientData.patientId).subscribe({
        next: (res) => {
          this.patient = res;
          this.loadingPatient = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load patient details';
          this.loadingPatient = false;
        }
      });
    } else {
      this.error = 'No patient logged in';
      this.loadingPatient = false;
    }
  }

  loadDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (res) => {
        this.doctors = res;
        this.loadingDoctors = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load doctors';
        this.loadingDoctors = false;
      }
    });
  }
}
