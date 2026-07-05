import React, { useState, useEffect } from 'react';
import { db } from '../supabase';
import { Link } from 'react-router-dom';
import { Card, Tag, Segmented, Typography, Empty } from 'antd';
import { Calendar, Tag as TagIcon, ArrowRight } from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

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
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#F598F2]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1340px] flex flex-col gap-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">Writings & Thoughts</span>
          <Title level={1} className="!text-white !text-4xl !font-extrabold !tracking-tight !uppercase !mb-0">
            My Blog
          </Title>
          <Paragraph className="!text-white/50 !text-sm max-w-lg !mb-0">
            Sharing research, project retrospectives, hackathon vibes, and learning guides along my CS journey.
          </Paragraph>
        </div>

        {/* Categories selector */}
        <div className="border-b border-white/10 pb-6">
          <Segmented
            value={activeCategory}
            onChange={setActiveCategory}
            options={categories.map((cat) => ({ label: cat.toUpperCase(), value: cat }))}
          />
        </div>

        {/* Blogs grid */}
        {filteredBlogs.length === 0 ? (
          <Empty description="No articles found in this category." className="!text-white/40 py-12" />
        ) : (
          <div className="grid grid-cols-2 gap-8 mobile:grid-cols-1">
            {filteredBlogs.map((post) => {
              // Estimate reading time (roughly 200 words per minute)
              const wordCount = post.content?.split(/\s+/).length || 0;
              const readTime = Math.max(1, Math.round(wordCount / 200));

              return (
                <Card
                  key={post.id}
                  hoverable
                  className="!rounded-2xl !border-white/10 !overflow-hidden group"
                  styles={{ body: { padding: 0 } }}
                  cover={
                    post.cover_image ? (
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
                    ) : null
                  }
                >
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-4 text-[10px] text-white/40 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} /> {new Date(post.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      </span>
                      <span>•</span>
                      <span>{readTime} min read</span>
                    </div>

                    <Title level={2} className="!text-xl !font-bold !text-white group-hover:!text-[#F598F2] transition-colors !mb-0 line-clamp-2">
                      {post.title}
                    </Title>

                    {/* Snip of the content (strip markdown) */}
                    <Text className="!text-sm !text-white/60 line-clamp-3 leading-relaxed">
                      {post.content ? post.content.replace(/[#*`[\]]/g, '').slice(0, 140) + '...' : ''}
                    </Text>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags?.map((tag) => (
                        <Tag key={tag} icon={<TagIcon size={10} />} className="!bg-white/5 !border-white/10 !text-white/60 !rounded-full">
                          {tag}
                        </Tag>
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
                </Card>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
