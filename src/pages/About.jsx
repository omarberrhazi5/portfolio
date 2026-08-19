import React from "react";
import profilePic from "../assets/profile.jpg"; // حط الصورة ديالك هنا

function About() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-100 px-6 py-20">
      <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
        <img
          src={profilePic}
          alt="Omar"
          className="rounded-full shadow-xl w-64 h-64 object-cover mx-auto md:mx-0"
        />
      </div>
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          À propos de moi
        </h2>
        <p className="text-gray-700 mb-4">
          Bonjour! Je m'appelle Omar, un développeur Full Stack passionné par le
          développement web moderne. J'aime créer des projets qui combinent
          fonctionnalité et design attractif.
        </p>
        <p className="text-gray-700 mb-6">
          Mes compétences incluent HTML, CSS, JavaScript, React, PHP et MySQL.
          Je cherche toujours à apprendre de nouvelles technologies et à
          améliorer mes projets.
        </p>
        <a
          href="#contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-500 transition duration-300"
        >
          Me contacter
        </a>
      </div>
    </div>
  );
}

export default About;
