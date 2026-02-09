import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
   url: any = "http://localhost:3000/reservations";
  constructor(private httpClient: HttpClient) { }
  getAllReservations() {
    return this.httpClient.get<{ reservations: any }>(this.url)
  }
  getReservationById(id: any) {
    return this.httpClient.get<{ foundReservation: any, msg: string }>(this.url + '/' + id)
  }
  addReservation(obj: any) {
    return this.httpClient.post<{ msg: string }>(this.url, obj)
  }
  deleteReservationById(id: any) {
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.url + '/' + id)
  }
  editReservation(obj: any) {
    return this.httpClient.put<{ msg: string, isUpdated: boolean }>(this.url, obj)
  }
}
