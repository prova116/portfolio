import truststream from "./assets/projects/truststream.jpg";
import campusCareerLink from "./assets/projects/campuscareerlink.jpg";
import myDapp from "./assets/projects/my-dapp.jpg";
import plant from "./assets/projects/plant.jpg";

export const email = "sumaiyaprova116@gmail.com";

export const facts = [
  { value: "2", label: "papers presented at IEEE ICCIT 2026" },
  { value: "0.20 to 0.62", label: "Recall@20 gain in our Bengali question answering work" },
  { value: "2nd Runner-Up", label: "UI/UX Design Competition, AUST CSE Carnival 2025" },
];

export const skills = [
  { group: "Programming", items: ["Python", "JavaScript", "Java", "C++", "C", "C#", "PHP", "SQL"] },
  {
    group: "Web and backend",
    items: ["React", "Node.js", "Express", "Laravel", "ASP.NET MVC", "REST APIs", "JWT", "Tailwind CSS", "Bootstrap"],
  },
  {
    group: "Data and AI",
    items: ["Pandas", "NumPy", "PyTorch", "Hugging Face Transformers", "RAG", "FAISS", "LLM APIs"],
  },
  {
    group: "Mobile and blockchain",
    items: ["Flutter", "Dart", "Hyperledger Fabric", "Ethereum", "Solidity", "ethers.js", "IPFS"],
  },
  {
    group: "Databases and tools",
    items: ["MySQL", "SQL Server", "MongoDB", "Git", "GitHub", "Postman", "Figma", "LaTeX"],
  },
];

export const projects = [
  {
    name: "TrustStream",
    kind: "Thesis project, team",
    image: truststream,
    alt: "TrustStream page where anyone can upload a video or image to verify it",
    position: "50% 0%",
    text: "A news video platform that helps people check where a video came from. Every video segment carries a signed record, several organisations approve it, and anyone can upload a clip to verify it.",
    tech: ["Node.js", "Express", "React", "Hyperledger Fabric", "C2PA", "IPFS"],
    code: "https://github.com/nahidhossain143/TrustStream",
  },
  {
    name: "CampusCareerLink",
    kind: "Team project",
    image: campusCareerLink,
    alt: "CampusCareerLink job circulars page with search and filters",
    position: "50% 0%",
    text: "A university job portal for students, staff and admins. It has job posts with search, online applications, shortlisting and email notifications. I worked on the backend and the frontend.",
    tech: ["Laravel", "PHP", "React", "MySQL"],
    code: "https://github.com/nabihatahsin101/CampusCareerLink",
  },
  {
    name: "My DApp",
    kind: "Personal project",
    image: myDapp,
    alt: "My DApp home page for sending test ETH",
    position: "50% 0%",
    text: "A web app for sending test ETH with a short message. A smart contract on the Sepolia test network keeps the record, and the app reads it back with search and totals.",
    tech: ["React", "Vite", "Solidity", "ethers.js"],
    code: "https://github.com/prova116/my-dapp",
    live: "https://cypro23.netlify.app/",
  },
  {
    name: "Indoor Plant Corner",
    kind: "Computer Graphics Lab",
    image: plant,
    alt: "3D scene of a potted plant beside a window",
    position: "50% 60%",
    text: "An interactive 3D room with a potted plant, a window and day and night light, built for the Computer Graphics Lab.",
    tech: ["Three.js", "JavaScript"],
    code: "https://github.com/prova116/CSE4204-Project22-IndoorPlantCorner",
  },
];

export const moreProjects = [
  {
    name: "CrystalCarCare",
    text: "Car-care booking website with customer booking and admin management. Team project.",
    tech: "C#, ASP.NET MVC, SQL Server",
    code: "https://github.com/nabihatahsin101/CrystalCarCare",
  },
  {
    name: "CookIN",
    text: "Food-delivery mobile app with ordering and order tracking.",
    tech: "Flutter, Dart",
    code: "https://github.com/prova116/CookIN",
  },
];

export const research = [
  {
    title: "Provenance-Oriented Bengali RAG with Cross-Lingual Multi-View Retrieval and Citation Support Analysis",
    text: "A Bengali question answering system that finds the right passages and checks the citation behind each answer.",
    venue: "IEEE ICCIT 2026",
    status: "Presented, oral",
  },
  {
    title: "TrustStream: Decentralized Trust and Provenance for C2PA-Compliant Digital News Streaming",
    text: "Signed, tamper-evident records for each segment of a news video.",
    venue: "IEEE ICCIT 2026",
    status: "Presented, poster",
  },
  {
    title: "Causal Provenance Chain (CPC): A Blockchain-Based Evidence Chain for Real-World Image Authenticity",
    text: "Links a photo to the evidence recorded when it was taken.",
    venue: "Engineering Reports, Wiley",
    status: "Under review",
  },
  {
    title: "CCRM: A Staleness-Bounded Gossip Protocol for Scalable Cross-Chain Verifiable Credential Revocation",
    text: "Cut message overhead by 74.9% at 50 chains in simulation.",
    venue: "",
    status: "Unpublished manuscript",
  },
];

export const awards = [
  "2nd Runner-Up, UI/UX Design Competition, AUST CSE Carnival 2025",
  "4th Position, UI/UX Segment, AUST CSE Carnival 7.0, 2026 (Team Design Euphoria)",
  "Participant, Programming Contest, Hackathon and Project Showcase, AUST CSE Carnival",
];

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sumaiya-aftab-193333271/" },
  { label: "GitHub", href: "https://github.com/prova116" },
  { label: "HackerRank", href: "https://www.hackerrank.com/sumaiya_aftab" },
  { label: "Codeforces", href: "https://codeforces.com/profile/sumaiya_aftab" },
  { label: "LeetCode", href: "https://www.leetcode.com/sumaiya_aftab" },
];
