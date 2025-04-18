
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
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Candidate } from "@/types/iq-test";
import { Home, RefreshCcw, Share2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  iqScore: number;
  iqTotal: number;
  eqScore: number;
  eqTotal: number;
  culturalScore: number;
  culturalTotal: number;
  candidate: Candidate;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  totalQuestions,
  iqScore,
  iqTotal,
  eqScore,
  eqTotal,
  culturalScore,
  culturalTotal,
  candidate,
  onRestart,
}) => {
  const { toast } = useToast();
  const percentage = Math.round((score / totalQuestions) * 100);
  const iqPercentage = Math.round((iqScore / iqTotal) * 100);
  const eqPercentage = Math.round((eqScore / eqTotal) * 100);
  const culturalPercentage = Math.round((culturalScore / culturalTotal) * 100);
  
  const pieData = [
    { name: "Correct", value: score, color: "#22c55e" },
    { name: "Incorrect", value: totalQuestions - score, color: "#ef4444" },
  ];

  const barData = [
    { name: "IQ", score: iqPercentage, fill: "#0092a9" },
    { name: "EQ", score: eqPercentage, fill: "#33C3F0" },
    { name: "Cultural", score: culturalPercentage, fill: "#0EA5E9" },
  ];

  const getResultMessage = () => {
    if (percentage >= 90) return "Exceptional! Your cognitive abilities and cultural fit are impressive.";
    if (percentage >= 70) return "Great job! You have strong analytical skills and cultural alignment.";
    if (percentage >= 50) return "Good work! You have solid problem-solving abilities and cultural awareness.";
    if (percentage >= 30) return "Nice effort! With practice, you can improve your scores across all areas.";
    return "Thank you for participating. Keep practicing to improve your overall score.";
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Assessment Results',
        text: `I scored ${score}/${totalQuestions} (${percentage}%) on the assessment!`,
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
      <Card className="w-full max-w-2xl shadow-lg bg-white">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-[#0092a9]">
            Test Results for {candidate.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-8">
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold mb-2">
                <span className="text-[#0092a9]">{score}</span>
                <span className="text-gray-500">/{totalQuestions}</span>
              </h3>
              <p className="text-xl text-gray-700">
                Overall Score: {percentage}%
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="h-64">
                <h4 className="text-lg font-semibold text-center mb-2">Overall Results</h4>
                <ChartContainer 
                  config={{
                    correct: {
                      label: "Correct",
                      theme: { 
                        light: "#22c55e",
                        dark: "#22c55e"  
                      },
                    },
                    incorrect: {
                      label: "Incorrect",
                      theme: { 
                        light: "#ef4444",
                        dark: "#ef4444"  
                      },
                    },
                  }}
                  className="h-56"
                >
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </PieChart>
                </ChartContainer>
              </div>
              
              <div className="h-64">
                <h4 className="text-lg font-semibold text-center mb-2">Category Scores</h4>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={barData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Bar dataKey="score" name="Score (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#D3E4FD] rounded-lg p-4 text-center shadow-sm transition-transform hover:scale-[1.02] duration-300">
                <h5 className="font-semibold text-[#0092a9]">IQ Assessment</h5>
                <p className="text-2xl font-bold">{iqScore}/{iqTotal}</p>
                <p className="text-sm">{iqPercentage}%</p>
              </div>
              <div className="bg-[#E1F5FE] rounded-lg p-4 text-center shadow-sm transition-transform hover:scale-[1.02] duration-300">
                <h5 className="font-semibold text-[#33C3F0]">EQ Assessment</h5>
                <p className="text-2xl font-bold">{eqScore}/{eqTotal}</p>
                <p className="text-sm">{eqPercentage}%</p>
              </div>
              <div className="bg-[#E0F7FA] rounded-lg p-4 text-center shadow-sm transition-transform hover:scale-[1.02] duration-300">
                <h5 className="font-semibold text-[#0EA5E9]">Cultural Assessment</h5>
                <p className="text-2xl font-bold">{culturalScore}/{culturalTotal}</p>
                <p className="text-sm">{culturalPercentage}%</p>
              </div>
            </div>

            <p className="text-center text-gray-600 mt-4">
              {getResultMessage()}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
            <Button 
              variant="outline" 
              className="flex items-center border-[#0092a9]/30 hover:bg-[#D3E4FD]/30 hover:text-[#0092a9]" 
              onClick={onRestart}
            >
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Button>
            <Button 
              variant="outline" 
              className="flex items-center border-[#0092a9]/30 hover:bg-[#D3E4FD]/30 hover:text-[#0092a9]" 
              onClick={() => window.location.reload()}
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Take Test Again
            </Button>
            <Button 
              className="flex items-center bg-[#0092a9] hover:bg-[#0092a9]/80 shadow-md hover:shadow-lg transition-all" 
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
