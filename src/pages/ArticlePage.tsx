
import { useParams } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

export const ArticlePage = () => {
    const { id } = useParams();
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 pt-32 pb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Article Headline: {id}</h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                    This is a placeholder for the full article content of article {id}.
                    The AI ecosystem will generate, summarize, and display full content here.
                </p>
            </main>
        </div>
    );
};
