import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  studentId = '';
  phone = '';
  email = '';
  username = '';
  password = '';
  role = 'Student';

  loginEmail = '';
  loginPassword = '';

  message = '';
  submitted = false; 

  users: any[] = [];

  ngOnInit() {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    }
  }

  register() {
    
    this.submitted = true;

    
    if (!this.studentId || !this.phone || !this.email || !this.username || !this.password) {
      this.message = "Please fill in all required fields.";
      return;
    }

    const newUser = {
      studentId: this.studentId,
      phone: this.phone,
      email: this.email,
      username: this.username,
      password: this.password,
      role: this.role
    };

    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));

    this.message = "Registration successful";

    
    this.studentId = '';
    this.phone = '';
    this.email = '';
    this.username = '';
    this.password = '';
    this.submitted = false; 
  }

  login() {
    const found = this.users.find(
      u => u.email === this.loginEmail && u.password === this.loginPassword
    );

    if (found) {
      alert("Login Successful! Welcome " + found.username);
    } else {
      alert("Invalid login");
    }
  }

}