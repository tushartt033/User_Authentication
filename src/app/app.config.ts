// import { ApplicationConfig } from '@angular/core';
// import { provideStore } from '@ngrx/store';
// import { provideEffects } from '@ngrx/effects';

// import { authReducer } from './auth/reducers/auth.reducer';
// import { AuthEffects } from './auth/effects/auth.effects';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     // 1. Register the Store (Feature Name: 'auth')
//     provideStore({ auth: authReducer }), 
    
//     // 2. Register the Effects
//     provideEffects([AuthEffects])      
//   ]
// };

import { ApplicationConfig } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideHttpClient } from '@angular/common/http'; // <-- Import this

import { authReducer } from './auth/reducers/auth.reducer';
import { AuthEffects } from './auth/effects/auth.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideStore({ auth: authReducer }),
    provideEffects([AuthEffects]),
    provideHttpClient() // <-- Add this provider
  ]
};