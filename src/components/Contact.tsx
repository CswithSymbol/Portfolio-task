import { motion } from "motion/react";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter uppercase leading-[0.8] text-white">
              Let's <br />
              <span className="text-[#ff0080] italic">Work</span>.
            </h2>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.5em] mb-16 font-bold">Inquiries & Collaborations</p>
            
            <div className="space-y-4">
              {[
                { label: "Email", value: "pratikjana90215@gmail.com", icon: <Mail size={16} /> },
                { label: "Twitter", value: "@Pratikjana04", icon: <MessageSquare size={16} /> },
                { label: "Location", value: "Kolkata, India", icon: <MapPin size={16} /> }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-6 p-6 border border-white/5 bg-white/5 hover:bg-white/10 transition-all group">
                  <div className="text-[#ff0080]">{item.icon}</div>
                  <div>
                    <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-sm font-bold uppercase tracking-wider text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#111] p-12 rounded-2xl border border-white/5 shadow-[0_0_50px_rgba(255,0,128,0.05)]"
          >
            <h3 className="text-white text-2xl font-black uppercase tracking-tighter mb-8">Send Intelligence</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-6 text-white">
                <div>
                  <label className="block text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Subject Name</label>
                  <input 
                    type="text" 
                    placeholder="IDENTIFY"
                    className="w-full px-0 py-4 border-b-2 border-white/10 focus:outline-none focus:border-[#ff0080] transition-all bg-transparent font-bold uppercase placeholder:text-white/10"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Digital Address</label>
                  <input 
                    type="email" 
                    placeholder="EMAIL@DOMAIN.COM"
                    className="w-full px-0 py-4 border-b-2 border-white/10 focus:outline-none focus:border-[#ff0080] transition-all bg-transparent font-bold uppercase placeholder:text-white/10"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">The Message</label>
                  <textarea 
                    rows={3} 
                    placeholder="TRANSMIT YOUR THOUGHTS"
                    className="w-full px-0 py-4 border-b-2 border-white/10 focus:outline-none focus:border-[#ff0080] transition-all bg-transparent font-bold uppercase placeholder:text-white/10 resize-none"
                  />
                </div>
              </div>
              <button className="w-full py-6 bg-[#ff0080] text-white text-[11px] font-black uppercase tracking-[0.3em] hover:brightness-110 pink-button-shadow transition-all flex items-center justify-center gap-4 group">
                Transmit Info
                <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
