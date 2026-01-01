import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from local storage
  useEffect(() => {
    const savedUser = localStorage.getItem("dualmart-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Mock Database access
  const getUsers = () => {
    const users = localStorage.getItem("dualmart-users");
    return users ? JSON.parse(users) : [];
  };

  const login = (email, password, role) => {
    // 1. Check if user exists in our "Mock DB"
    const users = getUsers();
    const foundUser = users.find((u) => u.email === email && u.role === role);

    if (foundUser) {
      if (foundUser.password === password) {
        setUser(foundUser);
        localStorage.setItem("dualmart-user", JSON.stringify(foundUser));
        return { success: true };
      } else {
        return { success: false, message: "Incorrect password" };
      }
    }

    // 2. If not found
    return { success: false, message: "User not found. Please register first." };
  };

  const signup = (userData) => {
    // userData = { name, email, password, role, ... }
    const users = getUsers();
    
    // Check duplication
    if (users.find(u => u.email === userData.email)) {
       return { success: false, message: "Email already exists" };
    }

    const newUsers = [...users, userData];
    localStorage.setItem("dualmart-users", JSON.stringify(newUsers));
    
    // Auto Login after signup
    setUser(userData);
    localStorage.setItem("dualmart-user", JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("dualmart-user");
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
