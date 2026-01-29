import type { JSX } from 'react';
import { Register } from '../pages/auth/register/Register';
import { Login } from '../pages/auth/login/Login';
import { CinemaLayout } from '../pages/CinemaLayout';


export interface AppRoute {
  path: string;
  element: JSX.Element;
  isProtected?: boolean;
  children?: AppRoute[];
}


export const routes: AppRoute[] = [
  { path: "/", element: <Login />, isProtected: false },
  { path: "/register", element: <Register />, isProtected: false },
  { 
  path: "/cinema", 
  element: <CinemaLayout />, 
  children: []
}
];