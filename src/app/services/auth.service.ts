import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users: any[] = [];

  register(user: any) {
    this.users.push(user);
  }

  login(email: string, password: string) {
    return this.users.find(
      u => u.email === email && u.password === password
    );
  }

}