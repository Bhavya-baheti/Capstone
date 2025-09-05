import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private router = inject(Router);

  logout() {
    // For now, just navigate back to login
    // Later we'll add proper logout logic with token clearing
    this.router.navigateByUrl('/login');
  }
}
