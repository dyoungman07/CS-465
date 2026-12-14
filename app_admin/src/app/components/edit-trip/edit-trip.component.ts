import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './edit-trip.component.html'
})
export class EditTripComponent implements OnInit {
  originalCode = '';
  errorMessage = '';
  loading = true;

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private tripService: TripService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.originalCode = this.route.snapshot.paramMap.get('code') || '';

    this.tripService.getTrip(this.originalCode).subscribe({
      next: (trip) => {
        this.trip = trip;
        this.trip.start = new Date(trip.start).toISOString().slice(0, 10);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not find this trip.';
        this.loading = false;
      }
    });
  }

  submit(): void {
    this.trip.code = this.trip.code.trim().toUpperCase();

    this.tripService.updateTrip(this.originalCode, this.trip).subscribe({
      next: () => this.router.navigate(['/trips'], { queryParams: { updated: 'true' } }),
      error: (error) => {
        this.errorMessage = error.error?.message || 'Could not update the trip.';
      }
    });
  }
}
