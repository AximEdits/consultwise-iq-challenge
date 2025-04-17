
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
              src="/lovable-uploads/56ee02ec-3042-4e0d-81a3-ed3b4fb437f7.png" 
              alt="ConsultWise Logo" 
              className="h-12 object-contain hover:scale-105 transition-transform"
            />
            <img 
              src="/lovable-uploads/5b8b8c36-fdb2-4124-b8e9-6d7d0233fa7d.png" 
              alt="Education Logo" 
              className="h-12 object-contain hover:scale-105 transition-transform"
            />
            <img 
              src="/lovable-uploads/2973cf3f-edce-4e50-87ce-2e351b818bc0.png" 
              alt="Migration Logo" 
              className="h-12 object-contain hover:scale-105 transition-transform"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThankYouScreen;
