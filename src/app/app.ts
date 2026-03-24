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
 searchText = '';
 editIndex: number | null = null;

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

if (this.editIndex !== null) {

  this.users[this.editIndex] = newUser;
  this.message = "User updated";
  this.editIndex = null;

} else {

  this.users.push(newUser);
  this.message = "Registration successful";

}

localStorage.setItem('users', JSON.stringify(this.users));

this.studentId = '';
this.phone = '';
this.email = '';
this.username = '';
this.password = '';
this.submitted = false;

}

editUser(index:number){

const user = this.users[index];

this.studentId = user.studentId;
this.phone = user.phone;
this.email = user.email;
this.username = user.username;
this.password = user.password;
this.role = user.role;

this.editIndex = index;

}

deleteUser(index:number){

this.users.splice(index,1);

localStorage.setItem('users', JSON.stringify(this.users));

this.message = "User deleted";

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

  filteredUsers(){

if(!this.searchText){
return this.users;
}

return this.users.filter(user =>
user.username.toLowerCase().includes(this.searchText.toLowerCase())
);

}

}

