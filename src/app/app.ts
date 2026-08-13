import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for [(ngModel)]
import { Store } from '@ngrx/store';
import { login, logout } from './auth/actions/auth.actions';
import { selectIsAuthenticated, selectUser, selectError, selectLoading } from './auth/selectors/auth.selectors';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',  // Links to external HTML
  styleUrls: ['./app.scss']   // Links to external SCSS
})
export class App {
  private store = inject(Store);

  // Form Inputs
  username = '';
  password = '';

  // Selectors (Data from Store)
  isAuthenticated$ = this.store.select(selectIsAuthenticated);
  user$ = this.store.select(selectUser);
  error$ = this.store.select(selectError);
  loading$ = this.store.select(selectLoading);

  onLogin() {
    this.store.dispatch(login({ username: this.username, password: this.password }));
  }

  onLogout() {
    this.store.dispatch(logout());
    this.username = '';
    this.password = '';
  }
}