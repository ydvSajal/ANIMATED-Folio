import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../supabase';
import { Card, Tag, Typography, Skeleton } from 'antd';
import { ArrowLeft, Calendar, Tag as TagIcon, ExternalLink } from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

export default function BlogPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    db.getBlog(id)
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load article:', err);
        setLoading(false);
      });
  }, [id]);

  // A light custom parser to render simple Markdown into antd Typography components safely
  const renderMarkdown = (markdown) => {
    if (!markdown) return null;
    const lines = markdown.split('\n');
    let inCodeBlock = false;
    let codeContent = [];

    return lines.map((line, idx) => {
      // Check code block
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const content = codeContent.join('\n');
          codeContent = [];
          return (
            <pre key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 overflow-x-auto text-xs font-mono my-4 text-white/90">
              <code>{content}</code>
            </pre>
          );
        } else {
          inCodeBlock = true;
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Check Headings
      if (line.startsWith('# ')) {
        return <Title key={idx} level={2} className="!text-white !mt-8 !mb-4 !uppercase !tracking-tight">{line.slice(2)}</Title>;
      }
      if (line.startsWith('## ')) {
        return <Title key={idx} level={3} className="!text-white !mt-6 !mb-3 !uppercase !tracking-tight">{line.slice(3)}</Title>;
      }
      if (line.startsWith('### ')) {
        return <Title key={idx} level={4} className="!text-white !mt-5 !mb-2 !uppercase">{line.slice(4)}</Title>;
      }

      // Check Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <ul key={idx} className="list-disc pl-6 my-2 text-white/80">
            <li className="leading-relaxed text-sm">
              {parseLineFormatting(line.trim().slice(2))}
            </li>
          </ul>
        );
      }
      // Check Ordered lists
      const orderedMatch = line.trim().match(/^(\d+)\.\s(.*)/);
      if (orderedMatch) {
        return (
          <ol key={idx} className="list-decimal pl-6 my-2 text-white/80">
            <li className="leading-relaxed text-sm">
              {parseLineFormatting(orderedMatch[2])}
            </li>
          </ol>
        );
      }

      // Blank line
      if (line.trim() === '') {
        return <div key={idx} className="h-4" />;
      }

      // Regular paragraph
      return (
        <Paragraph key={idx} className="!leading-relaxed !text-base !text-white/80 !my-3">
          {parseLineFormatting(line)}
        </Paragraph>
      );
    });
  };

  // Helper to parse bold, italic, and links within lines
  const parseLineFormatting = (text) => {
    // Bold: **text**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const italicParts = part.slice(2, -2).split(/(\*.*?\*)/g);
        return (
          <strong key={i} className="text-white font-bold">
            {italicParts.map((ip, j) => {
              if (ip.startsWith('*') && ip.endsWith('*')) {
                return <em key={j} className="italic">{ip.slice(1, -1)}</em>;
              }
              return ip;
            })}
          </strong>
        );
      }

      // Regular part, parse links [text](url)
      const linkParts = part.split(/(\[.*?\]\(.*?\))/g);
      return linkParts.map((lpart, k) => {
        const match = lpart.match(/\[(.*?)\]\((.*?)\)/);
        if (match) {
          return (
            <a
              key={k}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F598F2] hover:underline inline-flex items-center gap-0.5"
            >
              {match[1]} <ExternalLink size={10} />
            </a>
          );
        }
        return lpart;
      });
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center">
        <div className="w-full max-w-[800px]">
          <Skeleton active paragraph={{ rows: 8 }} />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4">
        <Title level={2} className="!text-white !uppercase !tracking-wide">Article Not Found</Title>
        <Link to="/blog" className="text-xs font-bold uppercase text-[#F598F2] hover:underline flex items-center gap-1">
          <ArrowLeft size={12} /> Back to Blog
        </Link>
      </div>
    );
  }

  const wordCount = post.content?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.round(wordCount / 200));

  return (
    <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#F598F2]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[800px] flex flex-col gap-8 relative z-10">

        {/* Back Link */}
        <Link to="/blog" className="text-xs font-bold uppercase tracking-wider text-white/50 hover:text-white flex items-center gap-1.5 transition-colors self-start">
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        {/* Heading Panel */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6">
          <Tag className="!bg-[#F598F2]/10 !border-[#F598F2]/30 !text-[#F598F2] !text-[10px] !uppercase !font-bold !tracking-wider !px-3 !py-1 !rounded-full self-start">
            {post.category}
          </Tag>
          <Title level={1} className="!text-white !uppercase !leading-tight !tracking-tight !mb-0 !text-4xl !font-extrabold">
            {post.title}
          </Title>
          <div className="flex items-center gap-4 text-xs text-white/40 font-mono">
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {new Date(post.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
            </span>
            <span>•</span>
            <span>{readTime} min read</span>
          </div>
        </div>

        {/* Cover Image */}
        {post.cover_image && (
          <div className="w-full h-[400px] mobile:h-[240px] rounded-2xl overflow-hidden border border-white/10">
            <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Article Body */}
        <article className="max-w-none text-white/95">
          {renderMarkdown(post.content)}
        </article>

        {/* Footer Tags & Links */}
        <div className="border-t border-white/10 pt-8 mt-6 flex flex-col gap-6">

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags?.map((tag) => (
              <Tag key={tag} icon={<TagIcon size={10} />} className="!bg-white/5 !border-white/10 !text-white/70 !rounded-full">
                {tag}
              </Tag>
            ))}
          </div>

          {/* Related Links */}
          {post.related_links && post.related_links.trim().length > 0 && (
            <div className="flex flex-col gap-2">
              <Text className="!text-xs !uppercase !font-bold !text-white/40 !tracking-wider">Related Reference Links</Text>
              <div className="flex flex-col gap-1.5">
                {post.related_links.split(',').map((pair, i) => {
                  const parts = pair.split(':');
                  const name = parts[0];
                  const url = parts.slice(1).join(':');
                  if (!name || !url) return null;
                  return (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#F598F2] hover:underline flex items-center gap-1.5 self-start"
                    >
                      {name} <ExternalLink size={12} />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
