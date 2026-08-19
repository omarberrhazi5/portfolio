import React from "react";

function Projects() {
  const projects = [
    {
      title: "Site e-commerce",
      image:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80",
      description: "Un site de vente en ligne moderne avec React et PHP.",
      link: "#",
    },
    {
      title: "Portfolio personnel",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      description: "Un portfolio interactif avec React + Tailwind CSS.",
      link: "#",
    },
    {
      title: "Application de gestion",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      description: "Application CRUD complète avec PHP et MySQL.",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Mes Projets
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition"
              >
                Voir le projet
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
