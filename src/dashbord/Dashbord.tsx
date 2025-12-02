import React, { useState } from 'react';
import { FiAlignCenter } from "react-icons/fi";
import { TfiClose } from "react-icons/tfi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Accueil', link: '/' },
    { name: 'Utilisateurs', link: '/utilisateur' },
    { name: 'Documents', link: '/document' },
    { name: 'Notifications', link: '#noctification' },
    { name: 'Paramètres', link: '#parametre' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-cyan-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h1 className="text-xl font-bold text-white">Mon App</h1>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <TfiClose size={24} />
          </button>
        </div>

        <nav className="p-4">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="block px-4 py-3 mb-2 text-gray-300 rounded-lg hover:bg-cyan-400 hover:text-white transition-colors"
            >
              <span>{item.name}</span>
            </a>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              N
            </div>
            <div>
              <p className="text-sm font-medium text-white">Niang</p>
              <p className="text-xs text-gray-400">niang@example.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay pour mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-cyan-500 bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <FiAlignCenter size={24} />
            </button>
            <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
            <div className="w-6 lg:hidden" />
          </div>
        </header>

        {/* Zone de contenu */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Bienvenue sur votre dashboard
            </h3>
            
            {/* <div></div> */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Sidebar;