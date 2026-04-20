import React, { useEffect, useState } from "react";
import { User, Clock, Globe, Newspaper, TrendingUp, Globe2 } from "lucide-react";
import Footer from "../components/Footer"; // Import Footer

const pagesize = 9; 

const Post = () => {
  const [articles, setArticles] = useState([]); //store all news
  const [shown, setShown] = useState(pagesize);  //how many articles to show
  const [isReady, setIsReady] = useState(false); // New state to prevent footer glitching

  useEffect(() => {
    // 1. Reset scroll to top immediately on page load
    window.scrollTo(0, 0);

    const storedNews = localStorage.getItem("news");  //check if there any news
    if (storedNews) {  //if yes then,
      setArticles(JSON.parse(storedNews));  //load from localstorage
      setIsReady(true);
    } else {
      fetch(
        "https://newsapi.org/v2/everything?q=oil%20OR%20war%20OR%20politics&language=en&pageSize=30&apiKey=a34c106d79464ef0bba8c4daff768d15"
      )
        .then((res) => res.json())
        .then((data) => {
          setArticles(data.articles || []);
          localStorage.setItem("news", JSON.stringify(data.articles));
          setIsReady(true);
        })
        .catch((err) => {
          console.error(err);
          setIsReady(true);
        });
    }
  }, []);

  //// Toggle how many articles are visible (load more / reset)
  const handleToggle = () => {
    if (shown >= articles.length) {  //check if all article is already showsn or not
      setShown(pagesize);   //if shown then reset and shows only page size (9) articles
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {   
      setShown(shown + pagesize);  //if not then load more
    }
  };

  // Get only the number of articles to display based on 'shown'
  const visibleArticles = articles.slice(0, shown);  // Take only first shown number of articles

  return (
    // Added scroll-smooth and min-h-screen to ensure the background stays solid
    <div className="relative min-h-screen w-full flex flex-col bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-x-hidden pt-24 scroll-smooth">
      
      {/* 1. LAYERED BACKGROUND EFFECTS (Consistent with Currency Page) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)] pointer-events-none" />
      
      {/* GIANT OUTLINE WATERMARK */}
      <div className="fixed inset-0 flex items-center justify-center select-none pointer-events-none">
        <h1 
          className="text-[20vw] font-black leading-none tracking-tighter opacity-10"
          style={{ color: 'transparent', WebkitTextStroke: '2px rgba(255, 255, 255, 0.4)' }}
        >
          INSIGHT
        </h1>
      </div>

      {/* Wrapping main content in 'grow' to push footer down */}
      <div className="grow flex flex-col items-center relative z-10 pb-20">
        
        {/* 2. HEADER SECTION */}
        <div className="text-center mb-16 px-4">
          <div className="flex justify-center items-center gap-2 mb-3">
            <TrendingUp className="text-sky-300" size={24} />
            <span className="text-sky-100 font-black tracking-[0.4em] text-[10px] uppercase opacity-70">Global Intelligence</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter mb-4">
            World <span className="text-sky-300">Insights</span>
          </h1>
          <p className="text-blue-100/70 text-sm md:text-lg max-w-2xl mx-auto font-medium">
            Real-time updates on global politics, energy sectors, and international relations.
          </p>
        </div>

        {/* 3. NEWS GRID */}
        {/* Added a minimum height to the container so it doesn't collapse to 0px while loading */}
        <div className="w-full max-w-7xl px-10 min-h-100"> 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> 

           {/* Loop through visible articles and render each card */}
            {visibleArticles.map((article, index) => (
              <div
                key={`${article.url}-${index}`}  // Better unique key
                className="group relative rounded-[2.5rem] py-8 px-12 flex flex-col bg-linear-to-br from-blue-50 to-sky-100 shadow-2xl border-[5px] border-white/70 transition-all duration-500 hover:-translate-y-2 hover:shadow-3xl min-h-80"
              >
                {/* Floating Icon */}
                <div className="bg-blue-600 w-fit p-3 rounded-xl mb-4 shadow-lg text-white group-hover:bg-blue-700 transition-all">
                  <Newspaper size={22} />
                </div>
                
                <div className="flex-1">
                  {/* Title */}
                  <h2 className="text-xl font-black text-blue-900 mb-3 leading-tight group-hover:text-blue-700 transition-colors line-clamp-2">
                    {article.title}
                  </h2>

                  {article.description && (
                    <p className="text-[13px] text-blue-800/70 mb-4 line-clamp-3 font-medium leading-relaxed">
                      {article.description}
                    </p>
                  )}
                </div>

                {/* Meta Section */}
                <div className="mt-auto pt-4 border-t border-blue-200/50 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-blue-600">
                    <div className="flex items-center gap-2">
                      <Globe size={14} />
                      <span className="truncate max-w-30">{article.source?.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-blue-400">
                      <Clock size={14} />
                      <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {article.author && (
                    <div className="text-[10px] font-bold text-blue-900/40 italic truncate">
                      By {article.author}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA BUTTON */}
          {isReady && articles.length > 0 && (
            <div className="flex justify-center mt-16 animate-[fadeInUp_0.8s_ease-out]">
              <button
                onClick={handleToggle}
                className="bg-blue-600 hover:bg-blue-900 text-white text-sm font-black px-12 py-4 rounded-xl shadow-xl transition-all active:scale-95 border-b-4 border-blue-800 uppercase tracking-widest cursor-pointer"
              >
                {shown >= articles.length ? "Collapse Feed" : "Load More Insights"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. FOOTER - Only renders once data is ready to prevent jumping */}
      {isReady && (
        <div className="w-full animate-[fadeInUp_1.2s_ease-out] relative z-20">
          <Footer />
        </div>
      )}

      {/* 5. DECORATIVE GLOBE */}
      <div className="fixed -bottom-40 -left-40 text-white/5 hidden lg:block animate-[spin_240s_linear_infinite] pointer-events-none">
        <Globe2 size={600} strokeWidth={0.5} />
      </div>

      <style>{`
        @keyframes fadeInUp { 
          from { opacity: 0; transform: translateY(30px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        .grid > div {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Post;