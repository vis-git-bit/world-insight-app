import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ArrowRight, ShieldCheck } from 'lucide-react';

const ProfileCard = () => {

  const navigate = useNavigate ()
  const storedUser = JSON.parse(localStorage.getItem("user")) || { name: "Guest" };

  // Logic to check if the user is a guest
  const isGuest = storedUser.name === "Guest";
  return (
    <div className="group rounded-[2.5rem] p-8 shadow-2xl transition-all duration-300 hover:scale-[1.05] bg-linear-to-br from-emerald-50 to-teal-100 border-2 border-white">
      <div className="bg-emerald-600 w-fit p-4 rounded-2xl mb-6 shadow-lg">
        <User size={32} className="text-white" />
      </div>
      <h2 className="text-2xl font-bold text-blue-900 mb-2">My Profile</h2>
      <p className="text-blue-700 font-medium mb-4">
        {isGuest ? "Sign in to view and manage account details." : "View and manage your account details."}</p>
      
      <div className="bg-white/60 p-4 rounded-2xl border border-emerald-200 mb-8">
        <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Logged In As</p>
        <p className="text-blue-900 font-bold truncate">{storedUser.name}</p>
      </div>

     <button 
        className={`w-full font-bold rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg transition-colors 
          ${isGuest 
            ? "bg-gray-400 cursor-not-allowed opacity-70" 
            : "bg-emerald-600 hover:bg-emerald-800 text-white cursor-pointer"}`}
        onClick={() => !isGuest && navigate('/profile')}
        disabled={isGuest} // This prevents the click event
      >
        {isGuest ? "Profile Locked" : "View Profile"} <ArrowRight size={20} />
      </button>
    </div>
  );
}
export default ProfileCard;