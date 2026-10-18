import React from "react";
import edutrackImg from "../assets/images/edutrack.jpg";
import srmTazaImg from "../assets/images/srm-taza.jpg";

const projectLinks = {
  secteurSrmTaza: {
    live: "#",
    source: "https://github.com/omarberrhazi5/RADEETA-Management-System",
  },
  eduTrackAssets: {
    live: "#",
    source: "https://github.com/omarberrhazi5/edutrack-assets",
  },
};

const projects = [
  {
    title: "Sector Management - SRM Taza",
    type: "Full Stack Web Application",
    badge: "Full Stack",
    image: srmTazaImg,
    description:
      "A management system for SRM Taza sectors, customers, meters, outages, repairs, readings, and billing.",
    link: projectLinks.secteurSrmTaza.live,
    source: projectLinks.secteurSrmTaza.source,
  },
  {
    title: "EduTrack Assets",
    type: "Full Stack Web Application",
    badge: "Full Stack",
    image: edutrackImg,
    description:
      "An asset management web application for equipment, assignments, maintenance, incidents, and users.",
    link: projectLinks.eduTrackAssets.live,
    source: projectLinks.eduTrackAssets.source,
  },
];

function Projects() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="h-52 overflow-hidden rounded-t-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="p-6 text-center">
              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                {project.badge}
              </span>
              <p className="text-sm text-gray-500 mb-2">{project.type}</p>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={project.link}
                  className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition"
                >
                  View Project
                </a>
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
