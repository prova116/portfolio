import profileImg from "../assets/lol.jpeg";
import { FiDownload } from "react-icons/fi";
import resume from "../assets/resume.pdf";

function Home() {
  return (
    <section
  id="home"
  className="min-h-screen flex flex-col justify-center items-center gap-8 text-center"
>
  {/* Profile Image */}
  <div className="z-10">
    <img
      className="w-[200px] border-0 mt-10 rounded-full shadow-lg shadow-gray-500/70 object-cover object-bottom hover:translate-y-1 transition-all"
      src={profileImg}
      alt="Profile Image"
    />
  </div>

  {/* Text */}
  <div className="font-mono z-10 px-4">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-2 bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent leading-tight">
      I am Sumaiya Aftab
    </h1>
    <p className="text-gray-400 text-lg mb-6">
      CSE Graduate @ AUST • Full-Stack Developer • Researcher (IEEE ICCIT 2026)
    </p>
    <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto">
      I build and deploy full-stack web, mobile and blockchain applications,
      and research trustworthy AI and blockchain systems. Currently looking
      for technology and data internships.
    </p>
        <div className="flex justify-center items-center space-x-4">
          <a
            className="bg-gradient-to-r flex flex-row from-teal-500 to-indigo-600 py-3 px-6 rounded hover:-translate-y-1   hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]  font-medium transition relative overflow-hidden"
            href="#contact"
          >
            Contact Me
          </a>
          <a
            className="bg-gradient-to-r flex flex-row from-teal-500 to-indigo-600 py-3 px-6 rounded hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]  font-medium transition relative overflow-hidden "
            href={resume}
            download
          >
            <p>Resume </p>
            <span className="h-5 ml-3 text-2xl text-white">
              <FiDownload />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
