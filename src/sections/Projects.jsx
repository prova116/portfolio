import { useState } from "react";
import RevealOnScroll from "../Ui/RevealOnScroll";

// You can also add local images later if you want logos/screenshots
import mydapp from "../assets/hi.jpeg";
import eventmanagement from "../assets/hi.jpeg";
import eventmanage from "../assets/hi.jpeg";
import gradeSheet from "../assets/hi.jpeg";
import cookin from "../assets/hi.jpeg";

function Projects() {
  const [projects] = useState([
    {
      image: mydapp,
      name: "My DApp",
      brief: "A decentralized application built with Web3 and Ethereum.",
      link: "https://github.com/prova116/my-dapp",
      tech: ["JavaScript", "Web3", "Metamask"],
    },
    {
      image: eventmanagement,
      name: "Event Management (Private)",
      brief: "Event management system for handling bookings and scheduling.",
      link: "https://github.com/prova116/eventmanagement",
      tech: ["JavaScript", "Node.js", "MongoDB"],
    },
    {
      image: eventmanage,
      name: "Event Manage",
      brief: "Lightweight event management web app.",
      link: "https://github.com/prova116/eventmanage",
      tech: ["JavaScript", "Express", "React"],
    },
    {
      image: gradeSheet,
      name: "Student Grade Sheet App",
      brief: "C# app for managing and calculating student grades.",
      link: "https://github.com/prova116/StudentGradeSheetApp",
      tech: ["C#", ".NET", "WinForms"],
    },
    {
      image: cookin,
      name: "CookIN",
      brief: "Food recipe and cooking guide app built with Flutter.",
      link: "https://github.com/prova116/CookIN",
      tech: ["Dart", "Flutter"],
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
                  className="flex flex-col items-center gap-3 border-2 border-white/10 hover:border-blue-500/30 hover:shadow-[9_2px_8px_rgba(59,130,22.46,0.2)] cursor-pointer rounded-xl p-3"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} Image`}
                    className="rounded-lg"
                  />
                  <p className="text-gray-200 font-bold">View Project</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Projects;
