import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  submit(): void {
    this.errorMessage = '';
    this.loading = true;

    this.authenticationService.login(this.email.trim(), this.password).subscribe({
      next: () => this.router.navigate(['/trips']),
      error: () => {
        this.errorMessage = 'Login failed. Please check your email and password.';
        this.loading = false;
      }
    });
  }
}
