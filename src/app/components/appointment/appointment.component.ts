import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../../services/appointment.service';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  appointments: any[] = [];      // Existing appointments
  doctors: any[] = [];           // List of doctors
  slots: any[] = [];             // Slots of selected doctor
  selectedDoctor: any = null;
  selectedSlot: any = null;

  loading: boolean = true;
  error: string = '';
  successMsg: string = '';
  errorMsg: string = '';

  constructor(
    private appointmentService: AppointmentService,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
    this.loadDoctors();
  }

  // Load appointments for logged-in patient
  loadAppointments() {
    const storedPatient = localStorage.getItem('patient');
    if (!storedPatient) {
      this.error = 'No patient data found. Please login.';
      this.loading = false;
      return;
    }

    const patientData = JSON.parse(storedPatient);
    this.appointmentService.getAppointmentsByPatientId(patientData.patientId).subscribe({
      next: (res) => {
        this.appointments = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching appointments:', err);
        this.error = 'Failed to load appointments.';
        this.loading = false;
      }
    });
  }

  // Load list of doctors for booking
  loadDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (res) => this.doctors = res,
      error: (err) => console.error('Error fetching doctors:', err)
    });
  }

  // When a doctor is selected, load their available slots
  onDoctorSelect(doctor: any) {
    this.selectedDoctor = doctor;
    this.selectedSlot = null;
    this.slots = doctor.slots || [];
  }

  // Book a new appointment
  bookAppointment() {
    this.successMsg = '';
    this.errorMsg = '';

    const storedPatient = localStorage.getItem('patient');
    if (!storedPatient) {
      this.errorMsg = 'Please login first.';
      return;
    }

    if (!this.selectedDoctor || !this.selectedSlot) {
      this.errorMsg = 'Please select a doctor and a slot.';
      return;
    }

    const patientData = JSON.parse(storedPatient);

    const appointment = {
      doctor: this.selectedDoctor,
      patient: patientData,
      slot: this.selectedSlot,
      status: 'Booked',
      description: 'New appointment',
      diseaseDetail: ''
    };

    this.appointmentService.addAppointment(appointment as any).subscribe({
      next: (res) => {
        this.successMsg = 'Appointment booked successfully!';
        this.loadAppointments(); // Refresh the list
      },
      error: (err) => {
        console.error('Error booking appointment:', err);
        this.errorMsg = 'Failed to book appointment.';
      }
    });
  }
}
