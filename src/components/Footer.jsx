import React from 'react'
import { Globe, Github, Twitter, Cpu } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="w-full py-10 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-4xl p-8 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl text-blue-600 shadow-lg">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-white font-black tracking-tighter text-xl">WORLD INSIGHT</h3>
              <p className="text-blue-100/40 text-[10px] font-bold uppercase tracking-widest">Intelligence Portal © 2026</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-10 text-white/60 font-black text-[10px] uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">API Status</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            <button className="bg-white/5 hover:bg-white/20 p-3 rounded-xl text-white transition-all"><Github size={20}/></button>
            <button className="bg-white/5 hover:bg-white/20 p-3 rounded-xl text-white transition-all"><Twitter size={20}/></button>
            <button className="bg-white/5 hover:bg-white/20 p-3 rounded-xl text-white transition-all"><Cpu size={20}/></button>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer