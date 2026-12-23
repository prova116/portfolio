import RevealOnScroll from "../Ui/RevealOnScroll";

const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "Java", "C++", "C", "C#", "PHP", "SQL"],
  },
  {
    title: "Web & Backend",
    items: ["React.js", "Node.js", "Express", "Laravel", "ASP.NET MVC", "REST APIs", "JWT", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Data & AI/ML",
    items: ["Pandas", "NumPy", "PyTorch", "Hugging Face Transformers", "RAG", "FAISS", "LLM APIs"],
  },
  {
    title: "Mobile & Blockchain",
    items: ["Flutter", "Dart", "Hyperledger Fabric", "Ethereum", "Solidity", "Web3.js", "IPFS"],
  },
  {
    title: "Databases & Tools",
    items: ["MySQL", "SQL Server", "MongoDB", "Git", "GitHub", "Postman", "Figma", "LaTeX"],
  },
];

const publications = [
  {
    title:
      "CCRM: A Staleness-Bounded Gossip Protocol for Scalable Cross-Chain Verifiable Credential Revocation",
    venue: "IEEE ICCIT 2026",
    status: "Conditionally Accepted, Oral",
  },
  {
    title:
      "Provenance-Oriented Bengali RAG with Cross-Lingual Multi-View Retrieval and Citation Support Analysis",
    venue: "IEEE ICCIT 2026",
    status: "Accepted, Oral",
  },
  {
    title:
      "TrustStream: Decentralized Trust and Provenance for C2PA-Compliant Digital News Streaming",
    venue: "IEEE ICCIT 2026",
    status: "Accepted, Poster",
  },
  {
    title:
      "Causal Provenance Chain (CPC): A Blockchain-Based Evidence Chain for Real-World Image Authenticity (first author)",
    venue: "Engineering Reports, Wiley",
    status: "Under Review",
  },
];

const research = [
  {
    name: "Provenance-Oriented Bengali RAG",
    detail:
      "Cross-lingual multi-view retrieval with NLI-based citation checking for Bengali question answering; improved Recall@20 from 0.20 to 0.62 on Bengali TyDi QA.",
    tech: "PyTorch · Hugging Face · FAISS · XLM-RoBERTa · Qwen2.5 · mDeBERTa",
  },
  {
    name: "CCRM: Cross-Chain Credential Revocation",
    detail:
      "Gossip-based revocation protocol across blockchains; cut message overhead by 74.9% at 50 chains with constant ~62k gas verification.",
    tech: "GossipSub · Sparse Merkle Trees · Threshold ECDSA · Solidity",
  },
  {
    name: "Causal Provenance Chain (CPC)",
    detail:
      "“Proof-of-Cause” framework binding capture-time sensor evidence to a permissioned ledger; ~3,247 TPS with sub-second finality.",
    tech: "Hyperledger Fabric · IPFS · Sia · Dempster-Shafer Theory",
  },
  {
    name: "TrustStream: Provenance for Live News",
    detail:
      "Segment-level, tamper-evident provenance for live news video with multi-organization endorsement; ~4.6 s initial playback.",
    tech: "Blockchain · C2PA · HLS · IPFS · Node.js · React",
  },
];

const achievements = [
  "2nd Runner-Up, UI/UX Design Competition, AUST CSE Carnival 2025",
  "4th Position, UI/UX Segment, AUST CSE Carnival 7.0 (Team Design Euphoria), 2026",
  "Participant, Programming Contest, Hackathon and Project Showcase, AUST CSE Carnival",
];

const card =
  "p-6 rounded-xl border-2 border-white/10 hover:-translate-y-1 transition-all";
const heading = "text-2xl text-center font-bold mb-6";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen font-mono flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          {/* Summary */}
          <div className={`${card} p-8`}>
            <p className="text-gray-300 mb-4 text-lg">
              Hi, I'm <strong>Sumaiya Aftab</strong>, a Computer Science and
              Engineering graduate from Ahsanullah University of Science and
              Technology (AUST). I build and deploy full-stack web, mobile and
              blockchain applications, and I have co-authored{" "}
              <strong>two research papers accepted at IEEE ICCIT 2026</strong>,
              with a third conditionally accepted, plus a first-author journal manuscript under review.
            </p>
            <p className="text-gray-300 mb-4 text-lg">
              I enjoy turning complex problems into working software, and I am
              currently looking for <strong>technology and data internships</strong>{" "}
              where I can learn from experienced teams.
            </p>
            <p className="text-gray-300 text-lg">
              📫 Reach me at: <strong>sumaiyaprova116@gmail.com</strong>
            </p>
          </div>

          {/* Education */}
          <div className={card}>
            <h3 className={heading}>📚 Education</h3>
            <div className="text-gray-300 text-lg text-center">
              <p>
                <strong>B.Sc. in Computer Science and Engineering</strong>
              </p>
              <p>Ahsanullah University of Science and Technology (AUST), Dhaka</p>
              <p>Nov 2022 – Dec 2026 · CGPA 3.641 / 4.00</p>
              <p className="text-gray-500 text-sm mt-1">
                CGPA up to Year 4, Semester 1; final semester results pending.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className={card}>
            <h3 className={heading}>💼 Technical Skills</h3>
            <div className="space-y-4">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <p className="text-gray-400 text-sm mb-2 text-center">
                    {group.title}
                  </p>
                  <div className="flex justify-center flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full hover:bg-blue-500/20 transition"
                        key={skill}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div className={card}>
            <h3 className={heading}>📄 Publications</h3>
            <ol className="list-decimal pl-6 space-y-3 text-gray-300">
              {publications.map((p) => (
                <li key={p.title}>
                  “{p.title},” <em>{p.venue}</em>.{" "}
                  <span className="text-teal-400 font-semibold">{p.status}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Research experience */}
          <div className={card}>
            <h3 className={heading}>🔬 Research Experience</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {research.map((r) => (
                <div
                  key={r.name}
                  className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-4"
                >
                  <p className="font-bold text-blue-400 mb-2">{r.name}</p>
                  <p className="text-gray-300 text-sm mb-2">{r.detail}</p>
                  <p className="text-gray-500 text-xs">{r.tech}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className={card}>
            <h3 className={heading}>🏆 Achievements</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              {achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default About;
