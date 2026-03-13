import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';
  role = 'user';

  constructor(private auth: AuthService, private router: Router) {}

  register() {

    this.auth.register({
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    });

    alert("Account created successfully!");

    this.router.navigate(['/login']);

  }

}