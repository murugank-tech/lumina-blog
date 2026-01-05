
export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: Author;
  isAI?: boolean;
}

export enum BlogCategory {
  TECHNOLOGY = 'Technology',
  DESIGN = 'Design',
  LIFESTYLE = 'Lifestyle',
  BUSINESS = 'Business',
  ALL = 'All'
}
