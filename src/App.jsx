import { useState } from "react";
import "./App.css";

import Layout from "./Components/Layout/Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home/Home";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";

import Notfound from "./Components/Notfound/Notfound";
import Logout from "./Components/Logout/Logout";
import ProtectedRoutes from "./Components/ProtectedRoutes/ProtectedRoutes";
import ProtectedAuth from "./Components/ProtectedAuth/ProtectedAuth";
import PostDetails from "./Components/PostDetails/PostDetails";
import UserPosts from "./Components/UserPosts/UserPosts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },

        {
          path: "home",
          element: (
            <ProtectedRoutes>
              <Home />
            </ProtectedRoutes>
          ),
        },
        {
          path: "userpost",
          element: (
            <ProtectedRoutes>
              {" "}
              <UserPosts />
            </ProtectedRoutes>
          ),
        },

        {
          path: "login",
          element: (
            <ProtectedAuth>
              <Login />
            </ProtectedAuth>
          ),
        },
        {
          path: "register",
          element: (
            <ProtectedAuth>
              <Register />
            </ProtectedAuth>
          ),
        },
        {
          path: "postdetails/:id",
          element: (
            <ProtectedRoutes>
              <PostDetails />
            </ProtectedRoutes>
          ),
        },

        { path: "logout", element: <Logout /> },
        { path: "*", element: <Notfound /> },
      ],
    },
  ]);
const queryClient = new QueryClient();
  return (
    <>
  
<QueryClientProvider client={queryClient}>
    <RouterProvider router={routes} />
     <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
      
    </>
  );
}

export default App;
