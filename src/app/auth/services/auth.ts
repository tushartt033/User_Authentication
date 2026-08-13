import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, switchMap, catchError, delay } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/users';

  login(username: string, password: string): Observable<User> {
    // We query the "database" for a user with this specific username and password
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}&password=${password}`).pipe(
      delay(1000), // Keep the delay so you can see the spinner!
      map(users => {
        // json-server returns an array. If it's empty, no user was found.
        if (users.length > 0) {
          return users[0]; // Success! Return the found user
        } else {
          throw new Error('Invalid username or password'); // Throw error if empty
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('user');
  }
}