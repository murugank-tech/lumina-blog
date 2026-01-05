
import { BlogPost, BlogCategory } from './types';

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Minimalist Interface Design',
    excerpt: 'Explore why simplicity remains the ultimate sophistication in modern software architecture.',
    content: 'Long form content about design would go here. Minimalist design is not just about what you leave out, but about what you keep in. In the age of information overload, clarity is the greatest luxury...',
    category: BlogCategory.DESIGN,
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/design1/800/450',
    author: {
      name: 'Sarah Chen',
      role: 'Lead Designer',
      avatar: 'https://picsum.photos/seed/sarah/100/100'
    }
  },
  {
    id: '2',
    title: 'Scaling React Applications in 2024',
    excerpt: 'A deep dive into state management patterns and performance optimization for large scale apps.',
    content: 'As applications grow, complexity often follows. Modern React provides tools like Server Components and optimized hooks to manage this...',
    category: BlogCategory.TECHNOLOGY,
    date: 'Nov 05, 2023',
    readTime: '8 min read',
    image: 'https://picsum.photos/seed/tech1/800/450',
    author: {
      name: 'Alex Rivera',
      role: 'Fullstack Engineer',
      avatar: 'https://picsum.photos/seed/alex/100/100'
    }
  },
  {
    id: '3',
    title: 'Remote Work: Finding Your Balance',
    excerpt: 'Strategies for maintaining productivity and mental health while working from anywhere in the world.',
    content: 'The boundaries between home and office have blurred. Creating a dedicated workspace is just the beginning of finding a healthy rhythm...',
    category: BlogCategory.LIFESTYLE,
    date: 'Dec 15, 2023',
    readTime: '6 min read',
    image: 'https://picsum.photos/seed/life1/800/450',
    author: {
      name: 'Jordan Smith',
      role: 'Remote Advocate',
      avatar: 'https://picsum.photos/seed/jordan/100/100'
    }
  }
];
