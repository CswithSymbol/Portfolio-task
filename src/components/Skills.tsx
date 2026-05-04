import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Technical",
    skills: [
      { name: "C / C++", level: 90 },
      { name: "Java", level: 80 },
      { name: "Python", level: 75 },
    ]
  },
  {
    title: "Web Development",
    skills: [
      { name: "React & Vite", level: 90 },
      { name: "Node.js & Express", level: 85 },
      { name: "Tailwind CSS", level: 95 },
    ]
  },
  {
    title: "Core CS",
    skills: [
      { name: "Data Structures", level: 95 },
      { name: "Algorithms", level: 90 },
      { name: "Operating Systems", level: 85 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#080808] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter uppercase">
            My <span className="text-[#ff0080]">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-[#121212] p-8 md:p-10 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0080]/5 blur-3xl -mr-16 -mt-16 group-hover:bg-[#ff0080]/10 transition-colors" />
              <h3 className="text-xl font-bold text-white mb-10 tracking-tight flex items-center gap-4">
                <span className="w-2 h-2 bg-[#ff0080] rounded-full shadow-[0_0_10px_#ff0080]" />
                {category.title}
              </h3>
              
              <div className="space-y-12">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="relative">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{skill.name}</span>
                      <span className="text-sm font-black text-white font-mono">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[#ff0080] to-[#ff4da6] rounded-full relative"
                      >
                        {/* Glow effect on the bar */}
                        <div className="absolute inset-0 shadow-[0_0_15px_rgba(255,0,128,0.8)]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
