'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UploadCloud, Loader2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { performAnalysisAction } from '@/lib/actions';

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        setError('File size exceeds 5MB. Please upload a smaller image.');
        setFile(null);
        setPreviewUrl(null);
        if(fileInputRef.current) fileInputRef.current.value = ""; // Clear the input
        return;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(selectedFile.type)) {
        setError('Invalid file type. Please upload a JPG, PNG, or WEBP image.');
        setFile(null);
        setPreviewUrl(null);
        if(fileInputRef.current) fileInputRef.current.value = ""; // Clear the input
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setFile(null);
      setPreviewUrl(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || !previewUrl) {
      setError('Please select an image file.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // The previewUrl is already a data URI
      const result = await performAnalysisAction({ eyeImageDataUri: previewUrl });

      if ('error' in result) {
        throw new Error(result.error);
      }
      
      localStorage.setItem('analysisResult', JSON.stringify(result));
      toast({
        title: 'Analysis Complete',
        description: 'Redirecting to results page...',
        variant: 'default',
      });
      router.push('/results');

    } catch (e: any) {
      const errorMessage = e.message || 'An unexpected error occurred during analysis.';
      setError(errorMessage);
      toast({
        title: 'Analysis Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Upload Eye Image</CardTitle>
        <CardDescription>Select an image of your eye for AI analysis.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="eye-image">Eye Image</Label>
            <Input
              id="eye-image"
              type="file"
              accept="image/jpeg, image/png, image/webp"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 file:rounded-md file:px-3 file:py-1.5 file:mr-3 file:border-0"
              disabled={isLoading}
            />
          </div>

          {previewUrl && (
            <div className="mt-4 border rounded-md p-2 bg-muted/50">
              <p className="text-sm font-medium mb-2 text-center">Image Preview:</p>
              <Image
                src={previewUrl}
                alt="Eye image preview"
                width={300}
                height={200}
                className="rounded-md object-contain mx-auto max-h-[200px] w-auto"
              />
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 rounded-md bg-destructive/10 text-destructive text-sm flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading || !file}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <UploadCloud className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Analyzing...' : 'Upload and Analyze'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
