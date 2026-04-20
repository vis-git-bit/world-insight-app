import React, { useEffect, useState } from "react";
import { 
  User, Mail, MapPin, Settings, Sun, Moon, LogOut, 
  ShieldCheck, Bell, Globe, Trash2, ChevronRight, TrendingUp, Globe2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const SettingPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const toggleTheme = () => setDark(!dark);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-x-hidden font-sans">
      
      {/* 1. LAYERED BACKGROUND EFFECTS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <h1 
          className="text-[20vw] font-black leading-none tracking-tighter opacity-10"
          style={{ color: 'transparent', WebkitTextStroke: '2px rgba(255, 255, 255, 0.4)' }}
        >
          CONFIG
        </h1>
      </div>

      {/* 2. MAIN CONTENT CONTAINER */}
      {/* Changed items-center to items-start and added pt-32 to stop the top from cutting off */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-12 flex flex-col md:flex-row items-start gap-16 grow animate-[fadeInUp_0.8s_ease-out]">
        
        {/* LEFT SIDE - IMPACT TEXT */}
        <div className="w-full md:w-1/3 text-center md:text-left md:sticky md:top-32">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <Settings className="text-sky-300 animate-spin-slow" size={28} />
            <span className="text-sky-100 font-black tracking-[0.4em] text-xs uppercase opacity-70">Control Center</span>
          </div>
          <h1 className="text-6xl md:text-8xl text-white font-black leading-tight tracking-tighter mb-6">
            User <br />
            <span className="text-sky-300">Settings</span>
          </h1>
          <p className="text-blue-100/60 text-lg font-medium">
            Fine-tune your experience and manage your global data footprint.
          </p>
        </div>

        {/* RIGHT SIDE - SCROLLABLE SETTINGS CARD */}
        <div className="w-full md:w-2/3 max-w-3xl bg-linear-to-br from-blue-50 to-sky-100 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] border-[6px] border-white/60 overflow-hidden">
          
          <div className="max-h-[75vh] overflow-y-auto p-10 space-y-10 custom-scrollbar">
            
            {/* SECTION 1: PROFILE PROFILE INFO */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b-2 border-blue-200/50 pb-4">
                <User className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-blue-900 uppercase tracking-tight">Identity</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/60 p-5 rounded-2xl border border-blue-100">
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Full Name</p>
                  <p className="text-blue-900 font-bold">{user?.name || "Guest Intelligence"}</p>
                </div>
                <div className="bg-white/60 p-5 rounded-2xl border border-blue-100">
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Email Node</p>
                  <p className="text-blue-900 font-bold">{user?.email || "anonymous@node.com"}</p>
                </div>
              </div>
            </section>

            {/* SECTION 2: APPEARANCE & LOCALES (RESTORED) */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b-2 border-blue-200/50 pb-4">
                <Globe className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-blue-900 uppercase tracking-tight">Interface Preferences</h2>
              </div>
              
              <div className="space-y-4">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between bg-white/60 p-5 rounded-2xl border border-blue-100 group hover:border-blue-400 transition-all">
                  <div>
                    <p className="text-blue-900 font-black text-sm">Visual Theme</p>
                    <p className="text-blue-400 text-xs">Switch between light and obsidian modes</p>
                  </div>
                  <button 
                    onClick={toggleTheme}
                    className="flex items-center gap-3 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-black text-xs hover:bg-blue-800 transition-transform active:scale-95"
                  >
                    {dark ? <Sun size={16} /> : <Moon size={16} />}
                    {dark ? "LIGHT" : "DARK"}
                  </button>
                </div>

                {/* Dashboard Toggles */}
                <div className="bg-white/60 p-6 rounded-3xl border border-blue-100 space-y-4">
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Visibility Modules</p>
                  <div className="flex flex-wrap gap-6">
                    {["Show News", "Show Currency", "Market Ticker"].map((item) => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500" />
                        <span className="text-blue-900 font-bold text-sm group-hover:text-blue-600 transition-colors">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* DANGER ZONE */}
            <div className="pt-6 flex justify-center items-center gap-4">
              <button
                onClick={handleLogout}
                className="w-50 bg-red-100 hover:bg-red-200 text-red-600 font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 border border-red-200"
              >
                LOGOUT SESSION <LogOut size={18} />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* 3. FOOTER */}
      <div className="w-full animate-[fadeInUp_1.2s_ease-out] relative z-20">
        <Footer />
      </div>

      {/* DECORATIVE GLOBE */}
      <div className="fixed -bottom-40 -left-40 text-white/5 hidden lg:block animate-[spin_240s_linear_infinite] pointer-events-none">
        <Globe2 size={700} strokeWidth={0.5} />
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(37, 99, 235, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(37, 99, 235, 0.5); }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-spin-slow { animation: spin 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default SettingPage;