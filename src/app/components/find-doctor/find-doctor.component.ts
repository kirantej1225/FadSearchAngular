import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor';

@Component({
  selector: 'app-find-doctor',
  templateUrl: './find-doctor.component.html',
  styleUrls: ['./find-doctor.component.scss']
})
export class FindDoctorComponent implements OnInit {
  selectSpecialty(s: string) {
    this.form.get('specialty')?.setValue(s);
    this.showAutocomplete = false;
  }
  showPopup = false;
  selectedDoctor: Doctor | null = null;
  selectedDoctorIndex: number = 0;
  openDoctorPopup(d: Doctor, i: number) {
    this.selectedDoctor = d;
    this.selectedDoctorIndex = i;
    this.showPopup = true;
  }

  closeDoctorPopup() {
    this.showPopup = false;
    this.selectedDoctor = null;
  }

  getDoctorImg(i: number): string {
    const imgs = [
      'https://randomuser.me/api/portraits/med/men/1.jpg',
      'https://randomuser.me/api/portraits/med/women/2.jpg',
      'https://randomuser.me/api/portraits/med/men/3.jpg',
      'https://randomuser.me/api/portraits/med/women/4.jpg',
      'https://randomuser.me/api/portraits/med/men/5.jpg',
      'https://randomuser.me/api/portraits/med/women/6.jpg'
    ];
    return imgs[i % imgs.length];
  }
  showAutocomplete: boolean = false;
  filteredSpecialties: string[] = [];
  specialtyList: string[] = [
    'Cardiology', 'Dermatology', 'Endocrinology', 'Gastroenterology', 'Neurology',
    'Oncology', 'Ophthalmology', 'Orthopedics', 'Pediatrics', 'Psychiatry',
    'Radiology', 'Urology', 'General Practice', 'Family Medicine', 'Internal Medicine'
  ];
  form!: FormGroup;
  doctors: Doctor[] = [];
  plans: string[] = [];
  zipCodes: string[] = [];
  loading = false;
  errorMsg: string | null = null;

  constructor(private fb: FormBuilder, private svc: DoctorService) {}

  ngOnInit(): void {
    // build form
    this.form = this.fb.group({
      specialty: ['', Validators.required],
      plan: ['', Validators.required],
      zipcode: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
    });

    // load dropdown options
    this.svc.getPlans().subscribe(plans => this.plans = plans);
    this.svc.getZipCodes().subscribe(zips => this.zipCodes = zips);

    // Autocomplete: listen for specialty input changes
    this.form.get('specialty')?.valueChanges.subscribe(value => {
      if (value && value.length > 0) {
        const val = value.toLowerCase();
        this.filteredSpecialties = this.specialtyList.filter(s => s.toLowerCase().includes(val));
        this.showAutocomplete = this.filteredSpecialties.length > 0;
      } else {
        this.filteredSpecialties = [];
        this.showAutocomplete = false;
      }
    });
  }

  hideAutocomplete() {
    setTimeout(() => {
      this.showAutocomplete = false;
    }, 200);
  }

  search(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMsg = null;
    this.doctors = [];

    const { specialty, plan, zipcode } = this.form.value;
    this.svc.searchDoctors(specialty, plan, zipcode).subscribe({
      next: docs => {
        this.doctors = docs;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Unable to load doctors.';
        this.loading = false;
      }
    });
  }
}
