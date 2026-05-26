export interface User {
  id: string;
  email: string;
  name: string;
}

export interface NewsArticle {
  id: string;
  headline: string;
  summary: string;
  category: string;
  author: string;
  timestamp: string;
  imageUrl: string;
}
