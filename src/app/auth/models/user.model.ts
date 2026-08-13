export interface User {
  id: string;
  username: string;
  name:string;
  token: string; // In real apps, you store a security token
}

export interface AuthState {
  user: User | null;      // null = not logged in
  isAuthenticated: boolean;
  error: string | null;   // To show login failed messages
  loading: boolean;       // To show a spinner while logging in
}