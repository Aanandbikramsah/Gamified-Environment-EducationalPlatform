import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './MainLayout.css';

const MainLayout = () => {
  const { userType } = useAuth();
  const location = useLocation();
  const [isPageTransition, setIsPageTransition] = useState(false);

  useEffect(() => {
    setIsPageTransition(true);
    const timer = setTimeout(() => setIsPageTransition(false), 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="main-layout">
      <Navbar />
      <div className="layout-content">
        {userType && <Sidebar userType={userType} />}
        <main className={`main-content ${isPageTransition ? 'page-transition' : ''}`}>
          <div className="content-wrapper">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

