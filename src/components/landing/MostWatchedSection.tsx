import mockData from "@/data/mockData";

export const MostWatchedSection = () => {
    return (
      <section className="py-8 bg-gray-50 border-t border-gray-300">
        <h2 className="max-w-7xl mx-auto px-6 font-bold text-lg text-black mb-6 uppercase tracking-widest">MOST WATCHED</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {mockData.mostWatched.map((item, i) => (
            <div key={item.id} className="flex gap-4">
              <span className="text-4xl font-bold text-gray-300">{i + 1}</span>
              <p className="font-bold text-lg hover:underline cursor-pointer">{item.title}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
