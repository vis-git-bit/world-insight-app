import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, ArrowRight, Lock } from 'lucide-react';

const SettingsCard = () => {
  const navigate = useNavigate();
  
  // 1. Get user data - matching ProfileCard logic
  const storedUser = JSON.parse(localStorage.getItem("user")) || { name: "Guest" };

  // 2. Logic to check if the user is a guest (consistent with your ProfileCard)
  const isGuest = storedUser.name === "Guest";

  return (
    <div className={`group rounded-[2.5rem] p-8 shadow-2xl transition-all duration-300 ${!isGuest ? 'hover:scale-[1.05]' : ''} bg-linear-to-br from-orange-50 to-amber-100 border-2 border-white`}>
      
      {/* Dynamic Icon Box */}
      <div className={`${isGuest ? 'bg-gray-400' : 'bg-orange-500'} w-fit p-4 rounded-2xl mb-6 shadow-lg`}>
        {isGuest ? <Lock size={32} className="text-white" /> : <Settings size={32} className="text-white" />}
      </div>

      <h2 className="text-2xl font-bold text-blue-900 mb-2">Settings</h2>
      
      <p className="text-blue-700 font-medium mb-4">
        {isGuest ? "Sign in to customize your app preferences." : "Customize your experience and app preferences."}
      </p>
      
      {/* Information Box - Same style as ProfileCard */}
      <div className="bg-white/60 p-4 rounded-2xl border border-orange-200 mb-8">
        <p className="text-[10px] font-black text-orange-800 uppercase tracking-widest">Access Level</p>
        <p className="text-blue-900 font-bold truncate">{isGuest ? "Guest Mode" : "Full Access"}</p>
      </div>

      {/* Button with conditional styling and disabled state */}
      <button 
        className={`w-full font-bold rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg transition-colors 
          ${isGuest 
            ? "bg-gray-400 cursor-not-allowed opacity-70 text-white" 
            : "bg-orange-600 hover:bg-orange-800 text-white cursor-pointer"}`}
        onClick={() => !isGuest && navigate('/settings')}
        disabled={isGuest} 
      >
        {isGuest ? "Settings Locked" : "Go to Settings"} <ArrowRight size={20} />
      </button>
    </div>
  );
}

export default SettingsCard;