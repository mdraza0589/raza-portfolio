import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import InstallButton from "./InstallButton.jsx";

export default function Navbar() {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: 'dashboard' },
    { label: 'Projects', path: '/projects', icon: 'work' },
    { label: 'Experience', path: '/experience', icon: 'history_edu' },
    { label: 'Tools', path: '/tools', icon: 'handyman' },
    { label: 'Contact', path: '/contact', icon: 'mail' },
  ];

  return (
    <>
      {/* Desktop & Mobile Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#f9f9ff]/90 backdrop-blur-md border-b border-[#bfc9c3]/50 shadow-sm">
        <div className="max-w-[1120px] mx-auto px-4 md:px-8 h-16 md:h-20 flex justify-between items-center">
          <NavLink to="/" className="font-headline text-lg md:text-2xl font-bold text-[#151c27] tracking-tight flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#064e3b] text-white flex items-center justify-center text-xs font-bold shadow">MR</span>
            <span>Mohammad Raza</span>
          </NavLink>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive
                    ? 'text-[#003527] font-bold border-b-2 border-[#003527] pb-1'
                    : 'text-[#575e70] hover:text-[#003527]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <InstallButton />
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full bg-[#f9f9ff]/95 backdrop-blur-md border-t border-[#bfc9c3]/50 z-50 flex justify-around items-center py-2 md:hidden shadow-lg">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center py-1 px-2 rounded-lg transition-colors ${isActive ? 'text-[#003527] font-bold border-b-2 border-[#003527] pb-1' : 'text-[#575e70]'
              }`
            }
          >
            <span className="material-symbols-outlined text-lg">{item.icon}</span>
            <span className="text-[10px] font-medium leading-tight mt-0.5">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}



