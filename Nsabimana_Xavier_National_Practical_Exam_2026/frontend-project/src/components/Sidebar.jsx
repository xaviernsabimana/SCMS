import React from 'react';

const Sidebar = ({ user, onLogout, active }) => {
  const menuItems = [
    { id: 'supplier', label: 'Supplier' },
    { id: 'shipment', label: 'Shipment' },
    { id: 'delivery', label: 'Delivery' },
    { id: 'reports', label: 'Reports' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-orange-900 to-pink-900 text-white min-h-screen p-6 fixed left-0 top-0">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">SupplyNet</h1>
       
      </div>

      <div className="mb-8 pb-8 border-b border-orange-400">
        <p className="text-sm text-orange-100">Logged in as</p>
        <p className="font-semibold text-lg">{user?.username}</p>
      </div>

      <nav className="space-y-3 mb-12">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => window.location.hash = item.id}
            className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
              active === item.id
                ? 'bg-gray-500 shadow-lg'
                : 'hover:bg-gray-500'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
