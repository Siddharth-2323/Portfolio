
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const featuredProjects = [
    {
      title: 'sastranet',
      category: 'Mobile App',
      description: 'The student app for SASTRA University, on Android and iOS with 18,000+ downloads. I architected and scaled the APIs and backend services behind it.',
      tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'RESTful APIs supporting 5K+ concurrent users',
        'Backend containerized with Docker and deployed on cloud hosting',
        'CI/CD pipelines that automate testing and deployment',
        'High-traffic features optimized using Google Analytics'
      ],
      link: 'https://sastranet.sastra.edu/download'
    },
    {
      title: 'AI-Powered Safe Exam Browser (AI-SEB)',
      category: 'Computer Vision',
      description: 'An exam platform that flags suspicious behaviour with a multi-model computer vision pipeline, while an invigilator makes the final decision.',
      tech: ['Python', 'FastAPI', 'MediaPipe', 'OpenCV', 'PostgreSQL'],
      features: [
        'Tracks head pose, gaze and mouth movement, and detects phones, books and extra people',
        'YuNet fallback for small, dark faces',
        'Flags need several frames in a row and keep an annotated evidence frame',
        'Runs on Docker Compose, load-tested with 1,000+ concurrent candidates'
      ],
      link: 'https://sastranet.sastra.edu/ssb'
    }
  ];

  return (
    <section id="projects" className="py-16 lg:py-24 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Projects</h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Recent work across production mobile apps and computer vision.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <Card key={project.title} className="overflow-hidden hover:shadow-lift transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  <div className="lg:col-span-3 p-6 sm:p-8 lg:p-12 space-y-6">
                    {/* Category badge */}
                    <span className="inline-block bg-brand/10 text-brand px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-bold">{project.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="bg-muted px-3 py-1 rounded-full text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <Button asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Project
                      </a>
                    </Button>
                  </div>

                  {/* Features */}
                  <ul className="lg:col-span-2 bg-muted/40 border-t lg:border-t-0 lg:border-l border-border p-6 sm:p-8 lg:p-12 flex flex-col justify-center gap-4">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <span className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
