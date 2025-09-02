import RevealOnScroll from "../Ui/RevealOnScroll";

function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "TailwindCSS",
    "Node.js",
    "MongoDB",
    "Python",
    "Flutter",
    "Java",
    "C++",
    ".NET",
    "Firebase",
    "Laravel",
    "DevOps",
    "Cloud Technologies",
    "Blockchain",
  ];

  return (
    <section
      id="about"
      className="min-h-screen font-mono flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="max-w-3xl text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          {/* About Description */}
          <div className="p-8 mb-6 rounded-xl border-white/10 border-2 hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-5 text-xl">
              Hi, I'm <strong>Sumaiya Aftab Prova</strong> – a passionate Full Stack Developer and CSE student at AUST. I love building scalable web applications, creating innovative solutions, and exploring new technologies like .NET, DevOps, and Cloud.
            </p>
            <p className="text-gray-300 mb-5 text-xl">
              💬 Ask me about React, Laravel, Firebase, Flutter, or anything tech! ⚡ Fun Fact: I turn ☕ into scalable, beautiful applications.
            </p>
            <p className="text-gray-300 mb-5 text-xl">
              📫 Reach me at: <strong>sumaiyaprova116@gmail.com</strong>
            </p>
          </div>

          {/* Skills and Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skills */}
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
              <h3 className="text-2xl text-center font-bold mb-8">💼 Skills</h3>
              <div className="flex justify-center flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-balance hover:bg-blue-500/20 hover:shadow-[9_2px_8px_rgba(59,130,22.46,0.2)] transition"
                    key={index}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="p-6 hover:-translate-y-1 transition-all">
              <h3 className="text-2xl text-center font-bold mb-8">📚 Education</h3>
              <ul className="pl-5 list-disc list-inside text-lg text-gray-300">
                <li>
                  <strong><em>B.Sc. in Computer Science & Engineering</em></strong> at Ahsanullah University of Science & Technology (AUST)
                </li>
                <li>CS50, Data Structures, Web Development, Cloud Computing, and more.</li>
              </ul>
            </div>
          </div>

          {/* Work Experience */}
         {/* Work Experience */}
<div className="p-6 hover:-translate-y-1 transition-all mt-6">
  <h3 className="text-2xl text-center font-bold mb-8">💻 Work Experience</h3>
  <ul className="pl-5 list-disc list-inside text-lg text-gray-300">
    <li>
      <strong className="text-blue-400"><em>Blockchain Developer (Learning & Research)</em></strong> 📍
      <br />
      Currently learning and working on Blockchain technologies to become a professional Blockchain Developer.
      <br />
      - Exploring smart contracts, decentralized applications (dApps), and blockchain frameworks.
      <br />
      - Involved in research projects related to blockchain and distributed ledger technologies.
    </li>
    <li>
      <strong className="text-blue-400"><em>Academic & Personal Projects</em></strong> 📍
      <br />
      Engaged in research, academic projects, and personal development to strengthen programming and blockchain skills.
      <br />
      - Completed projects in web development, data structures, and cloud computing.
      <br />
      - Continuously practicing problem-solving on platforms like LeetCode, HackerRank, and Codeforces.
    </li>
  </ul>
</div>

        </div>
      </RevealOnScroll>
    </section>
  );
}

export default About;
