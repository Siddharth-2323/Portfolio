
import { User, Users, GraduationCap, Award, Code } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const technicalSkills = [
    'Machine Learning', 'Deep Learning', 'Prompt Engineering',
    'AI-Assisted Dev', 'API Management', 'MERN Stack',
    'React Native', 'Node.js', 'Express.js',
    'Python', 'FastAPI', 'C++',
    'Java', 'SQL', 'PostgreSQL',
    'MongoDB', 'Docker', 'AWS',
    'GitHub Actions', 'Git', 'OpenCV',
    'NumPy', 'Pandas', 'Scikit-learn'
  ];

  const softSkills = [
    'Public Speaking',
    'Decision Making',
    'Problem Solving',
    'Event Management',
  ];

  const education = [
    {
      institution: 'SASTRA University, Thanjavur',
      degree: 'B.Tech in Information and Communication Technology',
      year: 'Aug 2023 - Present',
      grade: 'CGPA: 8.14',
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      institution: 'Sri Guru Junior College',
      degree: 'Intermediate',
      year: 'Completed',
      grade: '98.1%',
      icon: <Award className="w-5 h-5" />
    },
    {
      institution: 'Vignan Prabodhananda Prashanthi Nikethan (CBSE)',
      degree: 'High School',
      year: 'Completed',
      grade: '88%',
      icon: <Award className="w-5 h-5" />
    }
  ];

  const stats = [
    { value: '18,000+', label: 'Downloads of the sastranet app' },
    { value: '1,000+', label: 'Concurrent exam candidates, load-tested' },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a software engineer who builds scalable, high-performance web and mobile applications,
            with experience applying machine learning and deep learning to real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Personal Info */}
          <div className="space-y-6 lg:space-y-8">
            <Card className="p-6 sm:p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-brand" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold">Personal Info</h3>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  <p className="text-base sm:text-lg leading-relaxed">
                    I've delivered production systems like sastranet, the SASTRA student app with 18,000+ downloads,
                    and <span className="whitespace-nowrap">AI-SEB</span>, an AI-powered exam platform built for 1,000+ concurrent candidates.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed">
                    I design scalable RESTful APIs and ship containerized applications with Docker, AWS and CI/CD
                    pipelines. In 2026 I worked on cloud automation as a Software Engineering Intern at Fidelity Investments.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Technical Skills */}
            <Card className="p-6 sm:p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                    <Code className="w-6 h-6 text-brand" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold">Technical Skills</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {technicalSkills.map((skill) => (
                    <div key={skill} className="bg-muted/60 rounded-lg px-2 py-2.5 flex items-center justify-center text-center font-medium text-xs sm:text-sm hover:bg-brand/10 hover:text-brand transition-colors">
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Soft Skills and Education */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {/* Soft Skills */}
            <Card className="p-6 sm:p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-brand" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold">Soft Skills</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {softSkills.map((skill) => (
                    <div key={skill} className="bg-muted/60 rounded-lg px-2 py-3 flex items-center justify-center text-center font-medium text-sm hover:bg-brand/10 hover:text-brand transition-colors">
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="p-6 sm:p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-brand" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold">Education</h3>
                </div>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.institution} className="flex space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                        {edu.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-base">{edu.institution}</h4>
                        <p className="text-muted-foreground text-sm">{edu.degree}</p>
                        <div className="flex flex-wrap gap-x-4 text-sm tabular-nums">
                          <span className="text-brand font-medium">{edu.year}</span>
                          <span className="text-muted-foreground">{edu.grade}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 lg:gap-8 flex-1">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-4 sm:p-6 flex items-center justify-center text-center">
                  <CardContent className="p-0">
                    <div className="text-2xl sm:text-4xl font-bold tracking-tight text-brand mb-2">{stat.value}</div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
