import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { AuthResponse } from '../models/auth-response';

@Injectable({ providedIn: 'root' })
export class TripService {
  private apiUrl = '/api';
  private tripsUrl = `${this.apiUrl}/trips`;

  constructor(private http: HttpClient) {}

  // Log in to the admin application.
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password });
  }

  // GET all trips.
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.tripsUrl);
  }

  // GET one trip.
  getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.tripsUrl}/${code}`);
  }

  // POST a new trip.
  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.tripsUrl, trip);
  }

  // PUT changes to a trip.
  updateTrip(code: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(`${this.tripsUrl}/${code}`, trip);
  }

  // DELETE a trip.
  deleteTrip(code: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.tripsUrl}/${code}`);
  }
}
