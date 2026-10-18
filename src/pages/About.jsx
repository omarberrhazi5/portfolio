import React from "react";
import profilePic from "../assets/images/profile.jpg";

function About() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-100 px-6 py-20">
      <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
        <img
          src={profilePic}
          alt="Omar BERRHAZI"
          className="rounded-full shadow-xl w-64 h-64 object-cover mx-auto md:mx-0"
        />
      </div>
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          About Me
        </h2>
        <p className="text-gray-700 mb-4">
          I am Omar BERRHAZI, a Full Stack Web Developer specializing in
          designing and building modern web applications. Trained in Full Stack
          Digital Development at OFPPT, I work primarily with Laravel, React,
          and MySQL.
        </p>
        <p className="text-gray-700 mb-6">
          I enjoy turning business needs into simple, modern, high-performing
          web applications. I am based in Morocco and available for freelance
          projects.
        </p>
        <a
          href="#contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-500 transition duration-300"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}

export default About;
