import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import { AuthService } from '../services/auth';
import * as AuthActions from '../actions/auth.actions';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ username, password }) =>
        this.authService.login(username, password).pipe(
          // If successful, dispatch Success action
          map((user) => AuthActions.loginSuccess({ user })),
          // If failed, dispatch Failure action
          catchError((error) =>
            of(AuthActions.loginFailure({ error: error.message }))
          )
        )
      )
    )
  );

  // Optional: A logger effect to see actions in the browser console
  logActions$ = createEffect(() =>
    this.actions$.pipe(
      tap((action) => console.log('Action Dispatched:', action))
    ),
    { dispatch: false }
  );
}