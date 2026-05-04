import { motion } from "motion/react";
import { Github, Linkedin, Twitter, Facebook, Youtube } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Fullstack Developer";
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const current = isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);
      
      setText(current);

      if (!isDeleting && current === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && current === "") {
        setIsDeleting(false);
      }
    };

    const timer = setTimeout(handleType, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, speed]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-6xl md:text-7xl font-black text-white mb-2 tracking-tighter"
            >
              I'm Pratik Jana
            </motion.h2>

            <div className="text-4xl md:text-5xl font-black mb-6 flex items-center h-[60px]">
              <span className="text-[#ff0080] typewriter-cursor leading-tight uppercase tracking-tight">{text || "Fullstack Developer"}</span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-gray-300 text-sm md:text-base leading-relaxed mb-10 max-w-lg font-medium"
            >
              BSc Computer Science student and GATE aspirant. Passionate about algorithms, core CS subjects, and building interactive, high-performance digital systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex gap-4 mb-10"
            >
              <button className="px-10 py-3.5 bg-gradient-to-r from-[#ff0080] to-[#b3005a] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,0,128,0.4)] hover:shadow-[0_0_30px_rgba(255,0,128,0.6)] transition-all transform hover:-translate-y-0.5">
                Hire me
              </button>
              <button className="px-10 py-3.5 bg-[#121212] border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all shadow-xl">
                Let's Talk
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              {[
                { icon: <Twitter size={20} />, href: "https://x.com/Pratikjana04" },
                { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/pratik-jana-3b136a286" },
                { icon: <Github size={20} />, href: "https://github.com/CswithSymbol" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#ff0080] hover:border-[#ff0080] shadow-lg transition-all transform hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-80 h-80 md:w-[550px] md:h-[550px]"
            >
              {/* Massive Vibrant Glow */}
              <div className="absolute inset-x-0 inset-y-0 bg-[#ff0080]/20 rounded-full blur-[120px] animate-pulse" />
              
              {/* Concentric Glowing Rings */}
              <div className="absolute inset-0 rounded-full border border-[#ff0080]/30 shadow-[0_0_100px_rgba(255,0,128,0.4)]" />
              <div className="absolute inset-8 rounded-full border-2 border-[#ff0080]/50 shadow-[0_0_60px_rgba(255,0,128,0.6)]" />
              
              <div className="absolute inset-12 rounded-full overflow-hidden bg-[#0a0a0a] ring-1 ring-white/10 z-10">
                <img 
                  src="assets/my-photo.jpg" 
                  alt="Pratik Jana"
                  className="w-full h-full object-cover brightness-110 contrast-105"
                />
              </div>
              
              {/* Decorative background circle */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#ff0080]/10 to-transparent rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
