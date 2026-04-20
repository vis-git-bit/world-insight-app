import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Newspaper, ArrowRight, Zap } from 'lucide-react';

const PostCard = () => {
  const navigate = useNavigate();
  return (
    <div className="group rounded-[2.5rem] p-8 shadow-2xl transition-all duration-300 hover:scale-[1.05] bg-linear-to-br from-cyan-100 to-sky-200 border-2 border-white">
      <div className="bg-cyan-600 w-fit p-4 rounded-2xl mb-6 shadow-lg">
        <Newspaper size={32} className="text-white" />
      </div>
      <h2 className="text-2xl font-bold text-blue-900 mb-2">Latest News</h2>
      <p className="text-blue-700 font-medium mb-6">Read the latest global headlines and market updates.</p>
      
      <div className="flex flex-col gap-1 mb-8">
        <div className="h-1 w-12 bg-cyan-500 rounded-full" />
        <p className="text-xs font-bold text-cyan-700 uppercase">Live Updates Enabled</p>
      </div>

      <button
        className="w-full bg-cyan-600 hover:bg-cyan-800 text-white font-bold rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
        onClick={() => navigate('/post')}
      >
        View Posts <ArrowRight size={20} />
      </button>
    </div>
  );
};

export default PostCard;