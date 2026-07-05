import React, { useState, useEffect } from 'react';
import { db } from '../supabase';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, Lock, FileText, Briefcase } from 'lucide-react';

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
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await db.deleteProject(id);
        setProjects(projects.filter((p) => p.id !== id));
      } catch (e) {
        alert('Failed to delete project: ' + e.message);
      }
    }
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        await db.deleteBlog(id);
        setBlogs(blogs.filter((b) => b.id !== id));
      } catch (e) {
        alert('Failed to delete blog: ' + e.message);
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <form onSubmit={handleLogin} className="w-full max-w-[400px] bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="p-3 bg-[#F598F2]/10 rounded-full text-[#F598F2]">
              <Lock size={24} />
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wide">Admin Portal</h2>
            <p className="text-xs text-white/50">Enter password to manage projects and blogs.</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="admin-pass" className="text-[10px] uppercase font-semibold text-white/50">Passcode</label>
            <input
              id="admin-pass"
              type="password"
              placeholder="e.g. sajal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/60 border border-white/15 focus:border-[#F598F2] outline-none rounded-lg px-4 py-2.5 text-sm text-white transition-all"
            />
            {authError && <p className="text-xs text-red-400 mt-1 font-semibold">{authError}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#F598F2] hover:bg-[#eb7de7] transition-all text-black font-bold text-xs uppercase tracking-wider rounded-lg"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black text-white pt-36 pb-24 px-6 flex justify-center relative">
      <div className="w-full max-w-[1340px] flex flex-col gap-12 relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">Dashboard</span>
            <h1 className="text-4xl font-extrabold uppercase tracking-tight">Admin Console</h1>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-white/10 hover:border-white/30 hover:text-red-400 rounded-lg text-xs uppercase font-semibold transition-all bg-white/5"
          >
            Lock Dashboard
          </button>
        </div>

        {/* Content sections */}
        <div className="grid grid-cols-2 gap-12 mobile:grid-cols-1">
          
          {/* 1. Projects Section */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight flex items-center gap-2">
                <Briefcase size={20} className="text-[#F598F2]" /> Projects ({projects.length})
              </h2>
              <Link
                to="/admin/project/new"
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-[#F598F2] hover:text-white rounded-lg text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 transition-all"
              >
                <Plus size={12} /> New Project
              </Link>
            </div>

            <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-2">
              {projects.length === 0 ? (
                <p className="text-sm text-white/40">No projects yet.</p>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between gap-4">
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-sm text-white truncate">{p.title}</h4>
                      <p className="text-xs text-white/50 mt-1 line-clamp-1">{p.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link
                        to={`/admin/project/edit/${p.id}`}
                        className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-[#F598F2] rounded-lg transition-colors"
                        title="Edit Project"
                      >
                        <Edit2 size={14} />
                      </Link>
                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-red-400 rounded-lg transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 2. Blogs Section */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight flex items-center gap-2">
                <FileText size={20} className="text-[#F598F2]" /> Blog Posts ({blogs.length})
              </h2>
              <Link
                to="/admin/blog/new"
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-[#F598F2] hover:text-white rounded-lg text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 transition-all"
              >
                <Plus size={12} /> New Post
              </Link>
            </div>

            <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-2">
              {blogs.length === 0 ? (
                <p className="text-sm text-white/40">No blog posts yet.</p>
              ) : (
                blogs.map((b) => (
                  <div key={b.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between gap-4">
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-sm text-white truncate">{b.title}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-white/40 mt-1">
                        <span className="uppercase font-semibold text-[#F598F2]">{b.category}</span>
                        <span>•</span>
                        <span>{new Date(b.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link
                        to={`/blog/${b.id}`}
                        target="_blank"
                        className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-white rounded-lg transition-colors"
                        title="View Post"
                      >
                        <Eye size={14} />
                      </Link>
                      <Link
                        to={`/admin/blog/edit/${b.id}`}
                        className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-[#F598F2] rounded-lg transition-colors"
                        title="Edit Post"
                      >
                        <Edit2 size={14} />
                      </Link>
                      <button
                        onClick={() => handleDeleteBlog(b.id)}
                        className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-red-400 rounded-lg transition-colors"
                        title="Delete Post"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
