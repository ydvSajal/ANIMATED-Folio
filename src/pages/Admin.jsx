import React, { useState, useEffect } from 'react';
import { db } from '../supabase';
import { Link } from 'react-router-dom';
import { Card, Button, Input, List, Popconfirm, Typography, message } from 'antd';
import { Plus, Edit2, Trash2, Eye, Lock, FileText, Briefcase } from 'lucide-react';

const { Title, Text } = Typography;

export default function Admin() {
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    // Check if previously logged in (session storage)
    const authed = sessionStorage.getItem('portfolio_admin_authed');
    if (authed === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = async () => {
    try {
      const projs = await db.getProjects();
      const articles = await db.getBlogs();
      setProjects(projs);
      setBlogs(articles);
    } catch (e) {
      console.error('Failed to load admin data:', e);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Default pass is "sajal" or "admin"
    if (password === 'sajal' || password === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('portfolio_admin_authed', 'true');
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Try "sajal"');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('portfolio_admin_authed');
  };

  const handleDeleteProject = async (id) => {
    try {
      await db.deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
      message.success('Project deleted');
    } catch (e) {
      message.error('Failed to delete project: ' + e.message);
    }
  };

  const handleDeleteBlog = async (id) => {
    try {
      await db.deleteBlog(id);
      setBlogs(blogs.filter((b) => b.id !== id));
      message.success('Blog post deleted');
    } catch (e) {
      message.error('Failed to delete blog: ' + e.message);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#F598F2]/5 rounded-full filter blur-[140px] pointer-events-none" />
        <Card className="w-full max-w-[400px] !rounded-2xl !border-white/10 relative z-10">
          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="p-3 bg-[#F598F2]/10 rounded-full text-[#F598F2]">
                <Lock size={24} />
              </div>
              <Title level={2} className="!text-white !text-xl !uppercase !tracking-wide !mb-0">Admin Portal</Title>
              <Text className="!text-white/50 !text-xs">Enter password to manage projects and blogs.</Text>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-pass" className="text-[10px] uppercase font-semibold text-white/50">Passcode</label>
              <Input.Password
                id="admin-pass"
                placeholder="e.g. sajal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {authError && <Text className="!text-red-400 !text-xs !mt-1 !font-semibold">{authError}</Text>}
            </div>

            <Button type="primary" htmlType="submit" block className="!font-bold !uppercase !tracking-wider !text-xs">
              Unlock Dashboard
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center relative">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#F598F2]/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="w-full max-w-[1340px] flex flex-col gap-12 relative z-10">

        {/* Header */}
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">Dashboard</span>
            <Title level={1} className="!text-white !text-4xl !font-extrabold !uppercase !tracking-tight !mb-0">Admin Console</Title>
          </div>
          <Button danger onClick={handleLogout} className="!text-xs !uppercase !font-semibold">
            Lock Dashboard
          </Button>
        </div>

        {/* Content sections */}
        <div className="grid grid-cols-2 gap-12 mobile:grid-cols-1">

          {/* 1. Projects Section */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <Title level={2} className="!text-white !text-xl !font-bold !uppercase !tracking-tight !mb-0 flex items-center gap-2">
                <Briefcase size={20} className="text-[#F598F2]" /> Projects ({projects.length})
              </Title>
              <Link to="/admin/project/new">
                <Button type="text" icon={<Plus size={12} />} className="!text-[#F598F2] !text-[10px] !uppercase !font-bold !tracking-wider">
                  New Project
                </Button>
              </Link>
            </div>

            <List
              className="max-h-[500px] overflow-y-auto pr-2"
              dataSource={projects}
              locale={{ emptyText: <p className="text-sm text-white/40">No projects yet.</p> }}
              renderItem={(p) => (
                <Card size="small" className="!mb-3 !rounded-xl !border-white/10">
                  <div className="flex items-center justify-between gap-4">
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-sm text-white truncate">{p.title}</h4>
                      <p className="text-xs text-white/50 mt-1 line-clamp-1">{p.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link to={`/admin/project/edit/${p.id}`}>
                        <Button size="small" type="text" icon={<Edit2 size={14} />} className="!text-white/70 hover:!text-[#F598F2]" title="Edit Project" />
                      </Link>
                      <Popconfirm
                        title="Delete this project?"
                        description="This action cannot be undone."
                        onConfirm={() => handleDeleteProject(p.id)}
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                      >
                        <Button size="small" type="text" icon={<Trash2 size={14} />} className="!text-white/70 hover:!text-red-400" title="Delete Project" />
                      </Popconfirm>
                    </div>
                  </div>
                </Card>
              )}
            />
          </div>

          {/* 2. Blogs Section */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <Title level={2} className="!text-white !text-xl !font-bold !uppercase !tracking-tight !mb-0 flex items-center gap-2">
                <FileText size={20} className="text-[#F598F2]" /> Blog Posts ({blogs.length})
              </Title>
              <Link to="/admin/blog/new">
                <Button type="text" icon={<Plus size={12} />} className="!text-[#F598F2] !text-[10px] !uppercase !font-bold !tracking-wider">
                  New Post
                </Button>
              </Link>
            </div>

            <List
              className="max-h-[500px] overflow-y-auto pr-2"
              dataSource={blogs}
              locale={{ emptyText: <p className="text-sm text-white/40">No blog posts yet.</p> }}
              renderItem={(b) => (
                <Card size="small" className="!mb-3 !rounded-xl !border-white/10">
                  <div className="flex items-center justify-between gap-4">
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-sm text-white truncate">{b.title}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-white/40 mt-1">
                        <span className="uppercase font-semibold text-[#F598F2]">{b.category}</span>
                        <span>•</span>
                        <span>{new Date(b.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link to={`/blog/${b.id}`} target="_blank">
                        <Button size="small" type="text" icon={<Eye size={14} />} className="!text-white/70 hover:!text-white" title="View Post" />
                      </Link>
                      <Link to={`/admin/blog/edit/${b.id}`}>
                        <Button size="small" type="text" icon={<Edit2 size={14} />} className="!text-white/70 hover:!text-[#F598F2]" title="Edit Post" />
                      </Link>
                      <Popconfirm
                        title="Delete this blog post?"
                        description="This action cannot be undone."
                        onConfirm={() => handleDeleteBlog(b.id)}
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                      >
                        <Button size="small" type="text" icon={<Trash2 size={14} />} className="!text-white/70 hover:!text-red-400" title="Delete Post" />
                      </Popconfirm>
                    </div>
                  </div>
                </Card>
              )}
            />
          </div>

        </div>

      </div>
    </div>
  );
}
