import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReservationService } from '../../services/reservation.service';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-reservation',
  imports: [ReactiveFormsModule],
  templateUrl: './add-reservation.component.html',
  styleUrl: './add-reservation.component.css'
})
export class AddReservationComponent {
  addReservForm!: FormGroup
  user: any
  constructor(private formBuilder: FormBuilder, private rService: ReservationService, private router: Router) { }
  ngOnInit() {
    this.addReservForm = this.formBuilder.group({
      date: ["", [Validators.required]],
      time: ["", [Validators.required]],
      nbPersonne: ["", [Validators.required]],
      desc: [""],
    })
  }
  addResrv() {
    console.log(this.addReservForm.value);
    const dateValue = this.addReservForm.value.date;
    const timeValue = this.addReservForm.value.time;
    const [hour, minute] = timeValue.split(':').map(Number);
    const date = new Date(dateValue);
    date.setHours(hour, minute, 0, 0);
    let token = sessionStorage.getItem('token');
    if (token) {
      this.user = jwtDecode(token);
    }
    const reservationData = {
      dateTime: date.getTime(),
      nbPersonne: this.addReservForm.value.nbPersonne,
      desc: this.addReservForm.value.desc,
      userId: this.user.user._id
    };
    console.log(reservationData);
    this.rService.addReservation(reservationData).subscribe(
      (data) => {
        console.log("response : ", data);
        this.router.navigate(['/reservationTable']);
      }
    )
  }
}
