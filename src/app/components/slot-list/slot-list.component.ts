import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';
import { SlotService } from '../../services/slot.service';
import { forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-slot-list',
  templateUrl: './slot-list.component.html',
  styleUrls: ['./slot-list.component.css']
})
export class SlotListComponent implements OnInit {

  doctorsWithSlots: any[] = [];   // Doctors and their slots
  loading: boolean = true;
  error: string = '';

  constructor(
    private doctorService: DoctorService,
    private slotService: SlotService
  ) { }

  ngOnInit(): void {
    this.loadDoctorsWithSlots();
  }

  loadDoctorsWithSlots() {
    this.doctorService.getAllDoctors().subscribe({
      next: (doctors: any[]) => {
        // Map each doctor to an observable of their slots
        const doctorSlots$ = doctors.map((doc: any) =>
          this.slotService.getSlotsByDoctorId(doc.doctorId).pipe(
            map((slots: any[]) => ({
              ...doc,
              slots: slots.slice(0, 3).map(slot => ({
                ...slot,
                date: this.getRandomDate(),  // Add random date
                status: Math.random() > 0.5 ? 'Available' : 'Booked' // Random status
              }))
            }))
          )
        );

        forkJoin(doctorSlots$).subscribe({
          next: (results: any[]) => {
            this.doctorsWithSlots = results;
            this.loading = false;
          },
          error: (err) => {
            console.error('Error fetching slots:', err);
            this.error = 'Failed to load slots.';
            this.loading = false;
          }
        });
      },
      error: (err) => {
        console.error('Error fetching doctors:', err);
        this.error = 'Failed to load doctors.';
        this.loading = false;
      }
    });
  }

  // Generate random date within the next 7 days
  private getRandomDate(): string {
    const today = new Date();
    const randomDays = Math.floor(Math.random() * 7) + 1;
    const randomDate = new Date(today);
    randomDate.setDate(today.getDate() + randomDays);

    return randomDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }
}
