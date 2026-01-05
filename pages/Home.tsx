
import React, { useState } from 'react';
import { BlogPost, BlogCategory } from '../types';
import BlogCard from '../components/BlogCard';

interface HomeProps {
  posts: BlogPost[];
}

const Home: React.FC<HomeProps> = ({ posts }) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>(BlogCategory.ALL);

  const filteredPosts = activeCategory === BlogCategory.ALL 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const categories = Object.values(BlogCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="mb-20 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          Ideas that <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Spark</span> Change.
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Explore the latest in technology, design, and lifestyle. Powered by modern insights and creative AI.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as BlogCategory)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat 
                ? 'bg-gray-900 text-white shadow-lg' 
                : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="text-gray-300 text-6xl mb-4">📭</div>
          <h3 className="text-xl font-bold text-gray-800">No posts found</h3>
          <p className="text-gray-500">Try changing your filters or create a new post.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
