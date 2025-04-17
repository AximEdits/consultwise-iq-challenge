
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
            {/* Placeholder for company logos - replace with actual logos */}
            <div className="w-24 h-12 bg-gray-200 flex items-center justify-center rounded">
              <span className="text-gray-500 text-xs">Consultwise</span>
            </div>
            <div className="w-24 h-12 bg-gray-200 flex items-center justify-center rounded">
              <span className="text-gray-500 text-xs">The Migration</span>
            </div>
            <div className="w-24 h-12 bg-gray-200 flex items-center justify-center rounded">
              <span className="text-gray-500 text-xs">Studywise</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThankYouScreen;
