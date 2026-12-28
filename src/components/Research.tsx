
import { FileText, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Research = () => {
  const tech = ['Python', 'NumPy', 'Scikit-learn', 'Pandas'];

  const highlights = [
    'Gated Feature Interaction Network written from scratch in pure NumPy, with Feature Attention Gates',
    '14-dimensional feature space built with Borderline-SMOTE and Recursive Feature Elimination',
    'Late fusion with a 6-model tree ensemble, boosting performance by 3.5%'
  ];

  const results = [
    { value: '89.00%', label: 'Accuracy' },
    { value: '93.00%', label: 'Recall' },
    { value: '0.9333', label: 'AUC' },
  ];

  return (
    <section id="research" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Research</h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Deep learning for early diabetes detection, carried out at SASTRA University.
          </p>
        </div>

        <Card className="overflow-hidden hover:shadow-lift transition-shadow duration-300">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-3 p-6 sm:p-8 lg:p-12 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-bold">
                  RFE-GFIN: A Gated Feature Interaction Network with Pairwise Interaction Engineering for Diabetes Classification
                </h3>
                <p className="font-medium">T. Siddharth Abhimanyu, Emily Jenifer A</p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  A hybrid system for the PIMA Indian Diabetes Dataset that combines feature engineering,
                  a purpose-built deep network and a diverse tree ensemble.
                </p>

                <div className="flex flex-wrap gap-2">
                  {tech.map((item) => (
                    <span key={item} className="bg-muted px-3 py-1 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <a href="https://drive.google.com/file/d/16UE9_FltnQOLTftw-ZBlUoyRYQpJph8X/view" target="_blank" rel="noopener noreferrer">
                      <FileText className="w-4 h-4 mr-2" />
                      Read the Paper
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://github.com/Siddharth-2323/GFIN" target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-2 bg-muted/40 border-t lg:border-t-0 lg:border-l border-border p-6 sm:p-8 lg:p-12 flex flex-col justify-center gap-8">
                <dl className="grid grid-cols-3 gap-4 tabular-nums">
                  {results.map((result) => (
                    <div key={result.label} className="flex flex-col-reverse">
                      <dt className="text-sm text-muted-foreground">{result.label}</dt>
                      <dd className="text-xl sm:text-2xl font-bold tracking-tight text-brand">{result.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="space-y-4">
                  {highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Research;
