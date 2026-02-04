import { Navigate, Outlet } from "react-router-dom";
import type { JSX } from "react";
import { Register } from "../pages/auth/register/Register";
import { Login } from "../pages/auth/login/Login";
import { CinemaLayout } from "../pages/CinemaLayout";
import { Home } from "../pages/menu/Home"; // Ներմուծում ենք Home էջը
import { AddMovie } from "../pages/admin/add-movie";
import { Admin } from "../pages/admin/Admin";
import { Movie } from "../pages/menu/movie/Movie";
import MovieList from "../pages/admin/MovieList";
import { NotFound } from "../pages/404/NotFound";

const ProtectedRoute = () => {
  const token = localStorage.getItem("accessToken");
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

const PublicRoute = () => {
  const token = localStorage.getItem("accessToken");
  return !token ? <Outlet /> : <Navigate to="/" replace />;
};

export type AppRoute =
  | { path: string; index?: never; element: JSX.Element; children?: AppRoute[] }
  | { index: true; path?: never; element: JSX.Element; children?: AppRoute[] }
  | {
      path?: never;
      index?: never;
      element: JSX.Element;
      children?: AppRoute[];
    };
export const routes: AppRoute[] = [
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <CinemaLayout />,
        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "movie/:id",
            element: <Movie />,
          },
          {
            path: "movies",
            element: <div className="text-white p-10">Movies Page</div>,
          },
          {
            path: "admin", // Հանիր "/" նշանը այստեղից
            element: <Admin />,
            children: [
              {
                index: true, // Սա կլինի /admin հասցեն
                element: <Navigate to="list" replace />, // Ավտոմատ տար list
              },
              {
                path: "add-movie", // /admin/add-movie
                element: <AddMovie />,
              },
              {
                path: "list", // /admin/list
                element: <MovieList />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
