import { Component } from '@angular/core';
import { MenusTableComponent } from '../menus-table/menus-table.component';
import { ChefTableComponent } from '../chef-table/chef-table.component';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { ReservationsTableComponent } from '../reservations-table/reservations-table.component';

@Component({
  selector: 'app-admin',
  imports: [MenusTableComponent,ChefTableComponent, TitleCasePipe, DatePipe, ReservationsTableComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
 title = 'admin dashboard';
 date: Date = new Date();
}
