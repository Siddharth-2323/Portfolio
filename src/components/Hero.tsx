
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const tags = [
    { label: 'React Native', position: '-top-4 -left-2 xl:-left-4' },
    { label: 'AWS', position: 'top-1/4 -right-2 xl:-right-8' },
    { label: 'Node.js', position: 'top-1/2 -left-2 xl:-left-8' },
    { label: 'Machine Learning', position: '-bottom-4 right-1/4' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 lg:pt-28 pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_40%,hsl(var(--brand)/0.10),transparent)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] xl:tracking-[-0.035em]">
              <span className="block animate-rise">Hello, I'm</span>
              <span className="block animate-rise [animation-delay:80ms]">Siddharth Abhimanyu Thirupathi</span>
              <span className="block mt-3 text-brand text-2xl sm:text-3xl lg:text-4xl xl:text-5xl italic font-medium animate-rise [animation-delay:160ms]">
                Software Engineer
              </span>
            </h1>

            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-xl animate-rise [animation-delay:240ms]">
              I build scalable web and mobile applications, and apply machine learning and deep learning to real-world problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 animate-rise [animation-delay:320ms]">
              <Button size="lg" className="group" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowDown size={16} className="ml-2 group-hover:translate-y-1 transition-transform" />
                </a>
              </Button>

              <Button variant="outline" size="lg" className="sm:hidden" asChild>
                <a href="/Siddharth-Abhimanyu-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </Button>
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Floating tags */}
              {tags.map((tag, index) => (
                <div
                  key={tag.label}
                  className={`absolute ${tag.position} z-10 animate-rise`}
                  style={{ animationDelay: `${600 + index * 120}ms` }}
                >
                  <div
                    className="bg-card border border-border rounded-lg px-3 py-2 shadow-lift text-sm font-medium animate-drift"
                    style={{ animationDelay: `${index * -1.5}s` }}
                  >
                    {tag.label}
                  </div>
                </div>
              ))}

              {/* Main image container */}
              <div className="relative rounded-3xl p-2 bg-card border border-border shadow-lift">
                <img
                  src="/profile.jpg"
                  alt="Siddharth Abhimanyu Thirupathi giving two thumbs up on a beach"
                  width={1200}
                  height={919}
                  className="w-full h-auto object-cover rounded-2xl animate-reveal"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
