
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BlogPost from './pages/BlogPost';
import CreatePost from './pages/CreatePost';
import { INITIAL_POSTS } from './constants';
import { BlogPost as IBlogPost } from './types';

const App: React.FC = () => {
  const [posts, setPosts] = useState<IBlogPost[]>(INITIAL_POSTS);

  const handleAddPost = (newPost: IBlogPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-inter">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home posts={posts} />} />
            <Route path="/post/:id" element={<BlogPost posts={posts} />} />
            <Route path="/create" element={<CreatePost onAddPost={handleAddPost} />} />
            <Route path="/about" element={
              <div className="max-w-3xl mx-auto px-4 py-20 text-center">
                <h1 className="text-4xl font-bold mb-6">About Lumina</h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Lumina is a experimental blog platform designed to showcase the synergy between human creativity and artificial intelligence. 
                  Built with React and powered by Google's Gemini models, it allows users to effortlessly generate and share high-quality insights.
                </p>
              </div>
            } />
          </Routes>
        </main>
        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Lumina Blog
            </div>
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Lumina Media. Built for the modern web.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Github</a>
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">RSS</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
