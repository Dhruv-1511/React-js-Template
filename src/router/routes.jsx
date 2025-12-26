import React from "react";
import { Navigate, useRoutes } from "react-router-dom";

// Import your pages here
import TextFieldDemo from "../pages/TextFieldDemo";
import CommonTextDemo from "../pages/CommonTextDemo";
import MaxLayout from "../components/layout/MaxLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";

const routes = (isLoggedIn) => [
  {
    path: "/login",
    element: !isLoggedIn ? <Login /> : <Navigate to="/" />,
  },
  {
    path: "/",
    element: isLoggedIn ? <MaxLayout /> : <Navigate to="/login" />,
    children: [
      {
        element: <Home />,
        path: "/",
        index: true,
      },
      {
        element: <TextFieldDemo />,
        path: "/text-field-demo",
      },
      {
        element: <CommonTextDemo />,
        path: "/common-text-demo",
      },
    ],
  },
];

export default function Routes(props) {
  const { isLoggedIn } = props;
  return useRoutes(routes(isLoggedIn));
}
