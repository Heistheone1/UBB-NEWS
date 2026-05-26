import { Search, ChevronDown, User, Play } from "lucide-react";
import { Link } from "react-router-dom";
import mockData from "@/data/mockData";

export const Navbar = () => {
  const topBrands = ["UBB NEWS MEDIA", "UBB NEWS", "UBB BUSINESS", "UBB NATION", "UBB NEWS AUDIO", "UBB WEATHER", "OUTKICK", "UBB NOTICIAS", "UBB NEWS BOOKS"];
  const navLinks = ["U.S.", "Politics", "World", "Opinion", "Media", "Entertainment", "Sports", "OutKick", "Lifestyle", "Health", "Video", "AI", "More"];

  return (
    <header className="relative z-50">
      {/* Top Brand Bar */}
      <div className="bg-black text-white text-[9px] px-4 py-1 flex items-center justify-center gap-1">
        {topBrands.map((brand, i) => (
          <Link key={i} to={`/category/${brand.toLowerCase().replace(" ", "-")}`} className="hover:underline uppercase tracking-tight font-bold border-r border-gray-700 px-2 last:border-none">
            {brand}
          </Link>
        ))}
      </div>
      
      {/* Red Separator */}
      <div className="h-1 bg-[#b30000]"></div>

      {/* Main Blue Nav */}
      <div className="bg-[#003366] text-white py-2 px-4 flex items-center relative h-16">
        <Link to="/" className="absolute top-0 left-6 bg-white border border-gray-400 p-0.5 shadow-lg z-10 w-24">
             <div className="bg-white p-1 flex flex-col items-center">
                <div className="text-red-700 font-black text-2xl leading-none tracking-tighter">UBB</div>
                <div className="text-black font-black text-2xl leading-none tracking-tighter">NEWS</div>
                <div className="bg-red-700 text-white text-[6px] font-bold w-full uppercase text-center mt-1">CHANNEL</div>
             </div>
        </Link>
        <div className="flex items-center ml-[120px] gap-6">
          <div className="hidden lg:flex items-center gap-4 text-xs font-bold uppercase tracking-tight">
            {navLinks.map(link => (
              <Link 
                key={link} 
                to={`/category/${link.toLowerCase().replace(" ", "-")}`} 
                className={`flex items-center hover:text-gray-300 ${link === 'OutKick' ? 'bg-[#3b5998] px-2 py-0.5 rounded-sm' : ''}`}
               >
                {link} {["U.S.", "Politics", "World", "Opinion", "Media", "Entertainment", "Sports", "Lifestyle", "Health", "More"].includes(link) && <ChevronDown size={12} className="ml-0.5" />}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 ml-auto">
            <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-1.5 text-xs font-bold uppercase tracking-wide">Watch TV</button>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 py-2">
          <div className="max-w-7xl mx-auto px-6 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#072d54]">
            <span className="text-red-700">TRENDING</span>
            {mockData.trending.map((t, index) => (
                <div key={t.id} className="flex items-center gap-4">
                    {index > 0 && <span className="text-gray-300">|</span>}
                    <Link to={`/article/${t.id}`} className="hover:underline">{t.title}</Link>
                </div>
            ))}
            <div className="ml-auto flex items-center gap-4 text-[#072d54]">
                <span className="text-gray-300">|</span>
                <Link to="#" className="hover:underline">SP500</Link>
            </div>
          </div>
      </div>
    </header>
  );
};
