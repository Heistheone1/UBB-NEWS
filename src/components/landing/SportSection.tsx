
import { Link } from "react-router-dom";
import mockData from "@/data/mockData";

export const SportSection = () => {
    return (
      <section className="py-8 border-t border-gray-300">
        <h2 className="max-w-7xl mx-auto px-6 font-bold text-lg text-red-700 mb-6 uppercase tracking-widest">SPORT</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
          {mockData.sport.map(item => (
            <Link to={`/article/${item.id}`} key={item.id} className="block group">
              <img src={item.image} alt="News" className="w-full h-64 object-cover mb-3" />
              <h4 className="font-bold text-2xl group-hover:underline serif mb-1">{item.title}</h4>
              <p className="text-sm text-gray-500">{item.time} | {item.author}</p>
            </Link>
          ))}
        </div>
      </section>
    );
  };
