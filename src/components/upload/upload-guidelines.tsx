'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, CheckCircle } from 'lucide-react';

const guidelines = [
  "Use clear and focused eye images",
  "Ensure good lighting with no glare or shadows",
  "Keep the full eye centered in the frame",
  "Remove glasses or lenses before capturing",
  "Avoid blurry, filtered, or edited images",
  "Use accepted formats: JPG / JPEG / PNG",
  "Recommended size: 512 × 512 px or higher",
  "Upload one eye per image",
  "Ensure the camera lens is clean",
  "Do not upload AI-generated or downloaded images"
];

export default function UploadGuidelines() {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex items-center space-x-2 mb-2">
          <Info className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Image Upload Guidelines</CardTitle>
        </div>
        <CardDescription>Follow these tips for the best analysis results.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {guidelines.map((line, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-foreground/90">{line}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
