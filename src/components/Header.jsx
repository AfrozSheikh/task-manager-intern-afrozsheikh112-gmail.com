import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 shadow-lg">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-2">Task Manager By Afroz </h1>
        <p className="text-blue-100">Manage your tasks efficiently</p>
      </div>
    </header>
  );
};

export default Header;