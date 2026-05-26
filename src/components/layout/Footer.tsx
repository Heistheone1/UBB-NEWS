
import { Link } from "react-router-dom";

export const Footer = () => {
    const navLinks = [
        "Home", "News", "Sport", "Business", "Technology", "Health",
        "Culture", "Arts", "Travel", "Earth", "Audio", "Video",
        "Live", "Weather", "UBB Shop", "BritBox"
    ];
    const legalLinks = [
        "Terms of Use", "Subscription Terms", "About the UBB", "Privacy Policy",
        "Cookies", "Accessibility Help", "Contact the UBB", "Advertise with us",
        "Do not share or sell my info", "UBB.com Help & FAQs", "Content Index"
    ];

    return (
        <footer className="bg-white border-t border-gray-300 py-8 px-6 mt-12">
            <div className="max-w-7xl mx-auto">
                <div className="bg-black text-white font-bold text-2xl w-16 h-10 flex items-center justify-center mb-6">
                    UBB
                </div>
                <nav className="flex flex-wrap gap-4 text-sm font-bold border-b border-gray-300 pb-6 mb-6">
                    {navLinks.map(link => (
                        <Link 
                            key={link} 
                            to={link === "Home" ? "/" : `/category/${link.toLowerCase().replace(" ", "-")}`} 
                            className="hover:underline"
                        >
                            {link}
                        </Link>
                    ))}
                </nav>
                <div className="text-sm text-gray-500 mb-4">
                    Follow UBB on: [X] [f] [ig] [tiktok] [in] [youtube]
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-4">
                    {legalLinks.map(link => (
                        <Link key={link} to="#" className="hover:underline">{link}</Link>
                    ))}
                </div>
                <div className="text-xs text-gray-500">
                    <p className="mb-2">Set Preferred Source</p>
                    <p>Copyright 2026 UBB. All rights reserved. The UBB is not responsible for the content of external sites. Read about our approach to external linking.</p>
                </div>
            </div>
        </footer>
    );
};
