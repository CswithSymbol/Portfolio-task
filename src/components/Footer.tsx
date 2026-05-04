import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div>
            <span className="text-3xl font-display font-black tracking-tight text-white uppercase">
              Pratik
            </span>
            <p className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-bold mt-4">© {currentYear} Creative Developer — All rights reserved.</p>
          </div>

          <div className="flex flex-col items-end gap-6 text-right">
            <div className="flex items-center gap-8">
              <a href="https://x.com/Pratikjana04" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-[#ff0080] transition-colors">Twitter</a>
              <a href="https://github.com/CswithSymbol" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-[#ff0080] transition-colors">Github</a>
              <a href="https://www.linkedin.com/in/pratik-jana-3b136a286" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-[#ff0080] transition-colors">Linkedin</a>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono text-white/10 uppercase tracking-widest italic">
              Digital Signature: Pratik Jana
              <Heart size={10} className="text-[#ff0080] fill-[#ff0080] opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
