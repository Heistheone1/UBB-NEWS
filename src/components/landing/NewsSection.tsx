
import { Link } from "react-router-dom";
import mockData from "@/data/mockData";

export const NewsSection = () => {
    const main = mockData.news[0];
  return (
    <section className="py-8 bg-white border-b border-gray-300">
        <h2 className="max-w-7xl mx-auto px-6 font-bold text-lg text-red-700 mb-6 uppercase tracking-widest">NEWS</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
          <Link to={`/article/${main.id}`} className="md:col-span-3 grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-3xl leading-snug mb-4 hover:underline serif">
                {main.title}
              </h3>
              <p className="text-gray-700 mb-2">
                {main.summary}
              </p>
              <p className="text-sm text-gray-500">{main.time} | {main.author}</p>
            </div>
            <img src={main.image} alt="News" className="w-full h-64 object-cover" />
          </Link>

          <div className="space-y-6">
            {mockData.news.slice(1).map(item => (
                <Link to={`/article/${item.id}`} key={item.id} className="block border-t pt-4">
                    {item.image && (
                      <img src={item.image} alt="News" className="w-full h-40 object-cover mb-2" />
                    )}
                    <h4 className="font-bold text-lg mb-1 hover:underline serif">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.time} | {item.author}</p>
                </Link>
            ))}
          </div>
        </div>
      </section>
  );
};
