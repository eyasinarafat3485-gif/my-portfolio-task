
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BiX,
  BiHomeAlt,
  BiUser,
  BiCodeBlock,
  BiBriefcase,
  BiPhone,
  BiAward,
  BiBookOpen
} from 'react-icons/bi';
import ThemeToggle from '../ThemeToggle';
import { RiMenu3Fill } from 'react-icons/ri';

const navLinks = [
  { id: 1, name: "Home", path: "/", icon: <BiHomeAlt /> },
  { id: 2, name: "About", path: "/#about", icon: <BiUser /> },
  { id: 4, name: "Projects", path: "/#projects", icon: <BiBriefcase /> },
  { id: 6, name: "Experience", path: "/#experience", icon: <BiAward /> },
  { id: 7, name: "Blog", path: "/blog", icon: <BiBookOpen /> },
  { id: 3, name: "Services", path: "/#services", icon: <BiCodeBlock /> },
  { id: 5, name: "Contact", path: "/#contact", icon: <BiPhone /> }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState("/");
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const menuRef = useRef(null);

  useEffect(() => {
    const updateActivePath = () => {
      if (window.location.pathname === "/blog") {
        setActivePath("/blog");
      } else {
        setActivePath(
          window.location.pathname + window.location.hash || "/"
        );
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    updateActivePath();
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', updateActivePath);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', updateActivePath);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [pathname]);

  const handleNavClick = (path) => {
    setOpen(false);
    setActivePath(path);
  };

  return (
    <nav className={`text-black dark:text-white transition-all duration-200 sticky left-0 w-full h-20 z-[100] flex items-center transition-all ease-in-out ${scrolled ? '' : 'bg-transparent'
      }`}>

      <div
        ref={menuRef}
        className='relative z-10 flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-12'
      >

        {/* Logo Section */}
        <div className='flex items-center gap-3'>
          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            className="flex items-center justify-center shadow-lg shadow-red-500/30 transition-all duration-200 hover:scale-105 shrink-0"
          >
            <img
              src="/Ea-logo.png"
              alt="EA Logo"
              className="w-7 h-7 object-contain"
            />
          </Link>

          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            className='text-xl font-bold tracking-tight uppercase truncate text-gray-800 dark:text-white transition-colors duration-200'
          >
            Eyasin Arafat
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className='hidden md:flex items-center gap-3 lg:gap-5 xl:gap-6 font-medium'>
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`flex items-center gap-1.5 whitespace-nowrap transition-colors text-sm lg:text-base xl:text-[17px] ${activePath === link.path
                  ? 'text-red-500 font-bold hover:border-b-2 border-red-500 rounded-lg'
                  : 'text-gray-800 dark:text-white hover:border-b-2 border-red-500 rounded-lg'
                  }`}
              >
                <span className='hidden xl:block text-lg'>
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </Link>
            </li>
          ))}

          <ThemeToggle />
        </ul>

        {/* Mobile Menu Icon */}
        <div className='md:hidden flex items-center'>
          <button
            onClick={() => setOpen(!open)}
            className='text-2xl text-black dark:text-white focus:outline-none'
          >
            {open
              ? <BiX className='text-red-500 size-6' />
              : <RiMenu3Fill />
            }
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <ul className={`
          md:hidden absolute right-2 w-auto max-w-[168px] p-1 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 backdrop-blur-xl border border-red-50 flex flex-col gap-0.5 shadow-2xl rounded-md transition-all duration-200 ease-in-out
          ${open ? 'top-[38px] opacity-100 visible' : 'top-[38px] opacity-0 invisible'}
        `}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`flex items-center gap-1.5 text-xs font-medium leading-tight px-2 py-1 rounded-md whitespace-nowrap transition-colors
                  ${activePath === link.path
                    ? 'text-red-500 bg-red-50 dark:bg-black font-bold'
                    : 'text-gray-500 dark:text-gray-300 hover:bg-red-50 hover:text-red-500'
                  }`}
              >
                <span className='text-sm shrink-0'>
                  {link.icon}
                </span>
                <span className='truncate'>{link.name}</span>
              </Link>
            </li>
          ))}

          <li className='pt-0.5 px-1 scale-90 origin-left'>
            <ThemeToggle />
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
