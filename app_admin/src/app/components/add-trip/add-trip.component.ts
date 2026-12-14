import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip.service';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './add-trip.component.html'
})
export class AddTripComponent {
  errorMessage = '';

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: 'reef1.jpg',
    description: ''
  };

  constructor(private tripService: TripService, private router: Router) {}

  submit(): void {
    this.trip.code = this.trip.code.trim().toUpperCase();

    this.tripService.addTrip(this.trip).subscribe({
      next: () => this.router.navigate(['/trips'], { queryParams: { added: 'true' } }),
      error: (error) => {
        this.errorMessage = error.error?.message || 'Could not add the trip. Check that the trip code is not already used.';
      }
    });
  }
}
