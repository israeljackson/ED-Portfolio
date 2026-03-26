import { useState } from "react";
import snack from "../assets/snack.jpg";
import tech from "../assets/tech.jpg";
import beauty from "../assets/beauty.jpg";

import WorkCard from "./WorkCard";
import WorkDetailModal from "./WorkDetailModal";

function Work() {

  const works = [
    {
      id: 1,
      client: "Cripsy Delights Nigeria",
      title: "Premium Snack Rebranding",
      description: "Create a premium, modern identity for a local snack brand competing with international players.",
      challenge: "The client had low market visibility and packaging that looked outdated compared to multinational competitors like Kellogg's and Pringles.",
      solution: "We developed a bold, colorful identity system with modern typography, vibrant packaging design, and consistent brand guidelines that elevated shelf presence.",
      results: "300% increase in retail placement requests, featured in 5 major supermarket chains, and 45% sales growth in the first quarter post-launch.",
      beforeImg: snack,
      afterImg: snack,
    },
    {
      id: 2,
      client: "PayFlow Technologies",
      title: "Tech Startup Full Identity",
      description: "Launch a fintech startup with a professional, trustworthy brand identity to compete in the Nigerian market.",
      challenge: "New brand with no recognition in a crowded fintech space. Needed to establish immediate credibility with corporate clients.",
      solution: "Created a comprehensive brand system including logo, business cards, presentation templates, and digital assets with a clean, modern aesthetic.",
      results: "Successfully secured $2M seed funding, signed 3 enterprise clients in first month, and won \"Best New Fintech Brand 2025\" award.",
      beforeImg: tech,
      afterImg: tech,
    },
    {
      id: 3,
      client: "Glow Naturals",
      title: "Beauty Product Line Launch",
      description: "Design premium packaging for a natural beauty brand targeting African women.",
      challenge: "Differentiate from mass-market products while maintaining affordability and appeal to the target demographic.",
      solution: "Developed elegant, minimalist packaging with African-inspired patterns, earthy tones, and premium finishes that communicated natural luxury.",
      results: "Sold out initial production run in 3 weeks, expanded to 15 retail locations, and gained 50K+ social media followers.",
      beforeImg: beauty,
      afterImg: beauty,
    }
  ];

  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="work" className="pt-12 bg-gray-50 pb-24 border-b border-gray-300">
      
      <h1 className="text-5xl mb-2 text-center">Selected Work</h1>
      <p className="text-gray-500 mb-16 text-center text-xl">
        Brand Identities that drive results
      </p>

      <div className="grid md:grid-cols-3 gap-8 mx-16">
        {works.map((work) => (
          <WorkCard
            key={work.id}
            work={work}
            onClick={() => setActiveProject(work)}
          />
        ))}
      </div>

      {activeProject && (
        <WorkDetailModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
      
    </section>
  );
}

export default Work;