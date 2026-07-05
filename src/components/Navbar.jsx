import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');
  const location = useLocation();

  const isHome = location.pathname === '/';

  // Live Clock for Greater Noida, India (IST)
  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTime(`IST ${formatter.format(new Date())}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { num: '01', label: 'Home', href: isHome ? '#hero' : '/' },
    { num: '02', label: 'About', href: isHome ? '#about' : '/#about' },
    { num: '03', label: 'Skills', href: isHome ? '#skills' : '/#skills' },
    { num: '04', label: 'Projects', href: isHome ? '#projects' : '/#projects' },
    { num: '05', label: 'Experience', href: isHome ? '#experience' : '/#experience' },
    { num: '06', label: 'Blog', href: '/blog', isRoute: true },
    { num: '07', label: 'Admin', href: '/admin', isRoute: true },
  ];

  const handleLinkClick = (e, link) => {
    setMenuOpen(false);
    if (!link.isRoute && isHome) {
      e.preventDefault();
      const element = document.querySelector(link.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 w-full z-30 flex justify-center">
      <div className="w-full max-w-[1340px] py-9 px-6 flex items-center justify-between mobile:py-6 mobile:px-5">
        
        {/* Left: Logo/Home Link */}
        <Link to="/" className="text-sm font-bold tracking-tight text-white/90 hover:text-white transition-colors">
          SAJAL<span className="text-[#F598F2]">.</span>YADAV
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="flex items-center gap-8 mobile:hidden" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const content = (
              <span className="nav-link-container flex items-baseline gap-1 py-1 cursor-pointer">
                <span className="text-[8px] leading-3 tracking-[-0.08px] font-medium uppercase text-white/50">
                  {link.num}
                </span>
                <span className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase text-white/80 hover:text-white transition-colors">
                  {link.label}
                </span>
                <span className="nav-link-underline" />
              </span>
            );

            return link.isRoute ? (
              <Link key={link.label} to={link.href} onClick={(e) => handleLinkClick(e, link)}>
                {content}
              </Link>
            ) : (
              <a key={link.label} href={link.href} onClick={(e) => handleLinkClick(e, link)}>
                {content}
              </a>
            );
          })}
        </nav>

        {/* Right Side Info */}
        <div className="flex items-center gap-8 text-xs leading-4 tracking-[-0.12px] font-medium uppercase mobile:gap-4">
          <a href="mailto:sajalkumar1785@gmail.com" className="hover:text-white/80 transition-colors flex items-center gap-1 mobile:hidden">
            sajalkumar1785@gmail.com <ArrowUpRight size={12} className="opacity-60" />
          </a>
          <div className="font-mono text-white/70" aria-live="polite">
            {time || 'IST 00:00:00'}
          </div>
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden mobile:flex items-center justify-center p-2 text-white hover:text-white/80 transition-colors focus:outline-none"
            aria-expanded={menuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      {menuOpen && (
        <div className="fixed inset-0 top-[70px] bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md transition-all duration-300">
          <nav className="flex flex-col gap-6 py-10 px-6" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const content = (
                <span className="flex items-baseline gap-2 py-3 border-b border-white/5">
                  <span className="text-[10px] font-medium text-white/40 uppercase">
                    {link.num}
                  </span>
                  <span className="text-2xl leading-8 font-medium uppercase text-white/90">
                    {link.label}
                  </span>
                </span>
              );

              return link.isRoute ? (
                <Link key={link.label} to={link.href} onClick={(e) => handleLinkClick(e, link)}>
                  {content}
                </Link>
              ) : (
                <a key={link.label} href={link.href} onClick={(e) => handleLinkClick(e, link)}>
                  {content}
                </a>
              );
            })}
            <a href="mailto:sajalkumar1785@gmail.com" className="text-sm text-white/60 hover:text-white py-4 flex items-center gap-2">
              sajalkumar1785@gmail.com <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
