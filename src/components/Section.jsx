import React from "react";

function Navbar() {
  return (
    <nav className="fixed w-full bg-white shadow-md p-4 flex justify-between items-center z-50">
      <div className="text-2xl font-bold">Omar Portfolio</div>
      <ul className="flex gap-6">
        <li>
          <a href="#home" className="hover:text-blue-500">
            Accueil
          </a>
        </li>
        <li>
          <a href="#about" className="hover:text-blue-500">
            À propos
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-blue-500">
            Compétences
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-blue-500">
            Projets
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-500">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
