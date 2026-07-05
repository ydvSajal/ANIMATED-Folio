import React, { useState, useEffect } from 'react';
import { db } from '../supabase';
import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'blog', 'hackathon', 'event', 'project', 'learning'];

  useEffect(() => {
    db.getBlogs()
      .then((data) => {
        setBlogs(data);
        setFilteredBlogs(data);
      })
      .catch((err) => console.error('Failed to fetch blogs:', err));
  }, []);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredBlogs(blogs);
    } else {
      setFilteredBlogs(blogs.filter((b) => b.category === activeCategory));
    }
  }, [activeCategory, blogs]);

  return (
    <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center relative">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F598F2]/5 rounded-full filter blur-[150px] pointer-events-none" />
      
      <div className="w-full max-w-[1340px] flex flex-col gap-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">Writings & Thoughts</span>
          <h1 className="text-4xl font-extrabold tracking-tight uppercase">My Blog</h1>
          <p className="text-sm text-white/50 max-w-lg">
            Sharing research, project retrospectives, hackathon vibes, and learning guides along my CS journey.
          </p>
        </div>

        {/* Categories selector */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-[#F598F2] text-black'
                  : 'bg-white/5 border border-white/10 hover:border-white/30 text-white/70 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blogs grid */}
        {filteredBlogs.length === 0 ? (
          <p className="text-sm text-white/40 py-12">No articles found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 gap-8 mobile:grid-cols-1">
            {filteredBlogs.map((post) => {
              // Estimate reading time (roughly 200 words per minute)
              const wordCount = post.content?.split(/\s+/).length || 0;
              const readTime = Math.max(1, Math.round(wordCount / 200));

              return (
                <article
                  key={post.id}
                  className="bg-white/5 border border-white/10 hover:border-white/20 transition-all rounded-2xl overflow-hidden flex flex-col justify-between group backdrop-blur-sm"
                >
                  <div>
                    {post.cover_image && (
                      <div className="w-full h-48 overflow-hidden relative">
                        <img
                          src={post.cover_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase font-bold text-[#F598F2] tracking-wider border border-[#F598F2]/30">
                          {post.category}
                        </span>
                      </div>
                    )}
                    
                    <div className="p-6 flex flex-col gap-3">
                      <div className="flex items-center gap-4 text-[10px] text-white/40 font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar size={10} /> {new Date(post.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                        </span>
                        <span>•</span>
                        <span>{readTime} min read</span>
                      </div>

                      <h2 className="text-xl font-bold text-white group-hover:text-[#F598F2] transition-colors line-clamp-2">
                        {post.title}
                      </h2>

                      {/* Snip of the content (strip markdown) */}
                      <p className="text-sm text-white/60 line-clamp-3 leading-relaxed">
                        {post.content ? post.content.replace(/[#*`[\]]/g, '').slice(0, 140) + '...' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags?.map((tag) => (
                        <span key={tag} className="text-[10px] bg-white/5 border border-white/10 text-white/60 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Tag size={8} /> {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="border-t border-white/5 pt-4">
                      <Link
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F598F2] hover:text-[#f37eed] transition-colors"
                      >
                        Read Article <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
