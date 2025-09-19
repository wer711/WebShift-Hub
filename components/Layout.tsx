
import React, { useState } from 'react';
import { HashRouter, NavLink as RouterNavLink } from 'react-router-dom';
import type { NavLink } from '../types';
import { NAV_LINKS } from '../constants';

const Logo = () => (
  <a href="#/" className="flex items-center space-x-2 rtl:space-x-reverse">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
    <span className="text-2xl font-bold text-gray-800">WebShift Hub</span>
  </a>
);

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />
        <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
          {NAV_LINKS.map((link) => (
            <RouterNavLink
              key={link.name}
              to={link.href.substring(1)}
              className={({ isActive }) =>
                `text-gray-600 hover:text-blue-600 transition duration-300 font-medium pb-1 ${
                  isActive ? 'border-b-2 border-blue-600 text-blue-600' : ''
                }`
              }
            >
              {link.name}
            </RouterNavLink>
          ))}
          <a href="#/dashboard" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 font-bold">
            ابدأ الآن
          </a>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white py-4">
          {NAV_LINKS.map((link) => (
            <RouterNavLink
              key={link.name}
              to={link.href.substring(1)}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block text-center py-2 px-4 text-sm ${
                  isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              {link.name}
            </RouterNavLink>
          ))}
          <div className="px-6 mt-4">
            <a href="#/dashboard" className="block text-center bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 font-bold">
              ابدأ الآن
            </a>
          </div>
        </div>
      )}
    </header>
  );
};


export const Footer: React.FC = () => (
    <footer className="bg-gray-800 text-white">
        <div className="container mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">WebShift Hub</h3>
                    <p className="text-gray-400">وكالتك الرقمية لشراء، بيع، وتطوير المواقع والمتاجر الإلكترونية.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">روابط مهمة</h3>
                    <ul className="space-y-2">
                        {NAV_LINKS.map(link => (
                            <li key={link.href}><a href={link.href} className="text-gray-400 hover:text-white">{link.name}</a></li>
                        ))}
                         <li><a href="#/dashboard" className="text-gray-400 hover:text-white">لوحة التحكم</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li>Email: contact@webshifthub.com</li>
                        <li>Phone: +966 12 345 6789</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">النشرة البريدية</h3>
                    <p className="text-gray-400 mb-4">انضم ليصلك آخر الفرص والتحديثات.</p>
                    <form className="flex">
                        <input type="email" placeholder="بريدك الإلكتروني" className="w-full px-4 py-2 rounded-r-md text-gray-800 focus:outline-none" />
                        <button type="submit" className="bg-blue-600 px-4 py-2 rounded-l-md hover:bg-blue-700">اشترك</button>
                    </form>
                </div>
            </div>
            <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} WebShift Hub. جميع الحقوق محفوظة.</p>
            </div>
        </div>
    </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
