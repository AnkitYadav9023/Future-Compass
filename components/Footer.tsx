import React from 'react';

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

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-slate-500 hover:text-blue-600 transition-colors">
        {children}
    </a>
);


const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and mission */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
                <a href="#" aria-label="Home">
                    <Logo />
                </a>
                <p className="mt-4 text-slate-600">
                    Guiding students to a brighter future with expert counseling and support.
                </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 col-span-1 md:col-span-2 lg:col-span-3">
                <div>
                    <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase">Services</h3>
                    <ul className="mt-4 space-y-2">
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">Career Counseling</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">Exam Prep</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">University Applications</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">Workshops</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase">Company</h3>
                    <ul className="mt-4 space-y-2">
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">About Us</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">Community</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">Contact</a></li>
                        <li><a href="#" className="text-slate-600 hover:text-blue-600">FAQ</a></li>
                    </ul>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase">Connect</h3>
                     <div className="mt-4 flex space-x-5">
                        <SocialIcon href="#">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                        </SocialIcon>
                        <SocialIcon href="#">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                        </SocialIcon>
                        <SocialIcon href="#">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM8.207 16.207a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L8 13.586l4.793-4.793a1 1 0 111.414 1.414l-5.5 5.5z" clipRule="evenodd" /></svg>
                         </SocialIcon>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-8 border-t border-slate-300 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-center text-slate-500">
                &copy; {new Date().getFullYear()} Future Compass, Inc. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;