import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import { HelpCircle, AlertTriangle, BookCheck, Shield } from 'lucide-react';
  import { BackButton } from '@/components/back-button';
  
  export default function AboutPage() {
    return (
      <div className="space-y-8">
        <BackButton />
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
              <HelpCircle className="h-10 w-10" />
              About Tafseel-al-Quran
            </CardTitle>
            <CardDescription className="text-lg max-w-3xl mx-auto">
              An educational platform dedicated to exploring the depths of the Quran and authentic Islamic Knowledge, built with modern technology to be accessible to all.
            </CardDescription>
          </CardHeader>
        </Card>
  
        <Card>
          <CardHeader>
             <div className="flex items-center gap-3">
                <BookCheck className="h-8 w-8 text-primary" />
                <CardTitle className="text-3xl font-bold font-headline">Our Mission</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground text-base">
            <p>
              Tafseel-al-Quran was built with the humble intention of making the profound wisdom of the Quran and authentic Islamic knowledge more accessible to everyone. Our goal is to provide a platform that is not only educational but also spiritually uplifting, offering clear, nuanced, and reliable explanations of Quranic verses and critical Islamic concepts.
            </p>
            <p>
              We aim to combat misinformation and foster a deeper, more reflective understanding of the faith, using technology to bridge cultures and generations.
            </p>
          </CardContent>
        </Card>
  
        <Card className="border-destructive/50 shadow-lg shadow-destructive/10">
          <CardHeader>
             <div className="flex items-center gap-3 text-destructive">
                <Shield className="h-8 w-8" />
                <CardTitle className="text-3xl font-bold font-headline">Important Disclaimer</CardTitle>
            </div>
             <CardDescription>Please read the following points carefully. This application is an educational tool, not a source of religious rulings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
             <div className="flex items-start gap-4">
                <AlertTriangle className="h-5 w-5 mt-1 flex-shrink-0 text-primary" />
                <div>
                    <h4 className='font-semibold text-foreground'>For Educational Purposes Only</h4>
                    <p>This application is intended for educational and informational purposes. It is not a substitute for scholarly works or formal religious rulings (Fatwas). For any serious religious matter or legal ruling, you must consult a qualified and recognized Islamic scholar in your community.</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <AlertTriangle className="h-5 w-5 mt-1 flex-shrink-0 text-primary" />
                <div>
                    <h4 className='font-semibold text-foreground'>Data & AI Accuracy</h4>
                    <p>The Quranic text and translations are sourced from reliable public APIs (like api.alquran.cloud). However, AI-generated explanations, while helpful, are based on patterns in data and are not infallible. They may contain errors or lack the nuance of a trained scholar. Always verify critical information.</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <AlertTriangle className="h-5 w-5 mt-1 flex-shrink-0 text-primary" />
                <div>
                    <h4 className='font-semibold text-foreground'>No Copyright Infringement Intended</h4>
                    <p>This is a project built for learning and demonstration. All copyrights for the original Quranic text, translations, and tafseer belong to their respective publishers and scholars. If you are a copyright holder and believe your work has been used improperly, please contact us for its immediate removal.</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  