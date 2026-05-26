import { Link } from "react-router-dom";

export const OtherNewsSection = ({ title }: { title: string }) => {
  return (
    <section className="py-12 border-t">
      <h2 className="text-center font-bold text-3xl text-red-700 mb-8 uppercase tracking-widest">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {[1, 2, 3].map((i) => (
          <Link to={`/article/example-${i}`} key={i} className="block group">
            <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?q=80&w=400&auto=format&fit=crop`} alt="News" className="w-full h-48 object-cover mb-3" />
            <h4 className="font-bold text-lg group-hover:underline">Example Headline {i} in {title}</h4>
            <p className="text-xs text-gray-500">2 hrs ago</p>
          </Link>
        ))}
      </div>
    </section>
  );
};
