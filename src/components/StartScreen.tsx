
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Candidate } from "@/types/iq-test";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

interface StartScreenProps {
  onStart: (candidate: Candidate) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    const ageValue = parseInt(age, 10);
    if (isNaN(ageValue) || ageValue <= 0) {
      setError("Please enter a valid age");
      return;
    }

    onStart({ name: name.trim(), age: ageValue });
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <div className="flex justify-center space-x-6 mb-8">
        <img 
          src="/lovable-uploads/56ee02ec-3042-4e0d-81a3-ed3b4fb437f7.png" 
          alt="ConsultWise Logo" 
          className="h-16 object-contain hover:scale-105 transition-transform"
        />
        <img 
          src="/lovable-uploads/5b8b8c36-fdb2-4124-b8e9-6d7d0233fa7d.png" 
          alt="Education Logo" 
          className="h-16 object-contain hover:scale-105 transition-transform"
        />
        <img 
          src="/lovable-uploads/2973cf3f-edce-4e50-87ce-2e351b818bc0.png" 
          alt="Migration Logo" 
          className="h-16 object-contain hover:scale-105 transition-transform"
        />
      </div>

      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-consultwise-primary">
            IQ Test for Job Applicants
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-consultwise-primary/20 focus:border-consultwise-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="1"
                  max="120"
                  className="border-consultwise-primary/20 focus:border-consultwise-primary"
                />
              </div>
              {error && <p className="text-destructive text-sm">{error}</p>}
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button 
            onClick={handleSubmit} 
            className="w-full bg-consultwise-primary hover:bg-consultwise-secondary"
          >
            Start Test
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-6 text-sm text-gray-500 max-w-md text-center">
        <p>
          This test contains 30 questions to assess your analytical and problem-solving skills. 
          Your results will be reviewed as part of your application.
        </p>
      </div>
    </div>
  );
};

export default StartScreen;
