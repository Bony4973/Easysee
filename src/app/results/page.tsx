import AnalysisResultsView from '@/components/results/analysis-results-view';

export default function ResultsPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">Analysis Results</h1>
        <p className="mt-3 text-lg text-foreground/80">
          Here's what our AI found based on the image you provided.
        </p>
      </header>
      
      <AnalysisResultsView />
    </div>
  );
}
