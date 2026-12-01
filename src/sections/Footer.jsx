import { SlSocialLinkedin } from "react-icons/sl";
import { FaSquareGithub, FaInstagram } from "react-icons/fa6";
import { SiLeetcode, SiCodeforces, SiHackerrank } from "react-icons/si";

function Footer() {
  const socials = [
    {
      href: "https://www.linkedin.com/in/sumaiya-aftab-193333271/",
      icon: <SlSocialLinkedin />,
      bg: "bg-blue-700",
      label: "LinkedIn",
    },
    {
      href: "https://github.com/prova116",
      icon: <FaSquareGithub />,
      bg: "bg-gray-800",
      label: "GitHub",
    },
    {
      href: "https://instagram.com/_sumaiya_prova",
      icon: <FaInstagram />,
      bg: "bg-pink-600",
      label: "Instagram",
    },
    {
      href: "https://www.hackerrank.com/sumaiya_aftab",
      icon: <SiHackerrank />,
      bg: "bg-green-600",
      label: "HackerRank",
    },
    {
      href: "https://codeforces.com/profile/sumaiya_aftab",
      icon: <SiCodeforces />,
      bg: "bg-red-600",
      label: "Codeforces",
    },
    {
      href: "https://www.leetcode.com/sumaiya_aftab",
      icon: <SiLeetcode />,
      bg: "bg-yellow-600",
      label: "LeetCode",
    },
  ];

  return (
    <footer>
      <div className="min-h-[100px] flex flex-col justify-center gap-6 text-center text-lg text-gray-300 font-mono mb-10 ">
        <div className="flex gap-6 p-4 flex-wrap justify-center text-white ">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className={`border p-2 text-2xl rounded hover:-translate-y-2 transition-all ${social.bg} text-white`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.icon}
            </a>
          ))}
        </div>
        <p>© 2026 Sumaiya Aftab Prova. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
