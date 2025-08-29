import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-details',
  templateUrl: './patient-details.component.html',
  styleUrls: ['./patient-details.component.css']
})
export class PatientDetailsComponent implements OnInit {

  patient: any = {};         // Stores patient details
  loading: boolean = true;   // Show loading spinner
  error: string = '';        // Store error messages

  constructor(private patientService: PatientService) { }

  ngOnInit(): void {
    this.loadPatient();
  }

  loadPatient() {
    // Get patient info from localStorage (after login)
    const storedPatient = localStorage.getItem('patient');

    if (storedPatient) {
      const patientData = JSON.parse(storedPatient);

      this.patientService.getPatientById(patientData.patientId).subscribe({
        next: (res) => {
          this.patient = res;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error fetching patient:', err);
          this.error = 'Failed to load patient details.';
          this.loading = false;
        }
      });
    } else {
      this.error = 'No patient data found. Please login.';
      this.loading = false;
    }
  }
}
