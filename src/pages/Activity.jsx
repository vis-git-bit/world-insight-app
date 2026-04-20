import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, Clock, User, Newspaper, Globe, ShieldAlert, ArrowLeft } from "lucide-react";

const ActivityLog = () => {
  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Basic Security: Check if admin
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/home");
      return;
    }

    // Basic Mock Data: Details about news and system actions
    const data = [
      { id: 1, type: "news", title: "New News Added: 'Tech Stocks Rise'", user: "Admin_Alpha", time: "5 mins ago", detail: "Category: Technology" },
      { id: 2, type: "login", title: "User Login: John Doe", user: "System", time: "12 mins ago", detail: "IP: 192.168.1.1" },
      { id: 3, type: "news", title: "News Deleted: 'Old Market Report'", user: "Admin_Alpha", time: "1 hour ago", detail: "ID: #9902" },
      { id: 4, type: "system", title: "Currency API Synced", user: "Auto_Bot", time: "2 hours ago", detail: "Rates updated for 168 currencies" },
      { id: 5, type: "news", title: "News Edited: 'Oil Prices Drop'", user: "Admin_Alpha", time: "4 hours ago", detail: "Updated description and image" },
      { id: 6, type: "security", title: "Admin Password Changed", user: "Admin_Alpha", time: "Yesterday", detail: "Security status: Verified" },
    ];
    setActivities(data);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white pt-28 pb-10 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Simple Header */}
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-black text-blue-900 uppercase tracking-tighter flex items-center gap-2">
              <Activity className="text-blue-600" /> System Activities
            </h1>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-1">Full Tracking History</p>
          </div>
          <button 
            onClick={() => navigate("/home")}
            className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold text-xs uppercase cursor-pointer hover:bg-blue-100 transition-all"
          >
            <ArrowLeft size={16} /> Exit
          </button>
        </div>

        {/* Activity List */}
        <div className="space-y-4">
          {activities.map((item) => (
            <div key={item.id} className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div className="flex items-center gap-4">
                {/* Dynamic Icon based on type */}
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  {item.type === "news" && <Newspaper className="text-blue-500" size={20} />}
                  {item.type === "login" && <User className="text-emerald-500" size={20} />}
                  {item.type === "system" && <Globe className="text-purple-500" size={20} />}
                  {item.type === "security" && <ShieldAlert className="text-red-500" size={20} />}
                </div>

                <div>
                  <h3 className="text-blue-900 font-bold text-md leading-tight">{item.title}</h3>
                  <p className="text-gray-400 text-[11px] font-bold uppercase tracking-wider mt-1">{item.detail}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-right">
                <div className="hidden sm:block">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Operator</p>
                  <p className="text-blue-900 font-bold text-xs">{item.user}</p>
                </div>
                <div className="min-w-20">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest text-right flex items-center justify-end gap-1">
                    <Clock size={10} /> {item.time}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-10 text-center">
          <p className="text-gray-300 text-[10px] font-black uppercase tracking-[0.5em]">End of activity log</p>
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;