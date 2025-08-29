import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { PatientDetailsComponent } from './components/patient-details/patient-details.component';
import { AppointmentComponent } from './components/appointment/appointment.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },   // Default -> Login
  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'profile', component: PatientDetailsComponent },
      { path: 'doctors', component: DoctorListComponent },
      { path: 'appointments', component: AppointmentComponent },
      { path: '', redirectTo: 'profile', pathMatch: 'full' } // Default inside dashboard
    ]
  },

  { path: '**', redirectTo: '/login' } // Wildcard fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
