import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if Supabase keys exist
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

let supabase = null;
if (isSupabaseConfigured) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// Initial Mock Data matching Sajal Yadav's profile
const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'IdeaForge Smart Contracts',
    description: 'A React and Solidity-based tool that takes a raw, wild text idea and automatically generates/deploys audited ERC-20 or ERC-721 smart contracts.',
    tech_stack: ['React', 'TypeScript', 'Solidity', 'Ethers.js', 'Blockchain'],
    code_link: 'https://github.com/ydvSajal/ideaforge-contracts',
    demo_link: 'https://ideaforge-contracts.vercel.app',
    related_links: 'GitHub:https://github.com/ydvSajal,Docs:https://ethereum.org',
    created_at: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'proj-2',
    title: 'Arcade Odyssey',
    description: 'A Python and Pygame-based 2D retro arcade game featuring custom physics, procedural graphics, and state-machine based game logic.',
    tech_stack: ['Python', 'Pygame', 'Game Logic', '2D Graphics'],
    code_link: 'https://github.com/ydvSajal/arcade-odyssey',
    demo_link: '',
    related_links: 'Pygame Docs:https://www.pygame.org',
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'proj-3',
    title: 'Singari UX Enhancer',
    description: 'A feature-rich web dashboard built for financial analysis, featuring high-fidelity responsive charts and custom caching policies.',
    tech_stack: ['React', 'Vite', 'TailwindCSS', 'Recharts'],
    code_link: '',
    demo_link: 'https://singari-investments-demo.vercel.app',
    related_links: 'Company:https://singari.investments',
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_BLOGS = [
  {
    id: 'blog-1',
    title: 'Building Wild Things: The One-Idea Philosophy',
    content: `# The One-Idea Philosophy

Every monumental project begins with a single, raw, and sometimes wild idea. As developers, our biggest challenge isn't learning a new framework or debugging memory leaks; it's **maintaining the momentum** to turn that raw idea into a functional product.

## Why Speed Wins in Product Building

When you have a wild idea, the excitement is at an all-time high. If you don't build a prototype within 48 hours, the idea starts to collect dust.

1. **Build a Minimum Lovable Product (MLP)** first.
2. Focus on the core value proposition.
3. Don't over-engineer the database schema or CI/CD pipelines until you have users.

## My Stack for Fast Prototyping

For my recent projects, I have been using:
- **React + TailwindCSS** for the user interface.
- **Supabase** for fast auth, database, and storage.
- **TypeScript** to keep code self-documenting and prevent silly runtime errors.
`,
    category: 'learning',
    tags: ['React', 'Product Design', 'Philosophy'],
    cover_image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800',
    related_links: 'Read more about MVP:https://en.wikipedia.org/wiki/Minimum_viable_product',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'blog-2',
    title: 'Reflections on My Web Development Role at Singari Investments',
    content: `# Web Development at Singari Investments

From September to November 2025, I worked as a Remote Web Developer at Singari Investments. It was an incredible learning experience that exposed me to production-grade React workflows and strict design systems.

## Key Learnings

### 1. User Experience is King
A dashboard with 99.9% uptime is useless if the users find the layouts confusing. We spent weeks refining the onboarding flow and reducing button clicks for primary actions.

### 2. High Performance Charting
We integrated interactive line charts displaying real-time investment yields. Optimizing renders was crucial, especially on lower-end mobile devices.

### 3. Remote Autonomy
Being a remote developer requires clear communication. Documenting components using Figma layouts and writing verbose commit messages saved hours of sync meetings.
`,
    category: 'project',
    tags: ['React', 'Internship', 'WebDev', 'UX'],
    cover_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
    related_links: 'Singari:https://singari.investments',
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Helper to get from LocalStorage or initialize
const getLocalStorageData = (key, defaultData) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(data);
};

// Database interface wrapper
export const db = {
  // --- Projects ---
  async getProjects() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      return getLocalStorageData('portfolio_projects', INITIAL_PROJECTS);
    }
  },

  async getProject(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    } else {
      const list = await this.getProjects();
      return list.find((p) => p.id === id) || null;
    }
  },

  async saveProject(project) {
    if (isSupabaseConfigured) {
      if (project.id && !project.id.startsWith('proj-')) {
        const { data, error } = await supabase
          .from('projects')
          .update(project)
          .eq('id', project.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const newProj = { ...project };
        delete newProj.id; // Let Supabase auto-generate UUID
        const { data, error } = await supabase
          .from('projects')
          .insert(newProj)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      const list = await this.getProjects();
      if (project.id) {
        const index = list.findIndex((p) => p.id === project.id);
        if (index !== -1) {
          list[index] = { ...list[index], ...project };
        } else {
          list.push(project);
        }
      } else {
        project.id = 'proj-' + Math.random().toString(36).substr(2, 9);
        project.created_at = new Date().toISOString();
        list.push(project);
      }
      localStorage.setItem('portfolio_projects', JSON.stringify(list));
      return project;
    }
  },

  async deleteProject(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } else {
      const list = await this.getProjects();
      const filtered = list.filter((p) => p.id !== id);
      localStorage.setItem('portfolio_projects', JSON.stringify(filtered));
      return true;
    }
  },

  // --- Blogs ---
  async getBlogs() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      return getLocalStorageData('portfolio_blogs', INITIAL_BLOGS);
    }
  },

  async getBlog(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    } else {
      const list = await this.getBlogs();
      return list.find((b) => b.id === id) || null;
    }
  },

  async saveBlog(blog) {
    if (isSupabaseConfigured) {
      if (blog.id && !blog.id.startsWith('blog-')) {
        const { data, error } = await supabase
          .from('blogs')
          .update(blog)
          .eq('id', blog.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const newBlog = { ...blog };
        delete newBlog.id; // Let Supabase auto-generate UUID
        const { data, error } = await supabase
          .from('blogs')
          .insert(newBlog)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      const list = await this.getBlogs();
      if (blog.id) {
        const index = list.findIndex((b) => b.id === blog.id);
        if (index !== -1) {
          list[index] = { ...list[index], ...blog };
        } else {
          list.push(blog);
        }
      } else {
        blog.id = 'blog-' + Math.random().toString(36).substr(2, 9);
        blog.created_at = new Date().toISOString();
        list.push(blog);
      }
      localStorage.setItem('portfolio_blogs', JSON.stringify(list));
      return blog;
    }
  },

  async deleteBlog(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } else {
      const list = await this.getBlogs();
      const filtered = list.filter((b) => b.id !== id);
      localStorage.setItem('portfolio_blogs', JSON.stringify(filtered));
      return true;
    }
  }
};
