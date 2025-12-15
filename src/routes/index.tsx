import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "@/pages/login/login";
import TodoList from "@/pages/todolist/todolist";
import { NoRequiredAuth, RequireAuth } from "@/Guard/auth.guard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/todolist" replace />,
  },
  {
    path: "/login",
    element: (
      <NoRequiredAuth>
        <Login />
      </NoRequiredAuth>
    ),
  },
  {
    path: "/todolist",
    element: (
      <RequireAuth>
        <TodoList />
      </RequireAuth>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

export default router;
