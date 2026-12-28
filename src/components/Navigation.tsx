
import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Research', href: '#research' },
  { name: 'Contact', href: '#contact' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    // Only the section crossing the middle of the screen counts as active
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(`#${entry.target.id}`)),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Main" className={`fixed top-0 left-0 right-0 ${isOpen ? 'bg-background' : 'bg-background/80'} backdrop-blur-md border-b border-border z-50`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <a href="#home" className="text-2xl font-bold tracking-tight text-foreground rounded-sm">
            Siddharth
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-4 lg:space-x-8 text-sm lg:text-base">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-current={active === item.href ? 'location' : undefined}
                className="relative py-1 rounded-sm text-muted-foreground hover:text-foreground aria-[current]:text-foreground transition-colors duration-300 font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand after:scale-x-0 after:transition-transform after:duration-300 aria-[current]:after:scale-x-100"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Resume Button - Desktop */}
          <div className="hidden sm:flex items-center">
            <Button variant="outline" size="sm" asChild>
              <a href="/Siddharth-Abhimanyu-Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={16} className="mr-2" />
                Resume
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="flex items-center justify-center w-11 h-11 -mr-2.5 rounded-lg text-muted-foreground hover:text-foreground"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={active === item.href ? 'location' : undefined}
                  className="py-3 rounded-sm text-muted-foreground hover:text-foreground aria-[current]:text-foreground aria-[current]:font-medium transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
