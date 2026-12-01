import RevealOnScroll from "../Ui/RevealOnScroll";

function GithubStats() {
  return (
    <section
      id="github"
      className="min-h-screen font-mono flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="max-w-3xl text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600 bg-clip-text text-transparent text-center">
            GitHub Analytics
          </h2>

          <div className="flex flex-wrap justify-center gap-6 mb-6">
            <img
              src="https://github-readme-stats.vercel.app/api?username=prova116&show_icons=true&theme=github_dark&hide_border=true&count_private=true"
              alt="prova116 GitHub stats"
              className="rounded-xl w-full sm:w-[380px]"
              loading="lazy"
            />
            <img
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=prova116&layout=compact&theme=github_dark&hide_border=true"
              alt="prova116 top languages"
              className="rounded-xl w-full sm:w-[380px]"
              loading="lazy"
            />
          </div>

          <div className="flex justify-center mb-6">
            <img
              src="https://github-readme-streak-stats.herokuapp.com/?user=prova116&theme=github-dark-blue&hide_border=true"
              alt="prova116 GitHub streak"
              className="rounded-xl w-full sm:w-[780px]"
              loading="lazy"
            />
          </div>

          <div className="flex justify-center mb-6">
            <img
              src="https://github-readme-activity-graph.vercel.app/graph?username=prova116&theme=github-compact&hide_border=true&area=true"
              alt="prova116 contribution activity graph"
              className="rounded-xl w-full"
              loading="lazy"
            />
          </div>

          <div className="flex justify-center">
            <img
              src="https://raw.githubusercontent.com/prova116/prova116/output/github-contribution-grid-snake-dark.svg"
              alt="prova116 contribution snake"
              className="rounded-xl w-full"
              loading="lazy"
            />
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default GithubStats;
