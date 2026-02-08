import { createBrowserRouter } from "react-router-dom";
import Login from "./auth/Login";
import App from "./app/App";
import RequireAuth from "./app/RequireAuth";
import CrudPage from "./crud/CrudPage";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    path: "/",
    element: (
      <RequireAuth>
        <App />
      </RequireAuth>
    ),
    children: [{ index: true, element: <CrudPage /> }],
  },
]);
