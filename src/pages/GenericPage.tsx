
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useParams, Link } from "react-router-dom";
import mockData from "@/data/mockData";

export const GenericPage = () => {
    const { section } = useParams<{section: string}>();
    const title = section?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || "Page";
    
    // @ts-ignore
    const contents = mockData.sections[section as keyof typeof mockData.sections] || [];
    
    const main = contents[0];

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 py-12 min-h-[60vh]">
                <h1 className="text-4xl font-bold mb-8 uppercase text-red-700">{title}</h1>
                
                {main ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <Link to={`/article/${main.id}`}>
                            <img src={main.image} alt={main.title} className="w-full h-96 object-cover mb-4" />
                            <h2 className="text-3xl font-bold mb-2 hover:underline">{main.title}</h2>
                            <p className="text-gray-700">{main.summary}</p>
                            <p className="text-sm text-gray-500 mt-2">{main.time} | {main.author}</p>
                        </Link>
                        
                        <div className="space-y-6">
                            {contents.slice(1).map((item: any) => (
                                <Link to={`/article/${item.id}`} key={item.id} className="block border-t pt-4">
                                    <h4 className="font-bold text-lg mb-1 hover:underline">{item.title}</h4>
                                    <p className="text-xs text-gray-500">{item.time} | {item.author}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-600">Welcome to the {title} section of UBB News. This page is currently under construction, but check back soon for the latest updates and in-depth reporting.</p>
                )}
            </main>
            <Footer />
        </div>
    );
};
