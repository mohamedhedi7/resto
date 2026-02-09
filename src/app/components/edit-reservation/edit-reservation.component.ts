import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReservationService } from '../../services/reservation.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-reservation',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-reservation.component.html',
  styleUrl: './edit-reservation.component.css'
})
export class EditReservationComponent {
  editForm!: FormGroup;
  id!: string;

  constructor(
    private formBuilder: FormBuilder,
    private rService: ReservationService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    // 1️⃣ Create empty form
    this.editForm = this.formBuilder.group({
      nbPersonne: [''],
      date: [''],
      time: [''],
      desc: ['']
    });

    // 2️⃣ Get ID
    this.id = this.activatedRoute.snapshot.params['id'];

    // 3️⃣ Load reservation
    this.rService.getReservationById(this.id).subscribe((res) => {
      const reservation = res.foundReservation;

      // 4️⃣ Fill the form
      const dateObj = new Date(reservation.dateTime);

      this.editForm.patchValue({
        nbPersonne: reservation.nbPersonne,
        date: dateObj.toISOString().split('T')[0], // yyyy-MM-dd
        time: dateObj.toTimeString().slice(0, 5),  // HH:mm
        desc: reservation.desc
      });
    });
  }

  editResrv() {
    console.log(this.editForm.value);
  }


  // other component properties and methods...
}
