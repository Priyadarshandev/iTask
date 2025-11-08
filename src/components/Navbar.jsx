import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-5 py-3">
        {/* Logo */}
        <div className="logo">
          <span className="font-extrabold text-2xl tracking-wide cursor-pointer">
            iTask
          </span>
        </div>

        {/* Links */}
        <ul className="hidden sm:flex gap-8">
          <li className="cursor-pointer hover:text-violet-300 transition-colors duration-200">
            Home
          </li>
          <li className="cursor-pointer hover:text-violet-300 transition-colors duration-200">
            Your Tasks
          </li>
        </ul>

        {/* Mobile Menu Icon (optional placeholder for later) */}
        <div className="sm:hidden text-xl cursor-pointer">☰</div>
      </div>
    </nav>
  );
};

export default Navbar;
