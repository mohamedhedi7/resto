import { DatePipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ReservationService } from '../../services/reservation.service';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-reservations-table',
  imports: [NgFor, DatePipe, NgIf],
  templateUrl: './reservations-table.component.html',
  styleUrl: './reservations-table.component.css'
})
export class ReservationsTableComponent {
  allReservations: any = []
  constructor(private rService: ReservationService, private userService: UserService, private router: Router) { }
  ngOnInit(): void {
    this.rService.getAllReservations().subscribe(
      (data) => {
        console.log("all reserv", data);
        this.allReservations = data.reservations;
      }
    )
  }
  goToEdit(id: any) {
    this.router.navigate(['editReservation/' + id]);
  }
  deleteReservation(id: any) {
    this.rService.deleteReservationById(id).subscribe(
      (data) => {
        console.log("response : ", data);
        if (data.isDeleted) {
          this.rService.getAllReservations().subscribe(
            (result) => {
              console.log("response : ", result);
              this.allReservations = result.reservations;
            }
          )
        }
      }
    )
  }
}
