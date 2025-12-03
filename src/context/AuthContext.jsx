import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  // sauvegarde dans localStorage
  useEffect(() => {
    if (auth) {
      localStorage.setItem("auth", JSON.stringify(auth));
    } else {
      localStorage.removeItem("auth");
    }
  }, [auth]);

  const login = (data) => {
    setAuth(data);
  };

  const logout = () => {
    //Rétirer tab et activeTab de localStorage lors de la déconnexion
    localStorage.removeItem("tabs");
    localStorage.removeItem("activeTab");
    setAuth(null);
  };

  const hasPermission = (permission) => {
    if (!auth) return false;

    const userPermissions = auth.user.permissions || [];

    // admin → accès complet
    if (auth.user.role === "admin") return true;

    return userPermissions.includes(permission);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

// hook d'utilisation
export const useAuth = () => useContext(AuthContext);
