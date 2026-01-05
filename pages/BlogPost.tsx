
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogPost as IBlogPost } from '../types';

interface BlogPostProps {
  posts: IBlogPost[];
}

const BlogPost: React.FC<BlogPostProps> = ({ posts }) => {
  const { id } = useParams<{ id: string }>();
  const post = posts.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Post not found</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">Back to home</Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-12 md:py-20">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="text-indigo-600 font-bold text-sm flex items-center gap-1 group">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            Back to Feed
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-indigo-600 text-xs font-bold uppercase tracking-widest">{post.category}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-8">
          {post.title}
        </h1>

        <div className="flex items-center justify-between flex-wrap gap-4 py-8 border-y border-gray-100">
          <div className="flex items-center gap-4">
            <img src={post.author.avatar} alt={post.author.name} className="w-14 h-14 rounded-full border-2 border-indigo-50" />
            <div>
              <p className="text-lg font-bold text-gray-900">{post.author.name}</p>
              <p className="text-sm text-gray-500">{post.author.role}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900">{post.date}</p>
            <p className="text-sm text-gray-500">{post.readTime}</p>
          </div>
        </div>
      </header>

      <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
        <img src={post.image} alt={post.title} className="w-full h-auto object-cover max-h-[500px]" />
      </div>

      <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
        {post.content.split('\n').map((para, idx) => (
          <p key={idx} className="mb-4">{para}</p>
        ))}
      </div>

      <footer className="mt-20 pt-12 border-t border-gray-100 text-center">
        <div className="bg-indigo-50 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-indigo-900 mb-2">Enjoyed this read?</h3>
          <p className="text-indigo-600 mb-6">Stay updated with our weekly newsletter of curated insights.</p>
          <div className="flex max-w-md mx-auto bg-white rounded-full p-1 border border-indigo-100 shadow-sm">
            <input type="email" placeholder="you@example.com" className="bg-transparent flex-grow px-4 outline-none text-sm" />
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-indigo-700 transition-colors">Join</button>
          </div>
        </div>
      </footer>
    </article>
  );
};

export default BlogPost;
