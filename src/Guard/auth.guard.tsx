import { Navigate } from "react-router-dom";
import { useAuth } from "@/authStores/auth.store";

interface IProps {
  children: React.ReactElement;
}

export const RequireAuth = ({ children }: IProps) => {
  const accessToken = useAuth((s) => s.accessToken);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export const NoRequiredAuth = ({ children }: IProps) => {
  const accessToken = useAuth((s) => s.accessToken);

  if (accessToken) {
    return <Navigate to="/todolist" replace />;
  }

  return children;
};
