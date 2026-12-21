import { Routes } from '@angular/router';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { AddTripComponent } from './components/add-trip/add-trip.component';
import { EditTripComponent } from './components/edit-trip/edit-trip.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'trips', component: TripListComponent },
  { path: 'trips/new', component: AddTripComponent, canActivate: [authGuard] },
  { path: 'trips/:code/edit', component: EditTripComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'trips' }
];
