import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip.service';
import { AuthenticationService } from '../../services/authentication.service';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, TripCardComponent],
  templateUrl: './trip-list.component.html'
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  errorMessage = '';
  successMessage = '';
  loading = true;

  constructor(
    private tripService: TripService,
    private router: Router,
    private route: ActivatedRoute,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      if (params.get('added') === 'true') {
        this.successMessage = 'Trip added successfully.';
      }
      if (params.get('updated') === 'true') {
        this.successMessage = 'Trip updated successfully.';
      }
    });

    this.loadTrips();
  }

  isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  loadTrips(): void {
    this.loading = true;
    this.errorMessage = '';

    this.tripService.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load trips. Make sure the Express server and MongoDB are running.';
        this.loading = false;
      }
    });
  }

  editTrip(code: string): void {
    this.router.navigate(['/trips', code, 'edit']);
  }

  deleteTrip(code: string): void {
    const trip = this.trips.find((item) => item.code === code);
    const name = trip ? trip.name : code;

    if (!confirm('Delete ' + name + '?')) {
      return;
    }

    this.tripService.deleteTrip(code).subscribe({
      next: () => {
        this.trips = this.trips.filter((item) => item.code !== code);
        this.successMessage = 'Trip deleted successfully.';
      },
      error: () => {
        this.errorMessage = 'Could not delete the trip.';
      }
    });
  }
}
