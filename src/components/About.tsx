import { motion } from "motion/react";

export default function About() {
  const experiences = [
    {
      year: "2024 - Present",
      role: "GATE Aspirant",
      company: "Self-Preparation",
      description: "Intensive focus on core Computer Science subjects including Algorithms, OS, DBMS, and TOC."
    },
    {
      year: "2023 - 2024",
      role: "Web Development Intern",
      company: "Open Source Projects",
      description: "Contributing to various fullstack projects and building personal portfolio applications."
    }
  ];

  const education = [
    {
      year: "2023 - 2027",
      degree: "Bachelor of Science",
      institution: "Midnapore College",
      description: "Focusing on core computer science subjects, algorithms, and software development with high academic standards."
    },
    {
      year: "2021 - 2023",
      degree: "Higher Secondary",
      institution: "WBCHSE Board",
      description: "Completed higher secondary education with a focus on Science and Mathematics."
    }
  ];

  return (
    <section id="about" className="py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32 max-w-3xl"
        >
          <h2 className="text-5xl font-black mb-12 tracking-tight text-white uppercase">
            About <span className="text-[#ff0080]">Me</span>
          </h2>
          <div className="text-gray-400 space-y-6">
            <p className="text-xl leading-relaxed text-white font-medium">
              I am a BSc Computer Science student and a GATE aspirant, with a strong foundation in data structures, algorithms, and core CS subjects.
            </p>
            <p className="leading-relaxed">
              My preparation has strengthened my problem-solving abilities and analytical thinking. I specialize in creating responsive, performant, and user-friendly applications using modern web technologies.
            </p>
          </div>
        </motion.div>

        {/* Education Section */}
        <div id="education" className="mb-32">
          <h2 className="text-5xl font-black text-center text-white uppercase mb-20 tracking-tighter">
            My <span className="text-[#ff0080]">Education</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#121212] p-8 rounded-[2rem] border border-[#ff0080]/30 shadow-[0_0_40px_rgba(255,0,128,0.15)] hover:border-[#ff0080] hover:shadow-[0_0_50px_rgba(255,0,128,0.3)] transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0080]/5 blur-3xl -mr-16 -mt-16 group-hover:bg-[#ff0080]/10 transition-colors" />
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-bold text-[#ff0080] uppercase tracking-[0.3em]">{edu.year}</span>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-[#ff0080]/50 to-transparent" />
                </div>
                <h4 className="text-2xl font-black text-white uppercase mb-2 group-hover:text-[#ff0080] transition-colors tracking-tight">{edu.degree}</h4>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-4">{edu.institution}</p>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div>
          <h2 className="text-5xl font-black text-center text-white uppercase mb-20 tracking-tighter">
            Work <span className="text-[#ff0080]">Experience</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#121212] p-8 rounded-[2rem] border border-[#ff0080]/30 shadow-[0_0_40px_rgba(255,0,128,0.15)] hover:border-[#ff0080] hover:shadow-[0_0_50px_rgba(255,0,128,0.3)] transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0080]/5 blur-3xl -mr-16 -mt-16 group-hover:bg-[#ff0080]/10 transition-colors" />
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-bold text-[#ff0080] uppercase tracking-[0.3em]">{exp.year}</span>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-[#ff0080]/50 to-transparent" />
                </div>
                <h4 className="text-2xl font-black text-white uppercase mb-2 group-hover:text-[#ff0080] transition-colors tracking-tight">{exp.role}</h4>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-4">{exp.company}</p>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
