import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUserId = localStorage.getItem('userId');
    const storedName = localStorage.getItem('name');
    const storedUsername = localStorage.getItem('username');

    if (storedToken && storedUserId) {
      setToken(storedToken);
      setUser({
        id: parseInt(storedUserId),
        name: storedName,
        username: storedUsername
      });
    }
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    localStorage.setItem('token', authToken);
    localStorage.setItem('userId', userData.id);
    localStorage.setItem('name', userData.name);
    localStorage.setItem('username', userData.username);
    
    setToken(authToken);
    setUser(userData);
  };

  const logout = () => {
    // Remove only auth-related keys to avoid wiping user preferences
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('name');
    localStorage.removeItem('username');
    // Reset owner view to 'all' after sign out
    localStorage.setItem('galleryOwnerView', 'all');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
