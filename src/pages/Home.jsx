import React, { useState, useEffect, useRef } from 'react';
import { db } from '../supabase';
import { ArrowDown, Code, Database, Flame, Mail, MapPin, Send, ExternalLink, Cpu } from 'lucide-react';

const GithubIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const VIDEO_URLS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_030107_874273ea-684a-4e90-bb96-8fdfde48d53d.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_032424_3c9c2a9d-807b-4482-80e6-dd6d9dfd4545.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260627_094019_4214ea73-b963-46a4-8327-61489192de99.mp4'
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [activeVideo, setActiveVideo] = useState(0);
  const [videoSources, setVideoSources] = useState(VIDEO_URLS);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const heroRef = useRef(null);

  const taglines = [
    'Full Stack Developer',
    'Problem Solver',
    'CS Student at Bennett University',
    'Tech Enthusiast'
  ];

  // Rotate taglines
  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [taglines.length]);

  // Fetch projects
  useEffect(() => {
    db.getProjects()
      .then((data) => setProjects(data))
      .catch((err) => console.error('Failed to load projects:', err));
  }, []);

  // Preload videos
  useEffect(() => {
    const loadVideos = async () => {
      const urls = await Promise.all(
        VIDEO_URLS.map(async (url) => {
          try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Fetch failed');
            const blob = await response.blob();
            return URL.createObjectURL(blob);
          } catch {
            return url;
          }
        })
      );
      setVideoSources(urls);
    };
    loadVideos();
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ type: 'error', message: 'All fields are required.' });
      return;
    }
    // Simulate sending message
    setFormStatus({ type: 'success', message: 'Your message has been sent successfully!' });
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus({ type: '', message: '' }), 5000);
  };

  const skillsData = [
    {
      title: 'Programming',
      icon: <Code size={20} className="text-[#F598F2]" />,
      list: ['Python', 'Java', 'JavaScript']
    },
    {
      title: 'Web Development',
      icon: <Cpu size={20} className="text-[#F598F2]" />,
      list: ['HTML / CSS', 'React', 'TypeScript']
    },
    {
      title: 'Database & Architecture',
      icon: <Database size={20} className="text-[#F598F2]" />,
      list: ['SQL', 'Database Design', 'ORM Systems']
    },
    {
      title: 'Game Development',
      icon: <Flame size={20} className="text-[#F598F2]" />,
      list: ['Pygame', 'Game Logic', '2D Graphics']
    }
  ];

  const toolsList = ['Git', 'VS Code', 'Linux', 'Figma', 'Docker', 'GitHub', 'Postman', 'npm'];

  return (
    <div className="w-full bg-black text-white relative">
      
      {/* 1. HERO SECTION WITH BACKGROUND VIDEOS */}
      <section id="hero" ref={heroRef} className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden">
        {/* Background Videos */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-black select-none pointer-events-none z-0">
          {videoSources.map((src, index) => (
            <video
              key={index}
              src={src}
              autoPlay
              loop
              muted
              playsInline
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                activeVideo === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Subtle dark filter to keep text readable */}
          <div className="absolute inset-0 bg-black/20 z-[1] pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[1340px] mx-auto px-6 pb-20 pt-36 flex flex-col justify-end min-h-screen gap-24 mobile:pb-12 mobile:pt-28">
          
          {/* Interactive controls */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {['WATER WAVE', 'GRIDWAVE', 'LIGHT TUNNEL'].map((label, idx) => (
                <button
                  key={label}
                  onClick={() => setActiveVideo(idx)}
                  className={`role-link flex items-baseline gap-1 py-1 text-left uppercase text-[10px] tracking-wider font-semibold transition-all duration-300 ${
                    activeVideo === idx ? 'text-white opacity-100' : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  <span className="text-[7px] text-[#F598F2] font-mono">0{idx + 1}</span>
                  <span>/ {label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.7)]" />
              <span className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">Available for Freelance & Internships</span>
            </div>
          </div>

          {/* Headline & taglines */}
          <div className="flex flex-col gap-6 items-start">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F598F2] font-mono transition-all duration-500">
              {taglines[taglineIndex]}
            </span>
            <h1 className="text-[72px] leading-[0.9] font-black tracking-tighter uppercase max-w-[900px] mobile:text-[42px]">
              I build wild things <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-[#F598F2]">
                from one idea.
              </span>
            </h1>
            <p className="text-base text-white/60 max-w-[500px] leading-relaxed mt-2 mobile:text-sm">
              I am Sajal Yadav, a Full Stack Developer focusing on building next-generation web applications, smart contracts, and interactive solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-4">
              <a
                href="#projects"
                className="cta-button px-6 py-3 border border-white text-xs tracking-wider uppercase font-bold rounded-full text-white"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 transition-all text-xs tracking-wider uppercase font-bold rounded-full text-white backdrop-blur-sm"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-white/20 hover:border-white/50 transition-all text-xs tracking-wider uppercase font-bold rounded-full text-white/80 hover:text-white"
              >
                Resume PDF
              </a>
            </div>
          </div>

          <div className="flex justify-center animate-bounce pt-8">
            <ArrowDown className="text-white/40" size={20} />
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SECTION */}
      <section id="about" className="py-24 px-6 border-t border-white/5 bg-black/90 flex justify-center relative">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#F598F2]/5 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="w-full max-w-[1340px] flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">02 // Who I Am</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">About Me</h2>
          </div>

          <div className="grid grid-cols-3 gap-8 items-start mobile:grid-cols-1">
            <div className="col-span-2 flex flex-col gap-6 text-white/70 text-base leading-relaxed">
              <p>
                Currently a Computer Science and Engineering student at <strong>Bennett University, India</strong>, I focus on turning complex challenges into streamlined, high-quality code. My passion spans web apps, decentralized networks, blockchain environments, and product prototyping.
              </p>
              <p>
                My engineering journey began with curious tinkering and grew into professional development. Whether launching highly reactive UI, building game engines in Pygame, or connecting backends to decentralised smart contracts, my goal is to deliver excellence.
              </p>

              {/* Stats panel */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h4 className="text-4xl font-extrabold text-[#F598F2]">{projects.length}</h4>
                  <p className="text-xs text-white/50 uppercase tracking-wider font-semibold mt-1">Published Projects</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h4 className="text-4xl font-extrabold text-[#F598F2]">4+</h4>
                  <p className="text-xs text-white/50 uppercase tracking-wider font-semibold mt-1">Years Coding</p>
                </div>
              </div>
            </div>

            {/* Info panel / tags */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-6 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white/90">Current Focus</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Web Apps', 'Blockchain', 'Product Building'].map((tag) => (
                  <span key={tag} className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-white/15 pt-4 text-sm text-white/60">
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="text-white">India</span>
                </div>
                <div className="flex justify-between">
                  <span>University:</span>
                  <span className="text-white text-right">Bennett University</span>
                </div>
                <div className="flex justify-between">
                  <span>Email:</span>
                  <a href="mailto:sajalkumar1785@gmail.com" className="text-[#F598F2] hover:underline">sajalkumar1785@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 border-t border-white/5 bg-black/95 flex justify-center relative">
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#F598F2]/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="w-full max-w-[1340px] flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">03 // Tech Stack</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">My Skills</h2>
          </div>

          <div className="grid grid-cols-4 gap-6 md-tablet:grid-cols-2 mobile:grid-cols-1">
            {skillsData.map((group) => (
              <div key={group.title} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex flex-col gap-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/10 rounded-lg">
                    {group.icon}
                  </div>
                  <h3 className="font-bold text-base text-white">{group.title}</h3>
                </div>
                <ul className="flex flex-col gap-2 mt-2">
                  {group.list.map((item) => (
                    <li key={item} className="text-sm text-white/70 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F598F2] opacity-80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/50">Tools & Environments</h3>
            <div className="flex flex-wrap gap-2.5">
              {toolsList.map((tool) => (
                <span
                  key={tool}
                  className="text-xs bg-white/5 border border-white/10 hover:border-[#F598F2] transition-colors text-white/80 px-3.5 py-1.5 rounded-full font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 border-t border-white/5 bg-black/90 flex justify-center relative">
        <div className="w-full max-w-[1340px] flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">04 // Creations</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">My Projects</h2>
          </div>

          {projects.length === 0 ? (
            <p className="text-sm text-white/40">No projects found. Add projects in the admin panel.</p>
          ) : (
            <div className="grid grid-cols-3 gap-8 md-tablet:grid-cols-2 mobile:grid-cols-1">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between backdrop-blur-sm group"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#F598F2] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/60 mt-3 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tech_stack?.map((tech) => (
                        <span key={tech} className="text-[10px] bg-white/10 text-white/80 px-2 py-0.5 rounded-md font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 mt-6 border-t border-white/10 pt-4">
                    {/* Primary actions */}
                    <div className="flex gap-4">
                      {project.code_link && (
                        <a
                          href={project.code_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-white/80 hover:text-white flex items-center gap-1 font-semibold uppercase"
                        >
                          Code <GithubIcon size={12} />
                        </a>
                      )}
                      {project.demo_link && (
                        <a
                          href={project.demo_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#F598F2] hover:text-[#f8b4f6] flex items-center gap-1 font-semibold uppercase"
                        >
                          Live Demo <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    {/* Related links */}
                    {project.related_links && project.related_links.trim().length > 0 && (
                      <div className="flex flex-wrap gap-2 text-[10px] text-white/40">
                        {project.related_links.split(',').map((pair, i) => {
                          const parts = pair.split(':');
                          const name = parts[0];
                          const url = parts.slice(1).join(':');
                          if (!name || !url) return null;
                          return (
                            <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-0.5">
                              {name} <ArrowDown size={8} className="-rotate-135" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 5. EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 border-t border-white/5 bg-black/95 flex justify-center relative">
        <div className="w-full max-w-[1340px] flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">05 // Professional</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Experience</h2>
          </div>

          <div className="relative border-l border-white/10 pl-6 ml-4 flex flex-col gap-12">
            
            {/* Singari Investments */}
            <div className="relative">
              {/* Dot indicator */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#F598F2] border-4 border-black" />
              
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-white">Web Developer</h3>
                <span className="text-xs font-mono text-white/50">Sep 2025 - Nov 2025</span>
              </div>
              <h4 className="text-sm font-semibold text-[#F598F2] mt-1">Singari Investments (Remote)</h4>
              
              <p className="text-sm text-white/60 mt-4 max-w-[800px] leading-relaxed">
                Worked actively on web application development, custom interface implementations, feature enhancements, and optimizing user journeys. Leveraged high-fidelity component structures to refine charting mechanisms and customer dashboards.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. EDUCATION SECTION */}
      <section id="education" className="py-24 px-6 border-t border-white/5 bg-black/90 flex justify-center relative">
        <div className="w-full max-w-[1340px] flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">06 // Learning Path</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Education</h2>
          </div>

          <div className="relative border-l border-white/10 pl-6 ml-4 flex flex-col gap-12">
            
            {/* University */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#F598F2] border-4 border-black" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-white">Bennett University</h3>
                <span className="text-xs font-mono text-white/50">2024 - 2028</span>
              </div>
              <h4 className="text-sm font-semibold text-white/60 mt-1">B.Tech in Computer Science Engineering</h4>
            </div>

            {/* High School */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#F598F2]/60 border-4 border-black" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-white">High School</h3>
                <span className="text-xs font-mono text-white/50">2022 - 2024</span>
              </div>
              <h4 className="text-sm font-semibold text-white/60 mt-1">Science Stream</h4>
            </div>

          </div>

        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 border-t border-white/5 bg-black/95 flex justify-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F598F2]/5 rounded-full filter blur-[150px] pointer-events-none" />
        <div className="w-full max-w-[1340px] flex flex-col gap-12 relative z-10">
          
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#F598F2] tracking-widest">07 // Collaboration</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Get In Touch</h2>
          </div>

          <div className="grid grid-cols-2 gap-12 mobile:grid-cols-1">
            
            {/* Left side details */}
            <div className="flex flex-col gap-8">
              <p className="text-base text-white/60 leading-relaxed max-w-[450px]">
                I’m always open to talking about development jobs, internships, freelance opportunities, or wild ideas. Drop a message!
              </p>

              <div className="flex flex-col gap-4 text-sm mt-4">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#F598F2]" />
                  <a href="mailto:sajalkumar1785@gmail.com" className="text-white/80 hover:text-white transition-colors">
                    sajalkumar1785@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-[#F598F2]" />
                  <span className="text-white/80">
                    Bennett University, India
                  </span>
                </div>
              </div>

              {/* Social row */}
              <div className="flex gap-4 mt-2">
                <a
                  href="https://github.com/ydvSajal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/30 rounded-lg text-xs text-white/80 hover:text-white transition-all bg-white/5"
                >
                  <GithubIcon size={14} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sajal-yadav-6a0b5930a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/30 rounded-lg text-xs text-white/80 hover:text-white transition-all bg-white/5"
                >
                  <LinkedinIcon size={14} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Right side contact form */}
            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 bg-white/5 p-8 border border-white/10 rounded-2xl backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-2">Send Message</h3>
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-name" className="text-[10px] uppercase font-semibold text-white/50">Your Name</label>
                <input
                  id="form-name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 focus:border-[#F598F2] outline-none rounded-lg px-4 py-2.5 text-sm text-white transition-all font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-email" className="text-[10px] uppercase font-semibold text-white/50">Your Email</label>
                <input
                  id="form-email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 focus:border-[#F598F2] outline-none rounded-lg px-4 py-2.5 text-sm text-white transition-all font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-message" className="text-[10px] uppercase font-semibold text-white/50">Message</label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  placeholder="Hey, let's collaborate on this project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 focus:border-[#F598F2] outline-none rounded-lg px-4 py-2.5 text-sm text-white transition-all resize-none font-sans"
                />
              </div>

              {formStatus.message && (
                <div className={`p-3 rounded-lg text-xs font-semibold ${formStatus.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                  {formStatus.message}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full py-3 bg-[#F598F2] hover:bg-[#eb7de7] transition-all text-black font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2"
              >
                Send Message <Send size={12} />
              </button>
            </form>

          </div>

        </div>
      </section>

    </div>
  );
}
