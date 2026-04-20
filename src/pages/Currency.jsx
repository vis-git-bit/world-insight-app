import React from 'react'
import CurrencyCard from '../components/CurrencyCard'
import { Globe2, TrendingUp, ShieldCheck, BarChart3 } from 'lucide-react'
import Footer from '../components/Footer' // 1. Import Footer

const Currency = () => {
  return (
    // Changed flex-col to allow footer to flow below the center content
    <div className="relative min-h-screen w-full flex flex-col items-center bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-x-hidden font-sans">
      
      {/* 1. LAYERED BACKGROUND EFFECTS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)] pointer-events-none" />

      {/* 2. THE GIANT OUTLINE WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <h1 
          className="text-[22vw] font-black leading-none tracking-tighter opacity-20"
          style={{
            color: 'transparent',
            WebkitTextStroke: '2px rgba(255, 255, 255, 0.4)',
          }}
        >
          WORLD
        </h1>
      </div>

      {/* 3. TOP MARKET TICKER */}
      <div className="absolute top-28 w-full hidden md:flex justify-center gap-8 opacity-80 animate-[fadeInDown_0.8s_ease-out] z-20">
        <div className="flex items-center gap-2 text-white text-[10px] font-black uppercase tracking-widest bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          USD/INR 83.24
        </div>
        <div className="flex items-center gap-2 text-white text-[10px] font-black uppercase tracking-widest bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
          EUR/USD 1.08
        </div>
        <div className="flex items-center gap-2 text-white text-[10px] font-black uppercase tracking-widest bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-sky-300 rounded-full" />
          BTC/USD 64.1K
        </div>
      </div>

      {/* 4. SIDE DASHBOARD INSIGHTS */}
      <div className="absolute left-16 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-14 w-60 animate-[fadeInLeft_1s_ease-out] z-20">
        <div className="group space-y-4">
          <BarChart3 className="text-sky-200 opacity-60 group-hover:opacity-100 transition-opacity" size={28} />
          <h4 className="text-white font-bold text-sm tracking-tight uppercase">Market Volume</h4>
          <p className="text-white/40 text-xs leading-relaxed">Global trade volume has surged by 4.2% in the last session, reflecting high liquidity.</p>
        </div>
        <div className="h-px w-12 bg-white/20" />
        <div className="group space-y-4">
          <ShieldCheck className="text-sky-200 opacity-60 group-hover:opacity-100 transition-opacity" size={28} />
          <h4 className="text-white font-bold text-sm tracking-tight uppercase">Security Layer</h4>
          <p className="text-white/40 text-xs leading-relaxed">Transactions and data fetches are encrypted with 256-bit SSL protocols.</p>
        </div>
      </div>

      {/* 5. DECORATIVE GLOBE AXIS */}
      <div className="absolute -bottom-40 -right-40 text-white/5 hidden lg:block animate-[spin_200s_linear_infinite] pointer-events-none">
        <Globe2 size={800} strokeWidth={0.5} />
      </div>

      {/* 6. MAIN CONTENT AREA */}
      <div className="grow flex items-center justify-center pt-40 pb-20 relative z-10 w-full">
        <div className="animate-[fadeInUp_1s_ease-out]">
            <CurrencyCard />
        </div>
      </div>

      {/* 7. ANIMATED FOOTER SECTION */}
      <div className="w-full animate-[fadeInUp_1.2s_ease-out]">
        <Footer />
      </div>

      {/* ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 0.8; transform: translateY(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Currency;