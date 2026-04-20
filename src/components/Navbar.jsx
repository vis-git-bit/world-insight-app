import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Globe, Home, TrendingUp, Globe2, Settings, User, LogOut, ShieldAlert } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(""); //stores username 
  const [role, setRole] = useState(""); //stores role

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);

    // check if user exists and set name for either user or admin
    if (storedUser && (storedRole === "user" || storedRole === "admin")) {
      setUsername(storedUser.name);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-lg">
      
      {/* Subtle Blue Accents (Matching your corner design) */}
      <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-blue-100/30 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-32 h-full bg-linear-to-r from-blue-100/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center relative z-10">
        
        {/* LOGO */}
        <Link to="/home" className="flex items-center gap-3 group transition-transform active:scale-95">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200 group-hover:bg-blue-700 transition-colors">
            <Globe className="text-white animate-[spin_10s_linear_infinite]" size={24} />
          </div>
          <span className="text-xl font-black text-blue-900 tracking-tight">
            WORLD<span className="text-blue-500">INSIGHT</span>
          </span>
        </Link>

        {/* NAV LINKS (With subtle hover effects) */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: "Home", icon: <Home size={18} />, path: "/home" },
            { name: "Currency", icon: <TrendingUp size={18} />, path: "/currency" },
            { name: "World", icon: <Globe2 size={18} />, path: "/post" },
            { name: "Settings", icon: <Settings size={18} />, path: "/settings" },
          ].map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="flex items-center gap-1.5 text-blue-900/70 font-bold text-sm uppercase tracking-widest hover:text-blue-600 transition-all hover:-translate-y-0.5"
            >
              <span className="text-blue-500">{link.icon}</span>
              {link.name}
            </Link>
          ))}

          {/* 🛡️ ACTIVITY LINK (Only for Admin) */}
          {role === "admin" && (
            <Link
              to="/activity"
              className="flex items-center gap-1.5 text-red-600 font-black text-sm uppercase tracking-widest hover:text-red-700 transition-all hover:-translate-y-0.5"
            >
              <ShieldAlert size={18} className="animate-pulse" />
              Activity
            </Link>
          )}
        </div>

        {/* RIGHT SIDE: DYNAMIC USER SECTION */}
        <div className="flex items-center gap-4">
          
          {/* 👤 Guest Role */}
          {role === "guest" && (
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-blue-900 font-bold text-sm uppercase tracking-tighter">Guest Mode</span>
              <button 
                onClick={() => navigate("/")}
                className="ml-2 text-xs font-black text-blue-600 hover:underline"
              >
                Login
              </button>
            </div>
          )}

          {/* 👤 Logged In User or Admin */}
          {(role === "user" || role === "admin") && username && (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-1.5 rounded-2xl border border-blue-100 shadow-sm">
                <User className={role === "admin" ? "text-red-500 fill-red-100" : "text-blue-600 fill-blue-100"} size={18} />
                <span className="text-blue-900 font-bold text-sm">{username}</span>
              </div>

              <button
                onClick={handleLogout}
                className="group bg-red-50 hover:bg-red-500 text-red-500 hover:text-white p-2.5 rounded-xl transition-all active:scale-90 border border-red-100 shadow-sm cursor-pointer"
                title="Logout"
              >
                <LogOut size={20} /> 
              </button>
            </div>
          )}

          {/* 🔐 Initial State (If someone clears storage) */}
          {!role && (
            <button 
              onClick={() => navigate("/")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              Sign In
            </button>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;