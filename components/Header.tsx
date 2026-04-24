import React, { useState } from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center space-x-3">
        <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g>
                <path d="M 50 10 L 58 20 L 42 20 Z" fill="#ef4444"/> {/* Red pointer */}
                <path d="M 50 90 L 58 80 L 42 80 Z" fill="#3b82f6"/> {/* Blue pointer */}
                <circle cx="50" cy="50" r="45" fill="#fdf5e6" stroke="#e7e5e4" strokeWidth="1"/>
            </g>
            <circle cx="50" cy="50" r="32" fill="url(#logo-gradient)"/>
            <defs>
                <radialGradient id="logo-gradient" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#a5f3fc"/>
                    <stop offset="100%" stopColor="#60a5fa"/>
                </radialGradient>
            </defs>
            <g fill="#083344">
                <circle cx="50" cy="40" r="8"/>
                <path d="M 35 50 L 65 50 C 65 60, 55 65, 50 65 C 45 65, 35 60, 35 50 Z" />
                <path d="M50 65 C 65 65, 65 80, 50 80 C 35 80, 35 65, 50 65" stroke="#083344" strokeWidth="4" fill="none" />
            </g>
        </svg>
        <span className="text-2xl font-bold text-[#0A2540]">Future Compass</span>
    </div>
);

const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Class 10', page: 'class10' },
    { name: 'Class 11 & 12', page: 'class1112' },
    { name: 'Career Counselor', page: 'careerCounselor' },
    { name: 'Community', page: 'community' },
    { name: 'About Us', page: 'aboutUs' },
];

interface HeaderProps {
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onLoginClick, isLoggedIn, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountMenuOpen, setAccountMenuOpen] = useState(false);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  }

  return (
    <header className="bg-white/80 backdrop-blur-lg fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 border-b border-slate-200">
          <div className="flex items-center">
            <button onClick={() => handleNavClick('home')} aria-label="Home">
                <Logo />
            </button>
          </div>
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <button key={link.name} onClick={() => handleNavClick(link.page)} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">{link.name}</button>
            ))}
          </nav>
          <div className="hidden lg:flex items-center space-x-6">
             <button className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
                English/Hindi
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
             </button>
             <button onClick={() => handleNavClick('faq')} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">FAQ</button>
             
             {isLoggedIn ? (
                <div className="relative">
                    <button onClick={() => setAccountMenuOpen(!isAccountMenuOpen)} className="flex items-center space-x-2 bg-slate-100 px-4 py-2 rounded-lg">
                        <span className="font-semibold text-slate-700">My Account</span>
                         <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    {isAccountMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                            <button onClick={onLogout} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full text-left">Logout</button>
                        </div>
                    )}
                </div>
             ) : (
                <button onClick={onLoginClick} className="bg-white text-slate-700 px-5 py-2 rounded-lg font-semibold hover:bg-slate-100 transition-all shadow-sm border border-slate-300">
                  Login
                </button>
             )}
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-blue-600" aria-label="Open menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 space-y-2 bg-white border-b border-slate-200">
            {navLinks.map(link => (
              <button key={link.name} onClick={() => handleNavClick(link.page)} className="block text-left w-full text-slate-600 hover:text-blue-600 font-medium transition-colors py-2">{link.name}</button>
            ))}
            <button onClick={() => handleNavClick('faq')} className="block text-left w-full text-slate-600 hover:text-blue-600 font-medium transition-colors py-2">FAQ</button>
            <button className="block text-left w-full text-slate-600 hover:text-blue-600 font-medium transition-colors py-2">English/Hindi</button>
            <button onClick={onLoginClick} className="block w-full text-center bg-white text-slate-700 mt-2 px-5 py-2.5 rounded-lg font-semibold hover:bg-slate-100 transition-all shadow-sm border border-slate-300">
              Login
            </button>
        </div>
      )}
    </header>
  );
};

export default Header;