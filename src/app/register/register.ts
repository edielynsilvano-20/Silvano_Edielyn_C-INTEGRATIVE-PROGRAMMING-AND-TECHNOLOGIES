import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  username = '';
  password = '';

  constructor(private router: Router) {}

  register() {
    if (!this.username || !this.password) {
      alert('Please fill all fields');
      return;
    }

    const user = {
      username: this.username,
      password: this.password
    };

    localStorage.setItem('user', JSON.stringify(user));
    alert('Registered successfully ✅');

    this.router.navigate(['/']);
  }

  goLogin() {
    this.router.navigate(['/']);
  }
}