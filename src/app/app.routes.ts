import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ContactComponent } from './components/contact/contact.component';
import { AddChefComponent } from './components/add-chef/add-chef.component';
import { AddMenuComponent } from './components/add-menu/add-menu.component';
import { AdminComponent } from './components/admin/admin.component';
import { ChefsComponent } from './components/chefs/chefs.component';
import { MenusComponent } from './components/menus/menus.component';
import { EditChefComponent } from './components/edit-chef/edit-chef.component';
import { EditMenuComponent } from './components/edit-menu/edit-menu.component';
import { MenuInfoComponent } from './components/menu-info/menu-info.component';
import { ChefInfoComponent } from './components/chef-info/chef-info.component';
import { AddReservationComponent } from './components/add-reservation/add-reservation.component';
import { EditReservationComponent } from './components/edit-reservation/edit-reservation.component';
import { ReservationsTableComponent } from './components/reservations-table/reservations-table.component';
import { ReclamationFormComponent } from './components/reclamation-form/reclamation-form.component';
import { AdminReclamationsComponent } from './components/admin-reclamations/admin-reclamations.component';

export const routes: Routes = [
    {path : "",component: HomeComponent},
    {path : "login",component: LoginComponent},
    {path : "signup",component: SignupComponent},
    {path : "signupAdmin",component: SignupComponent},
    {path : "contact",component: ContactComponent},
    {path : "add-chef",component: AddChefComponent},
    {path : "add-menu",component: AddMenuComponent},
    {path : "add-reservation",component: AddReservationComponent},
    {path : "admin",component: AdminComponent},
    {path : "chefs",component: ChefsComponent},
    {path : "menus",component: MenusComponent},
    {path : "editChef/:id",component: EditChefComponent},
    {path : "editMenu/:id",component: EditMenuComponent},
    {path : "editReservation/:id",component: EditReservationComponent},
    {path : "menuInfo/:id",component: MenuInfoComponent},
    {path : "chefInfo/:id",component: ChefInfoComponent},
    {path : "reservationTable",component: ReservationsTableComponent},
    { path: 'reclamation', component: ReclamationFormComponent },
  { path: 'admin/reclamations', component: AdminReclamationsComponent },
];


