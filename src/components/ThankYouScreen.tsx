
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const ThankYouScreen: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-2xl font-bold text-consultwise-primary">
            Assessment Completed
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-700 mb-6">
            Thank you for completing the assessment. Your responses have been submitted successfully.
          </p>
          <p className="text-gray-600 mb-4">
            Your results have been sent to our team for review and you will be contacted about next steps in the process.
          </p>
          <p className="text-gray-500 text-sm">
            You can click "View Your Results" below to see a summary of your performance.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThankYouScreen;
