import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FindDoctorComponent } from './components/find-doctor/find-doctor.component';

@NgModule({
  declarations: [FindDoctorComponent],
  imports: [BrowserModule, ReactiveFormsModule, HttpClientModule],
  bootstrap: [FindDoctorComponent]
})
export class AppModule {}