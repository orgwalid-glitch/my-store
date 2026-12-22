import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./authContext";
import * as authService from "../services/authService";

function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getCurrentUser);

  const register = useCallback(async (data) => {
    const newUser = await authService.register(data);
    setUser(newUser);
  }, []);

  const login = useCallback(async (data) => {
    const loggedUser = await authService.login(data);
    setUser(loggedUser);
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), register, login, logout }),
    [user, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
