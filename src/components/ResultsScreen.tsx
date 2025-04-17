
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Candidate } from "@/types/iq-test";
import { Home, RefreshCcw, Share2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  candidate: Candidate;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  totalQuestions,
  candidate,
  onRestart,
}) => {
  const { toast } = useToast();
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const data = [
    { name: "Correct", value: score, color: "#22c55e" },
    { name: "Incorrect", value: totalQuestions - score, color: "#ef4444" },
  ];

  const getResultMessage = () => {
    if (percentage >= 90) return "Exceptional! Your cognitive abilities are impressive.";
    if (percentage >= 70) return "Great job! You have strong analytical skills.";
    if (percentage >= 50) return "Good work! You have solid problem-solving abilities.";
    if (percentage >= 30) return "Nice effort! With practice, you can improve your score.";
    return "Thank you for participating. Keep practicing to improve your score.";
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My IQ Test Results',
        text: `I scored ${score}/${totalQuestions} (${percentage}%) on the IQ test!`,
        url: window.location.href,
      }).then(() => {
        console.log('Shared successfully');
      }).catch((error) => {
        console.error('Error sharing:', error);
      });
    } else {
      toast({
        title: "Share",
        description: "Sharing not supported on your device. Try copying the URL manually.",
      });
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-consultwise-primary">
            Test Results for {candidate.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-8">
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold mb-2">
                <span className="text-consultwise-primary">{score}</span>
                <span className="text-gray-500">/{totalQuestions}</span>
              </h3>
              <p className="text-xl text-gray-700">
                Score: {percentage}%
              </p>
            </div>
            
            <div className="h-64 w-full">
              <ChartContainer 
                config={{
                  correct: {
                    label: "Correct",
                    theme: { 
                      light: "#22c55e",
                      dark: "#22c55e"  // Adding the missing dark property
                    },
                  },
                  incorrect: {
                    label: "Incorrect",
                    theme: { 
                      light: "#ef4444",
                      dark: "#ef4444"  // Adding the missing dark property
                    },
                  },
                }}
                className="h-64"
              >
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                </PieChart>
              </ChartContainer>
            </div>

            <p className="text-center text-gray-600 mt-4">
              {getResultMessage()}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
            <Button 
              variant="outline" 
              className="flex items-center" 
              onClick={onRestart}
            >
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Button>
            <Button 
              variant="outline" 
              className="flex items-center" 
              onClick={() => window.location.reload()}
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Take Test Again
            </Button>
            <Button 
              className="flex items-center bg-consultwise-primary hover:bg-consultwise-secondary" 
              onClick={handleShare}
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share Results
            </Button>
          </div>

          <div className="flex justify-center space-x-6 mt-12">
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

export default ResultsScreen;
