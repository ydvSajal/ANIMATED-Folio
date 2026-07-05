import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { useLocation } from 'react-router-dom';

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

export default function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollLinks = [
    { label: 'About', href: isHome ? '#about' : '/#about' },
    { label: 'Skills', href: isHome ? '#skills' : '/#skills' },
    { label: 'Education', href: isHome ? '#education' : '/#education' },
    { label: 'Projects', href: isHome ? '#projects' : '/#projects' },
    { label: 'Contact', href: isHome ? '#contact' : '/#contact' },
  ];

  const handleLinkClick = (e, href) => {
    if (isHome && href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black/60 border-t border-white/5 py-12 px-6 flex justify-center">
      <div className="w-full max-w-[1340px] flex flex-col gap-8">
        
        {/* Upper Row: Brand & Quick links */}
        <div className="flex flex-wrap justify-between items-start gap-8">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white/90">
              SAJAL YADAV<span className="text-[#F598F2]">.</span>
            </h3>
            <p className="text-sm text-white/50 mt-2 max-w-[320px]">
              Crafting premium digital products, robust smart contracts, and interactive user experiences.
            </p>
          </div>

          {/* Quick Scrolls */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">Navigate</span>
            <div className="flex gap-4 flex-wrap">
              {scrollLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs text-white/60 hover:text-white transition-colors uppercase font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">Connect</span>
            <div className="flex gap-4">
              <a
                href="https://github.com/ydvSajal"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-[#F598F2] transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/sajal-yadav-6a0b5930a"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-[#F598F2] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href="mailto:sajalkumar1785@gmail.com"
                className="p-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-[#F598F2] transition-colors"
                aria-label="Email Sajal"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Lower Row: Copyright & Scroll to Top */}
        <div className="flex justify-between items-center border-t border-white/5 pt-8 mt-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Sajal Yadav. Built with passion from one idea.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-white text-white/60 hover:text-white transition-colors uppercase font-semibold text-[10px]"
            aria-label="Scroll to top"
          >
            Back to Top <ArrowUp size={12} />
          </button>
        </div>

      </div>
    </footer>
  );
}
