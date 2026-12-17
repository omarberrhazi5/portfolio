import {
  SiCss3,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
} from "react-icons/si";
import { Database } from "lucide-react";
import { VscVscode } from "react-icons/vsc";

function Skills() {
  const categories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <SiReact /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "HTML", icon: <SiHtml5 /> },
        { name: "CSS", icon: <SiCss3 /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Laravel", icon: <SiLaravel /> },
        { name: "PHP", icon: <SiPhp /> },
        { name: "Python", icon: <SiPython /> },
        { name: "REST API", icon: <SiExpress /> },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "SQL", icon: <SiSqlite /> },
        { name: "NoSQL", icon: <Database size={16} /> },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <SiGit /> },
        { name: "GitHub", icon: <SiGithub /> },
        { name: "Postman", icon: <SiPostman /> },
        { name: "VS Code", icon: <VscVscode /> },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
        My Skills
      </h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <div key={category.title} className="bg-gray-50 rounded-2xl p-6 shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="text-base" aria-hidden="true">{skill.icon}</span>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
