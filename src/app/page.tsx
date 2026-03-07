import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, UploadCloud, ShieldCheck, BrainCircuit } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

export default function HomePage() {
  const featureImage = placeholderImages.home.feature;

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl">
            Welcome to <span className="text-primary">EyeSee AI</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Advanced AI for early detection of common eye diseases. Upload an image of your eye and get an instant analysis.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="/upload">Upload Image & Analyze</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold text-center mb-12">How EyeSee AI Works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="items-center text-center">
                <div className="p-3 rounded-full bg-accent/20 text-accent mb-4">
                  <UploadCloud size={32} />
                </div>
                <CardTitle className="font-headline">1. Upload Your Image</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Securely upload a clear photo of your eye using our guided process.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="items-center text-center">
                 <div className="p-3 rounded-full bg-accent/20 text-accent mb-4">
                  <BrainCircuit size={32} />
                </div>
                <CardTitle className="font-headline">2. AI Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Our advanced AI model analyzes the image for indicators of common eye diseases.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="items-center text-center">
                 <div className="p-3 rounded-full bg-accent/20 text-accent mb-4">
                  <CheckCircle size={32} />
                </div>
                <CardTitle className="font-headline">3. View Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Receive a clear, concise report with potential findings and recommendations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features/Why Choose Us Section */}
      <section className="w-full py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold text-center mb-12">Why Choose EyeSee AI?</h2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Image
                src={featureImage.src}
                alt={featureImage.alt}
                data-ai-hint={featureImage.hint}
                width={featureImage.width}
                height={featureImage.height}
                className="rounded-lg shadow-md"
              />
            </div>
            <div className="space-y-6">
              <FeatureItem
                icon={<BrainCircuit className="text-primary" />}
                title="Cutting-Edge AI"
                description="Powered by state-of-the-art machine learning models trained to identify subtle signs of eye conditions."
              />
              <FeatureItem
                icon={<ShieldCheck className="text-primary" />}
                title="Privacy First"
                description="We prioritize your data security. Images are handled with encryption and processed confidentially."
              />
              <FeatureItem
                icon={<CheckCircle className="text-primary" />}
                title="Easy to Use"
                description="Our intuitive interface makes it simple for anyone to get an eye health snapshot, no technical skills required."
              />
            </div>
          </div>
        </div>
      </section>

       {/* Disclaimer Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="bg-amber-50 border-amber-200 shadow-md">
            <CardHeader>
              <CardTitle className="font-headline text-amber-700">Important Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-600">
                EyeSee AI is an informational tool and not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read or seen on this application.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureItem({ icon, title, description }: FeatureItemProps) {
  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-headline font-semibold">{title}</h3>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  );
}
