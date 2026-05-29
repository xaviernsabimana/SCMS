import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import SupplierPage from './pages/SupplierPage';
import ShipmentPage from './pages/ShipmentPage';
import DeliveryPage from './pages/DeliveryPage';
import ReportsPage from './pages/ReportsPage';
import './styles/index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState('supplier');

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setActivePage(hash);

    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1);
      if (newHash) setActivePage(newHash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setActivePage('supplier');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setActivePage('supplier');
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="flex">
      <Sidebar user={user} onLogout={handleLogout} active={activePage} />
      <div className="ml-64 w-full bg-gray-50 min-h-screen">
        {activePage === 'supplier' && <SupplierPage />}
        {activePage === 'shipment' && <ShipmentPage />}
        {activePage === 'delivery' && <DeliveryPage />}
        {activePage === 'reports' && <ReportsPage />}
      </div>
    </div>
  );
}

export default App;
