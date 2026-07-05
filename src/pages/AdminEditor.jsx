import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { db } from '../supabase';
import { Card, Input, Select, Segmented, Button, Typography, message } from 'antd';
import { ArrowLeft, Save, Eye, Edit } from 'lucide-react';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function AdminEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const isProject = location.pathname.includes('/project');
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview' (for blogs)

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState(''); // projects
  const [content, setContent] = useState(''); // blogs
  const [category, setCategory] = useState('blog'); // blogs
  const [techStackInput, setTechStackInput] = useState(''); // projects comma separated
  const [tagsInput, setTagsInput] = useState(''); // blogs comma separated
  const [codeLink, setCodeLink] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [coverImage, setCoverImage] = useState(''); // blogs
  const [relatedLinksInput, setRelatedLinksInput] = useState(''); // both Name:URL,Name:URL

  useEffect(() => {
    // Basic auth check
    const authed = sessionStorage.getItem('portfolio_admin_authed');
    if (authed !== 'true') {
      navigate('/admin');
      return;
    }

    if (isEdit) {
      setLoading(true);
      if (isProject) {
        db.getProject(id)
          .then((data) => {
            if (data) {
              setTitle(data.title || '');
              setDescription(data.description || '');
              setTechStackInput(data.tech_stack?.join(', ') || '');
              setCodeLink(data.code_link || '');
              setDemoLink(data.demo_link || '');
              setRelatedLinksInput(data.related_links || '');
            }
            setLoading(false);
          })
          .catch((err) => {
            console.error(err);
            setLoading(false);
          });
      } else {
        db.getBlog(id)
          .then((data) => {
            if (data) {
              setTitle(data.title || '');
              setContent(data.content || '');
              setCategory(data.category || 'blog');
              setTagsInput(data.tags?.join(', ') || '');
              setCoverImage(data.cover_image || '');
              setRelatedLinksInput(data.related_links || '');
            }
            setLoading(false);
          })
          .catch((err) => {
            console.error(err);
            setLoading(false);
          });
      }
    }
  }, [id, isProject, isEdit, navigate]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      message.error('Title is required');
      return;
    }

    setLoading(true);

    try {
      if (isProject) {
        const payload = {
          title,
          description,
          tech_stack: techStackInput.split(',').map((t) => t.trim()).filter(Boolean),
          code_link: codeLink,
          demo_link: demoLink,
          related_links: relatedLinksInput,
        };
        if (isEdit) payload.id = id;
        await db.saveProject(payload);
      } else {
        const payload = {
          title,
          content,
          category,
          tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
          cover_image: coverImage,
          related_links: relatedLinksInput,
        };
        if (isEdit) payload.id = id;
        await db.saveBlog(payload);
      }

      setLoading(false);
      message.success('Saved successfully');
      navigate('/admin');
    } catch (err) {
      message.error('Save failed: ' + err.message);
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Fetching content details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center relative">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#F598F2]/5 rounded-full filter blur-[140px] pointer-events-none" />
      <div className="w-full max-w-[800px] flex flex-col gap-8 relative z-10">

        {/* Navigation back */}
        <button
          onClick={() => navigate('/admin')}
          className="text-xs font-bold uppercase tracking-wider text-white/50 hover:text-white flex items-center gap-1.5 transition-colors self-start"
        >
          <ArrowLeft size={14} /> Back to Dashboard
        </button>

        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
          <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">
            {isEdit ? 'Modification' : 'Creation'} Mode
          </span>
          <Title level={1} className="!text-white !text-3xl !font-extrabold !uppercase !tracking-tight !mb-0">
            {isEdit ? 'Edit' : 'Create'} {isProject ? 'Project' : 'Blog Post'}
          </Title>
        </div>

        {/* Unified form */}
        <Card className="!rounded-2xl !border-white/10">
          <form onSubmit={handleSave} className="flex flex-col gap-6">

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-semibold text-white/50">Title</label>
              <Input
                required
                placeholder={isProject ? 'e.g. Smart Contract Parser' : 'e.g. How to use React 19 hooks'}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {isProject ? (
              // Projects Fields
              <>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-semibold text-white/50">Description</label>
                  <TextArea
                    required
                    rows={4}
                    placeholder="Summarize the project's purpose and functionality..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-semibold text-white/50">Tech Stack (comma separated)</label>
                  <Input
                    placeholder="React, TypeScript, Solidity, Ethers.js"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mobile:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-semibold text-white/50">Code URL</label>
                    <Input
                      type="url"
                      placeholder="https://github.com/..."
                      value={codeLink}
                      onChange={(e) => setCodeLink(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-semibold text-white/50">Demo URL</label>
                    <Input
                      type="url"
                      placeholder="https://..."
                      value={demoLink}
                      onChange={(e) => setDemoLink(e.target.value)}
                    />
                  </div>
                </div>
              </>
            ) : (
              // Blogs Fields
              <>
                <div className="grid grid-cols-2 gap-4 mobile:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-semibold text-white/50">Category</label>
                    <Select
                      value={category}
                      onChange={setCategory}
                      options={[
                        { value: 'blog', label: 'Blog' },
                        { value: 'hackathon', label: 'Hackathon' },
                        { value: 'event', label: 'Event' },
                        { value: 'project', label: 'Project' },
                        { value: 'learning', label: 'Learning' },
                      ]}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-semibold text-white/50">Tags (comma separated)</label>
                    <Input
                      placeholder="React, CSS, Frontend"
                      value={tagsInput}
                      onChange={(e) => setTagsInput(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-semibold text-white/50">Cover Image URL</label>
                  <Input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                  />
                </div>

                {/* Blog Content tab navigation (Edit/Preview) */}
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-[10px] uppercase font-semibold text-white/50">Content (Markdown)</span>
                    <Segmented
                      value={activeTab}
                      onChange={setActiveTab}
                      options={[
                        { label: <span className="flex items-center gap-1 text-[10px] uppercase font-bold"><Edit size={10} /> Write</span>, value: 'edit' },
                        { label: <span className="flex items-center gap-1 text-[10px] uppercase font-bold"><Eye size={10} /> Preview</span>, value: 'preview' },
                      ]}
                    />
                  </div>

                  {activeTab === 'edit' ? (
                    <TextArea
                      required
                      rows={12}
                      placeholder="# Write your thoughts here..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="!font-mono"
                    />
                  ) : (
                    <div className="p-4 bg-white/5 border border-white/10 rounded-lg min-h-[250px] overflow-y-auto max-h-[400px] text-sm text-white/80 leading-relaxed font-sans">
                      {content ? (
                        content.split('\n').map((line, idx) => {
                          if (line.startsWith('# ')) return <h1 key={idx} className="text-xl font-bold mt-4 mb-2 text-white">{line.slice(2)}</h1>;
                          if (line.startsWith('## ')) return <h2 key={idx} className="text-lg font-bold mt-3 mb-2 text-white">{line.slice(3)}</h2>;
                          if (line.startsWith('- ') || line.startsWith('* ')) return <li key={idx} className="ml-4 list-disc">{line.slice(2)}</li>;
                          return <p key={idx} className="my-1.5">{line}</p>;
                        })
                      ) : (
                        <span className="text-white/30 italic">Nothing to preview.</span>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-semibold text-white/50">Related Reference Links (e.g. Label:URL,Label:URL)</label>
              <Input
                placeholder="GitHub:https://github.com/ydvSajal,Docs:https://react.dev"
                value={relatedLinksInput}
                onChange={(e) => setRelatedLinksInput(e.target.value)}
              />
            </div>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<Save size={14} />}
              block
              className="!font-bold !uppercase !tracking-wider !text-xs !mt-4"
            >
              {loading ? 'Saving...' : 'Save & Publish'}
            </Button>

          </form>
        </Card>

      </div>
    </div>
  );
}
