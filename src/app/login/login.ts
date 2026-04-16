import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      alert('No account found. Please register.');
      return;
    }

    const user = JSON.parse(savedUser);

    if (this.username === user.username && this.password === user.password) {
      alert('Login successful ✅');
    } else {
      alert('Invalid username or password ❌');
    }
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}