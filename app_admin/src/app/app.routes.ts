import { Routes } from '@angular/router';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { AddTripComponent } from './components/add-trip/add-trip.component';
import { EditTripComponent } from './components/edit-trip/edit-trip.component';

export const routes: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'trips', component: TripListComponent },
  { path: 'trips/new', component: AddTripComponent },
  { path: 'trips/:code/edit', component: EditTripComponent },
  { path: '**', redirectTo: 'trips' }
];
