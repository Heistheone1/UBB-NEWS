import { Link } from "react-router-dom";
import mockData from "@/data/mockData";

export const MoreToExploreSection = () => {
    return (
      <section className="py-8 bg-white border-t border-gray-300">
        <h2 className="max-w-7xl mx-auto px-6 font-bold text-lg text-black mb-6 uppercase tracking-widest">MORE TO EXPLORE</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {mockData.moreToExplore.map(item => (
            <Link to={`/article/${item.id}`} key={item.id} className="block group">
              <img src={item.image} alt="News" className="w-full h-48 object-cover mb-3" />
              <h4 className="font-bold text-lg group-hover:underline mb-1">{item.title}</h4>
              <p className="text-sm text-gray-700 mb-1">{item.summary}</p>
              <p className="text-xs text-gray-500">{item.time} | {item.author}</p>
            </Link>
          ))}
        </div>
      </section>
    );
  };
