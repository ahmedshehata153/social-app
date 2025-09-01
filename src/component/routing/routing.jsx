import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

import ProtectedRoutes from "../../pages/guard/postsprotectedroutes";
import AuthProtectedRoutes from "../../pages/guard/authprotectedroutes";
import ChangePassword from "../changepassword/changepassword";
const Layout = lazy(() => import("../layout/layout"));
const Posts = lazy(() => import("../../pages/posts/posts"));
const Register = lazy(() => import("../../pages/auth/register/register"));
const Login = lazy(() => import("../../pages/auth/login/login"));
const NotFound = lazy(() => import("../../pages/notfound/notfound"));
const Details = lazy(() => import("../posts/details"));
const Profile = lazy(() => import("../../pages/auth/profile/profile"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading.........</div>}>
        <Layout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/posts",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/profile/changepassword",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <ChangePassword />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Profile />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/posts/:details",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Details />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/login",
        element: (
          <AuthProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Login />
            </Suspense>
          </AuthProtectedRoutes>
        ),
      },
      {
        path: "/register",
        element: (
          <AuthProtectedRoutes>
            <Suspense fallback={<div>Loading.........</div>}>
              <Register />
            </Suspense>
          </AuthProtectedRoutes>
        ),
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<div>Loading.........</div>}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);
