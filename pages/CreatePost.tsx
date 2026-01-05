
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BlogPost, BlogCategory } from '../types';
import { generateBlogPost } from '../services/geminiService';

interface CreatePostProps {
  onAddPost: (post: BlogPost) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onAddPost }) => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const generated = await generateBlogPost(topic);
      
      const newPost: BlogPost = {
        id: Date.now().toString(),
        title: generated.title,
        excerpt: generated.excerpt,
        content: generated.content,
        category: generated.category || BlogCategory.TECHNOLOGY,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        readTime: '5 min read',
        image: `https://picsum.photos/seed/${Math.random()}/800/450`,
        isAI: true,
        author: {
          name: 'AI Lumina',
          role: 'Smart Assistant',
          avatar: 'https://picsum.photos/seed/ai/100/100'
        }
      };

      onAddPost(newPost);
      navigate('/');
    } catch (err) {
      setError('Failed to generate post. Please check your API configuration.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full mb-4">
            ✨ POWERED BY GEMINI
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">AI Blog Writer</h1>
          <p className="text-gray-500">Transform a simple idea into a high-quality blog post in seconds.</p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">What's on your mind?</label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. The impact of renewable energy on urban architecture..."
              className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isGenerating || !topic}
            className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all ${
              isGenerating || !topic 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-200 hover:scale-[1.01]'
            }`}
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Drafting with AI...
              </>
            ) : (
              <>
                ✨ Generate Masterpiece
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-gray-50">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">How it works</h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <li className="text-sm text-gray-500 flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">1</span>
              Enter a topic or simple prompt
            </li>
            <li className="text-sm text-gray-500 flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">2</span>
              Gemini creates the narrative
            </li>
            <li className="text-sm text-gray-500 flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">3</span>
              Publish instantly to your feed
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
