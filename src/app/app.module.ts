import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';       // ✅ For ngModel
import { HttpClientModule } from '@angular/common/http'; // ✅ For backend calls

// Components
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { SlotListComponent } from './components/slot-list/slot-list.component';
import { PatientDetailsComponent } from './components/patient-details/patient-details.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    DoctorListComponent,
    SlotListComponent,
    PatientDetailsComponent,
    AppointmentComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,        // ✅ Enables ngModel
    HttpClientModule    // ✅ Enables HttpClient for API calls
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
