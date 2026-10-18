import React from "react";

function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-600 text-white text-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fadeIn">
        Omar BERRHAZI
      </h1>
      <p className="text-xl md:text-2xl mb-4 animate-fadeIn delay-500">
        Full Stack Web Developer
      </p>
      <p className="text-base md:text-lg mb-8 max-w-2xl animate-fadeIn delay-500">
        I design and build modern web applications with React, Laravel, and
        MySQL.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="bg-white text-blue-600 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 animate-fadeIn delay-1000"
        >
          View My Projects
        </a>
        <a
          href="#contact"
          className="border border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300 animate-fadeIn delay-1000"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}

export default Home;
