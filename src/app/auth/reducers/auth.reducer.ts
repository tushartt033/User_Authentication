import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../models/user.model';
import * as AuthActions from '../actions/auth.actions';

export const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  error: null,
  loading: false
};

export const authReducer = createReducer(
  initialState,

  // 1. Login Triggered: Start loading, clear old errors
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  // 2. Login Success: Store user, stop loading, set authenticated true
  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    loading: false,
    isAuthenticated: true,
    user: user,
    error: null
  })),

  // 3. Login Failure: Stop loading, store error
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    isAuthenticated: false,
    user: null,
    error: error
  })),

  // 4. Logout: Reset everything to initial state
  on(AuthActions.logout, (state) => initialState)
);