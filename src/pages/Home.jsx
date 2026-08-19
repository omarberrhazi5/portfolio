import React from "react";

function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-600 text-white text-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fadeIn">
        Bonjour, je suis Omar
      </h1>
      <p className="text-xl md:text-2xl mb-8 animate-fadeIn delay-500">
        Développeur Full Stack & Créateur de Portfolio
      </p>
      <a
        href="#projects"
        className="bg-white text-blue-600 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 animate-fadeIn delay-1000"
      >
        Voir mes projets
      </a>
    </div>
  );
}

export default Home;
