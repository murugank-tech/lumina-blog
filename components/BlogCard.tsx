
import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all duration-300">
      <Link to={`/post/${post.id}`} className="relative h-56 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
            {post.category}
          </span>
        </div>
        {post.isAI && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full shadow-lg">
              ✨ AI Generated
            </span>
          </div>
        )}
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full border border-gray-100" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-800 leading-tight">{post.author.name}</span>
            <span className="text-xs text-gray-400">{post.date}</span>
          </div>
        </div>
        
        <Link to={`/post/${post.id}`}>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2 line-clamp-2">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-500 text-sm mb-6 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">{post.readTime}</span>
          <Link to={`/post/${post.id}`} className="text-indigo-600 font-bold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Read More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
