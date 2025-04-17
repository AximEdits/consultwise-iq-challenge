
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const ThankYouScreen: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <Card className="w-full max-w-md shadow-lg text-center">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-2xl font-bold text-consultwise-primary">
            Thank You for Completing the Test
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            Your test has been successfully submitted. Our team will review your
            application and get back to you soon.
          </p>
          
          <div className="flex justify-center space-x-6 mt-8">
            <img 
              src="/logos/the-migration.webp" 
              alt="The Migration Logo" 
              className="w-24 h-12 object-contain hover:scale-105 transition-transform"
              onError={(e) => {
                const imgElement = e.target as HTMLImageElement;
                imgElement.onerror = null; // Prevent infinite error loop
                imgElement.src = 'https://placehold.co/200x100?text=The+Migration';
              }}
            />
            <img 
              src="/logos/studywise.webp" 
              alt="Studywise Logo" 
              className="w-24 h-12 object-contain hover:scale-105 transition-transform"
              onError={(e) => {
                const imgElement = e.target as HTMLImageElement;
                imgElement.onerror = null; // Prevent infinite error loop
                imgElement.src = 'https://placehold.co/200x100?text=Studywise';
              }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThankYouScreen;
