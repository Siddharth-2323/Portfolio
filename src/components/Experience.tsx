
import { Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineering Intern',
      company: 'Fidelity Investments',
      period: 'Jun 2026 - Aug 2026',
      location: 'Bangalore',
      description: 'Worked on cloud automation, deployment pipelines and database workflows.',
      achievements: [
        'Designed and implemented AWS Batch and AWS Lambda resources for automated workloads, containerizing Batch jobs with Docker',
        'Built CI/CD pipelines that automate deployments across multiple environments, improving release consistency and reducing manual intervention',
        'Automated database workflows using Control-M, working with Oracle RDS and Snowflake for procedures and data operations',
        'Integrated SonarQube into development workflows'
      ],
      iconImage: '/fidelity-investments.svg',
      iconClass: 'h-11 w-auto',
    },
    {
      title: 'Team Lead',
      company: 'sastranet Development Team',
      period: 'Apr 2025 - Sep 2026',
      location: 'Thanjavur',
      description: 'Led the team maintaining and scaling the SASTRA student app, with 18,000+ downloads.',
      achievements: [
        'Ran Agile delivery with sprint planning, daily stand-ups and task tracking on Kanban boards',
        'Organized university-wide events and meetings, addressing real-time problems',
        'Brought student clubs and the student body together through sastranet'
      ],
      iconImage: '/lovable-uploads/0dfe4255-6507-44b2-a262-5e7555f9594c.png',
      iconClass: 'w-12 h-12 rounded-lg bg-black p-1.5 object-contain',
    }
  ];

  return (
    <section id="experience" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Wanna see{' '}
            <br className="hidden sm:block" />
            my experience?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            From leading a student app team to building cloud automation at Fidelity Investments, here's my journey so far.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <Card key={exp.company} className="overflow-hidden hover:shadow-lift transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                  {/* Left side - Company info */}
                  <div className="bg-muted/40 p-6 sm:p-8 lg:p-12">
                    <img 
                      src={exp.iconImage} 
                      alt="" 
                      className={`${exp.iconClass} mb-6`}
                    />
                    <h3 className="text-2xl font-bold mb-2">{exp.company}</h3>
                    <p className="text-lg font-semibold text-brand mb-3">{exp.title}</p>
                    <div className="space-y-1.5 text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Details */}
                  <div className="lg:col-span-2 p-6 sm:p-8 lg:p-12">
                    <p className="text-lg text-foreground mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    <h4 className="font-semibold text-lg mb-4">Key Achievements:</h4>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement) => (
                        <li key={achievement} className="flex items-start space-x-3">
                          <span className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-muted-foreground max-w-[70ch]">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12 lg:mt-16">
          <Card className="max-w-2xl mx-auto p-8 bg-brand/5 border-brand/15">
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold mb-4">Ready to collaborate?</h3>
              <p className="text-muted-foreground mb-6">
                Let's build something amazing together. I'm always open to discussing new opportunities and exciting projects.
              </p>
              <Button size="lg" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
