import React from 'react';

export default function Navbar() {
  return (
    <div className="navbar fixed top-0 z-50 bg-base-100/80 backdrop-blur-md px-4 lg:px-8 border-b border-white/10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><a>Menu</a></li>
            <li><a>Réservation</a></li>
            <li><a>À propos</a></li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl uppercase tracking-widest font-bold text-primary">Élégance</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li><a>Menu</a></li>
          <li><a>Réservation</a></li>
          <li><a>À propos</a></li>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn btn-primary btn-sm">Réserver</a>
      </div>
    </div>
  );
}
