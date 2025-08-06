
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-16 pt-3 bg-gray-100 sm:h-20  z-50 shadow-md">
        <h1 className="text-xl md:text-3xl font-semibold text-cyan-500">
          MUscab Hassan
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-cyan-300 text-lg md:text-2xl">
          <NavLink to="/"><li>Home</li></NavLink>
          <NavLink to="/About"><li>About</li></NavLink>
          <NavLink to="/Contact"><li>Contact</li></NavLink>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Mobile Menu List */}
        {open && (
          <ul className="absolute top-14 left-0 w-full bg-gray-100 flex flex-col items-center gap-4 py-4 md:hidden shadow-md">
            <NavLink to="/" onClick={() => setOpen(false)}><li>Home</li></NavLink>
            <NavLink to="/About" onClick={() => setOpen(false)}><li>About</li></NavLink>
            <NavLink to="/Contact" onClick={() => setOpen(false)}><li>Contact</li></NavLink>
          </ul>
        )}
      </div>
      {/* Spacer so content doesn't hide behind header */}
      <div className="h-14"></div>
    </div>
  );
}

export default Header;
