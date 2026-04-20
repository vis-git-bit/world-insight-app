import React, { useEffect } from 'react'; // 1. Added useEffect
import { Globe2, Activity } from 'lucide-react';
import CurrencyConverterCard from '../components/Cards/ConvertingCurrency';
import PostCard from '../components/Cards/PostCard';
import ProfileCard from '../components/Cards/ProfileCard';
import SettingsCard from '../components/Cards/SettingCard';
import Footer from '../components/Footer';

const Home = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const displayName = storedUser ? storedUser.name : "Explorer";

  // 2. Force scroll to top when the component loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    /* 3. Added 'scroll-smooth' to the main container */
    <div className="relative min-h-screen w-full flex flex-col bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-x-hidden font-sans scroll-smooth">
      
      {/* Dynamic Background Elements */}
      <div className="absolute -bottom-40 -left-40 text-white/5 hidden lg:block animate-[spin_150s_linear_infinite] pointer-events-none">
        <Globe2 size={800} strokeWidth={1} />
      </div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-white/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />

      {/* Main Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col items-center grow w-full">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-[fadeInDown_0.8s_ease-out]">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="h-px w-12 bg-sky-300/50" />
            <Activity size={20} className="text-sky-300 animate-pulse" />
            <span className="text-sky-200 font-bold uppercase tracking-[0.4em] text-xs">Live Intelligence</span>
            <div className="h-px w-12 bg-sky-300/50" />
          </div>
          
          <h1 className="text-6xl md:text-8xl text-white font-black mb-6 tracking-tighter">
            Welcome, <span className="text-sky-300 italic font-medium">{displayName}</span>
          </h1>
          <p className="text-blue-50 text-xl font-medium opacity-70 max-w-2xl mx-auto leading-relaxed">
            Your global command center for real-time currency conversion and world news updates.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 animate-[fadeInUp_1s_ease-out]">
          <CurrencyConverterCard />
          <PostCard />
          <ProfileCard />
          <SettingsCard />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full animate-[fadeInUp_1.4s_ease-out] relative z-20">
        <Footer />
      </div>

      <style>{`
        /* 4. Global smooth scroll backup */
        html {
          scroll-behavior: smooth;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default Home;