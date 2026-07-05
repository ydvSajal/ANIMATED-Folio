import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { App as AntdApp } from 'antd';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Admin from './pages/Admin';
import AdminEditor from './pages/AdminEditor';

export default function App() {
  return (
    <AntdApp className="relative min-h-screen w-full bg-black text-white font-sans select-none overflow-x-hidden">
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/blog/new" element={<AdminEditor />} />
          <Route path="/admin/blog/edit/:id" element={<AdminEditor />} />
          <Route path="/admin/project/new" element={<AdminEditor />} />
          <Route path="/admin/project/edit/:id" element={<AdminEditor />} />
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-extrabold uppercase tracking-wide">404 - Not Found</h1>
              <a href="/" className="text-xs uppercase font-bold text-[#F598F2] hover:underline">Go back home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </AntdApp>
  );
}
