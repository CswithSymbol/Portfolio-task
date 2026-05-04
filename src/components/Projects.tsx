import { motion } from "motion/react";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Cloud",
    description: "A full-featured e-commerce platform with real-time inventory management and Stripe integration.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Prisma", "Stripe", "Tailwind"],
    github: "#",
    demo: "#"
  },
  {
    title: "AI Image Generator",
    description: "Creative tool that uses DALL-E and Midjourney APIs to generate art based on user prompts.",
    image: "https://images.unsplash.com/photo-1675271591211-126ad94e495d?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "OpenAI", "Node.js", "Cloudinary"],
    github: "#",
    demo: "#"
  },
  {
    title: "Finance Tracker Pro",
    description: "Personal finance dashboard with data visualization, expense categorization, and multi-currency support.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["TypeScript", "Recharts", "Supabase", "Express"],
    github: "#",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#080808] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.8]">
              Latest<br />
              <span className="text-[#ff0080]">Projects</span>
            </h2>
            <p className="text-white/40 text-lg uppercase tracking-widest leading-relaxed">
              Synthesizing code and design into singular digital artifacts.
            </p>
          </div>
          <button className="px-10 py-5 border border-[#ff0080] text-[10px] text-[#ff0080] font-bold uppercase tracking-[0.2em] hover:bg-[#ff0080] hover:text-white transition-all flex items-center gap-4 group">
            View Archives <Layers size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative flex flex-col h-full bg-[#080808] overflow-hidden"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-[#ff0080]/10 transition-colors duration-500"></div>
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex gap-4 mb-6 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#ff0080]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 group-hover:text-[#ff0080] transition-colors">{project.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-auto uppercase tracking-wider">{project.description}</p>
                <div className="flex gap-8 pt-10 mt-10 border-t border-white/10">
                  <a href={project.demo} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:text-[#ff0080] transition-colors">
                    <ExternalLink size={14} /> Live
                  </a>
                  <a href={project.github} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
                    <Github size={14} /> Git
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
