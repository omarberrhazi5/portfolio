import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          Omar<span className="text-gray-800">Portfolio</span>
        </h1>

        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Accueil
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              À propos
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-blue-600 transition">
              Compétences
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projets
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>

        <button className="md:hidden bg-blue-600 text-white px-3 py-2 rounded-lg">
          ☰
        </button>
      </div>
    </nav>
  );
}
