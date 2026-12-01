import { useState } from "react";
import RevealOnScroll from "../Ui/RevealOnScroll";

import placeholder from "../assets/hi.jpeg";

function Projects() {
  const [projects] = useState([
    {
      image: placeholder,
      name: "TrustStream",
      brief:
        "Decentralized news-streaming platform with C2PA-signed media, multi-organization approval, tamper reporting and public verify-by-upload. Published at IEEE ICCIT 2026.",
      link: "https://github.com/prova116/truststream",
      demo: "https://truststream-xi.vercel.app/",
      tech: ["Node.js", "Express", "React", "Hyperledger Fabric", "C2PA", "IPFS"],
    },
    {
      image: placeholder,
      name: "CampusCareerLink",
      brief:
        "University job portal with role-based access (admin, staff, student), job posting and search, application shortlisting and email notifications. Worked on backend and frontend (team project).",
      link: "https://github.com/nabihatahsin101/CampusCareerLink",
      tech: ["Laravel", "PHP", "React", "Vite", "MySQL"],
    },
    {
      image: placeholder,
      name: "My DApp",
      brief:
        "Ethereum dApp for smart-contract interaction, crypto transfers and real-time transaction viewing.",
      link: "https://github.com/prova116/my-dapp",
      demo: "https://cypro23.netlify.app",
      tech: ["React", "Vite", "Solidity", "Web3.js", "Ethereum"],
    },
    {
      image: placeholder,
      name: "CrystalCarCare",
      brief:
        "Car-care service booking web application with customer booking and admin management (team project).",
      link: "https://github.com/nabihatahsin101/CrystalCarCare",
      tech: ["C#", "ASP.NET MVC", "SQL Server", "JavaScript"],
    },
    {
      image: placeholder,
      name: "CookIN",
      brief: "Cross-platform food-delivery mobile app with ordering and order tracking.",
      link: "https://github.com/prova116/CookIN",
      tech: ["Flutter", "Dart"],
    },
    {
      image: placeholder,
      name: "Indoor Plant Corner",
      brief:
        "Interactive 3D scene of a potted houseplant in a room, built for the Computer Graphics Lab.",
      link: "https://github.com/prova116/CSE4204-Project22-IndoorPlantCorner",
      demo: "https://prova116.github.io/CSE4204-Project22-IndoorPlantCorner/",
      tech: ["Three.js", "JavaScript"],
    },
  ]);

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center font-mono justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="max-w-3xl text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600 bg-clip-text text-transparent text-center ">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="p-6 rounded-xl flex flex-col items-center text-center border-2 border-white/10 hover:border-blue-500/30 hover:shadow-[9_2px_8px_rgba(59,130,246,0.2)] hover:-translate-y-1 transition-all hover:bg-cyan-900"
              >
                <h3 className="font-semibold text-xl mb-4">{project.name}</h3>
                <p className="text-gray-300 mb-4">{project.brief}</p>

                <div className="flex flex-wrap sm:items-center gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-balance hover:bg-blue-500/20 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 border-2 border-white/10 hover:border-blue-500/30 hover:shadow-[9_2px_8px_rgba(59,130,22.46,0.2)] cursor-pointer rounded-xl p-3 w-full"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} Image`}
                    className="rounded-lg"
                  />
                  <p className="text-gray-200 font-bold">View Project</p>
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm text-blue-400 hover:text-blue-300 underline"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Projects;
