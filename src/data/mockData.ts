
const mockData = {
  trending: [
    { id: 1, title: 'WAR WITH IRAN' },
    { id: 2, title: '2026 MIDTERMS' },
    { id: 3, title: 'MOSQUE ATTACK' },
    { id: 4, title: 'AMERICA 250' },
  ],
  news: [
    { id: '1', title: "'Ebola has tortured us': Fear grips eastern DR Congo as deadly virus spreads", summary: "The health minister has acknowledged that medics are playing catch-up with the virus after being slow to detect it.", author: "Africa", time: "3 hrs ago", image: "https://images.unsplash.com/photo-1584634731359-547878d7831d?q=80&w=600&auto=format&fit=crop" },
    { id: '2', title: "Key people smuggler arrested after BBC uncovered identity", summary: "The 28-year-old's network is thought to have transported thousands of illegal migrants into the UK.", author: "UK", time: "4 hrs ago", image: "https://images.unsplash.com/photo-1507721999472-8ed442169afb?q=80&w=400&auto=format&fit=crop" },
    { id: '3', title: "Father-of-eight killed in San Diego mosque shooting hailed as hero", summary: "Security guard Amin Abdullah, one of three...", author: "US & Canada", time: "4 hrs ago", image: "" },
    { id: '6', title: "Estonia says Nato jet shot down drone over its territory", summary: "Estonia suspects the drone was a Ukrainian projectile...", author: "Europe", time: "2 hrs ago", image: "https://images.unsplash.com/photo-1544641999-97426b3c2c54?q=80&w=400&auto=format&fit=crop" },
    { id: '7', title: "UK police force investigating child sex abuse allegations after Epstein files release", summary: "The force said no arrests...", author: "Surrey", time: "4 hrs ago", image: "https://images.unsplash.com/photo-1594951590455-ce7a7b37d45a?q=80&w=400&auto=format&fit=crop" },
  ],
  sport: [
    { id: '4', title: "Arsenal are champions to end 22-year wait", author: "Premier League", time: "2 hrs ago", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400&auto=format&fit=crop" },
    { id: '5', title: "Carlos Alcaraz out of Wimbledon with injury", author: "Tennis", time: "5 hrs ago", image: "https://images.unsplash.com/photo-1595435934249-5df7ed8651c0?q=80&w=400&auto=format&fit=crop" },
  ],
  mostRead: [
     "Father-of-eight killed in San Diego mosque shooting hailed as hero",
     "Son of Mango boss arrested over father's fatal fall from cliff",
     "BBC confirms new Strictly Come Dancing hosts",
     "Victim or enabler? Epstein girlfriend who could face questions",
  ],
  mostWatched: [
    { id: '10', title: "Watch: Can a Republican win an election while at war with Trump?" },
    { id: '11', title: "Trump: White House ballroom to be 'drone-proof' with military complex" },
    { id: '12', title: "Watch: Crews battle blaze as thousands evacuated near Los Angeles" },
  ],
  alsoInNews: [
    { id: '20', title: "Uncontrolled California wildfires seen from space", summary: "Some 750 firefighters...", author: "US & Canada", time: "7 hrs ago", image: "https://images.unsplash.com/photo-1506451904702-86d5e1ef9326?q=80&w=400&auto=format&fit=crop" },
    { id: '21', title: "Two-time winner Alcaraz out of Wimbledon with injury", author: "Tennis", time: "5 hrs ago", image: "https://images.unsplash.com/photo-1595435934249-5df7ed8651c0?q=80&w=400&auto=format&fit=crop" },
    { id: '22', title: "Anti-government demonstrators and police clash in Bolivia", summary: "Protesters have been calling for the president...", author: "Latin America", time: "9 hrs ago", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop" },
  ],
  moreToExplore: [
     { id: '30', title: "What we know about the San Diego mosque attack suspects", summary: "Five people...", author: "US & Canada", time: "4 hrs ago", image: "https://images.unsplash.com/photo-1542382257-809972322316?q=80&w=600&auto=format&fit=crop" },
     { id: '31', title: "What really holds China and Russia together", summary: "The relationship endures despite a power imbalance...", author: "BBC InDepth", time: "22 hrs ago", image: "https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?q=80&w=400&auto=format&fit=crop" },
     { id: '32', title: "Trump: White House ballroom to be 'drone-proof' with military complex", summary: "The president who claims the building is a...", author: "US & Canada", time: "5 hrs ago", image: "https://images.unsplash.com/photo-1594951590455-ce7a7b37d45a?q=80&w=400&auto=format&fit=crop" },
  ],
  sections: {
    news: [
        { id: 'n1', title: "New scientific breakthrough in energy efficiency", summary: "Researchers have discovered a new material...", author: "Science", time: "1 hr ago", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=400&auto=format&fit=crop" },
        { id: 'n2', title: "Diplomatic talks continue in Geneva", summary: "Top officials have gathered for...", author: "Politics", time: "3 hrs ago", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=400&auto=format&fit=crop" },
    ],
    sport: [
        { id: 's1', title: "Tennis star wins historic Grand Slam", summary: "A stunning performance...", author: "Sport", time: "2 hrs ago", image: "https://images.unsplash.com/photo-1595435934249-5df7ed8651c0?q=80&w=400&auto=format&fit=crop" },
        { id: 's2', title: "League final set for Sunday", summary: "The two top teams face off...", author: "Sport", time: "5 hrs ago", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400&auto=format&fit=crop" },
    ],
    technology: [
        { id: 't1', title: "New AI model outperforms human experts", summary: "The latest development...", author: "Tech", time: "30 min ago", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400&auto=format&fit=crop" },
    ],
    business: [
        { id: 'b1', title: "Stock markets hit record highs", summary: "Investors are optimistic...", author: "Business", time: "1 hr ago", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=400&auto=format&fit=crop" },
    ],
    // Add mapping for others...
  }
};

export default mockData;

