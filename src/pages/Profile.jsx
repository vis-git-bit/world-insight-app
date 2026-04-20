import React, { useEffect, useState } from 'react';
import { 
  User, 
  Users,
  Shield, 
  MapPin, 
  Mail, 
  Lock, 
  Heart, 
  Globe2 
} from 'lucide-react';
import Footer from '../components/Footer';

const Profile = () => {
  const [user, setUser] = useState(null);  //store logged in userdata

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const interestsList =
  user && user.interests
    ? user.interests.map((interest, index) => (
        <span 
          key={index}
          className="bg-white border-2 border-blue-100 text-blue-600 px-5 py-2 rounded-xl text-xs font-black uppercase shadow-sm"
        >
          {interest}
        </span>
      ))
    : <span className="text-blue-400 text-xs italic">No interests mapped to registry</span>;

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-x-hidden pt-28">
      
      {/* 1. BACKGROUND WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <h1 className="text-[25vw] font-black text-white/5 leading-none tracking-tighter uppercase">
          Identity
        </h1>
      </div>

      {/* 2. MAIN PROFILE CARD */}
      <div className="grow flex flex-col items-center px-6 relative z-10">
        <div className="w-full max-w-5xl bg-linear-to-br from-blue-50 to-sky-100 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.4)] border-[6px] border-white/60 overflow-hidden mb-20">
          
          {/* Header Banner */}
          <div className="relative h-44 bg-blue-600 flex items-end justify-center">
            <div className="absolute -bottom-16 w-32 h-32 bg-white rounded-full border-[6px] border-white shadow-xl flex items-center justify-center text-blue-600">
               <User size={64} strokeWidth={2.5} />
            </div>
          </div>

          <div className="pt-20 pb-12 px-10">
            {/* Name & Title */}
            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-blue-900 tracking-tighter uppercase">
                {user?.name}
              </h2>
              <p className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.3em] mt-2">
                Verified Intelligence Node
              </p>
            </div>
            
            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              
              {/* Email */}
              <div className="bg-white/40 p-5 rounded-2xl border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md">
                  <Mail size={18}/>
                </div>
                <div className="overflow-hidden">
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Email Address</p>
                  <p className="text-blue-900 font-bold truncate">{user?.email}</p>
                </div>
              </div>

              {/* Password */}
              <div className="bg-white/40 p-5 rounded-2xl border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md">
                  <Lock size={18}/>
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Security Access</p>
                  <p className="text-blue-900 font-black tracking-widest">{user?.password}</p>
                </div>
              </div>

              {/* Location */}
              <div className="bg-white/40 p-5 rounded-2xl border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md">
                  <MapPin size={18}/>
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Registry Location</p>
                  <p className="text-blue-900 font-bold">{user?.city}</p>
                </div>
              </div>

              {/* Gender (Using 'Users' icon for maximum compatibility) */}
              <div className="bg-white/40 p-5 rounded-2xl border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md">
                  <Users size={18}/>
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Gender Orientation</p>
                  <p className="text-blue-900 font-bold capitalize">{user?.gender}</p>
                </div>
              </div>
            </div>

            {/* Interests Section */}
            <div className="mt-8 p-8 bg-blue-900/5 rounded-[2.5rem] border-2 border-dashed border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-blue-600 fill-blue-600" size={20} />
                <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest">Primary Interests</h3>
              </div>
              
              <div className="flex flex-wrap gap-3"> 
                {interestsList}
              </div>
            </div>

            {/* Badge */}
            <div className="mt-10 flex items-center justify-center gap-2 opacity-40">
              <Shield size={14} className="text-blue-900" />
              <p className="text-[10px] font-black text-blue-900 uppercase tracking-[0.2em]">Alpha-Node Authentication Verified</p>
            </div>

          </div>
        </div>
      </div>

      {/* 3. SCREEN-LEVEL FOOTER */}
      <Footer />

      {/* DECORATIVE ROTATING GLOBE */}
      <div className="fixed -bottom-40 -left-40 text-white/5 hidden lg:block animate-[spin_300s_linear_infinite] pointer-events-none">
        <Globe2 size={700} strokeWidth={0.5} />
      </div>

    </div>
  );
};

export default Profile;