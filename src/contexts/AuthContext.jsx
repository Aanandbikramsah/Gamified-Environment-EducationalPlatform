import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'student', 'teacher', 'admin'

  const login = (userData, type) => {
    // Validate role matches user data
    if (userData.role && userData.role !== type) {
      console.error('Role mismatch detected');
      return false;
    }
    
    setUser(userData);
    setUserType(type);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('userType', type);
    localStorage.setItem('loginTime', new Date().toISOString());
    return true;
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem('user');
    localStorage.removeItem('userType');
    localStorage.removeItem('loginTime');
    localStorage.removeItem('userProgress'); // Optional: clear progress on logout
  };

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedType = localStorage.getItem('userType');
    if (savedUser && savedType) {
      try {
        const userData = JSON.parse(savedUser);
        // Validate role consistency
        if (userData.role && userData.role !== savedType) {
          console.error('Role mismatch on load - clearing session');
          setUser(null);
          setUserType(null);
          localStorage.removeItem('user');
          localStorage.removeItem('userType');
          localStorage.removeItem('loginTime');
          return;
        }
        setUser(userData);
        setUserType(savedType);
      } catch (error) {
        console.error('Error loading user data:', error);
        setUser(null);
        setUserType(null);
        localStorage.removeItem('user');
        localStorage.removeItem('userType');
        localStorage.removeItem('loginTime');
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, userType, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

