
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Question } from "@/types/iq-test";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Progress } from "@/components/ui/progress";

interface TestScreenProps {
  questions: Question[];
  answers: Record<number, number>;
  onAnswer: (questionId: number, answerIndex: number) => void;
  onSubmit: () => void;
}

const TestScreen: React.FC<TestScreenProps> = ({
  questions,
  answers,
  onAnswer,
  onSubmit,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { toast } = useToast();

  const currentQuestion = questions[currentQuestionIndex];
  
  useEffect(() => {
    // Set selected option if the question has been answered before
    if (currentQuestion && answers[currentQuestion.id] !== undefined) {
      setSelectedOption(answers[currentQuestion.id]);
    } else {
      setSelectedOption(null);
    }
  }, [currentQuestion, answers]);

  const handleSelectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    if (currentQuestion) {
      onAnswer(currentQuestion.id, optionIndex);
    }
  };

  const handleNext = () => {
    if (selectedOption === null) {
      toast({
        variant: "destructive",
        title: "No option selected",
        description: "Please select an answer to continue.",
      });
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      onSubmit();
    }
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen z-10 relative">
      <div className="w-full max-w-2xl mb-4">
        <div className="flex justify-between items-center text-sm text-consultwise-primary mb-2">
          <span>Question {currentQuestionIndex + 1}/{questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2 bg-gray-200" />
      </div>

      <Card className={`w-full max-w-2xl shadow-lg backdrop-blur-sm bg-white bg-opacity-95 border-consultwise-primary/20 ${isTransitioning ? 'opacity-0' : 'opacity-100 animate-fade-in'} hover:shadow-consultwise-accent/30 transition-all duration-300`}>
        <CardHeader>
          <CardTitle className="text-xl font-medium text-consultwise-dark">
            {currentQuestion.text}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                className={`p-4 rounded-md cursor-pointer border transition-all transform hover:scale-[1.01] ${
                  selectedOption === index
                    ? "border-consultwise-primary bg-consultwise-accent/30 shadow-md"
                    : "border-gray-200 hover:border-consultwise-primary/50 hover:bg-consultwise-accent/10"
                }`}
                onClick={() => handleSelectOption(index)}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 transition-all ${
                      selectedOption === index
                        ? "bg-consultwise-primary border-consultwise-primary scale-110"
                        : "border-gray-400"
                    }`}
                  >
                    {selectedOption === index && (
                      <div className="w-3 h-3 rounded-full bg-white animate-scale-in" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleNext}
            className="ml-auto bg-consultwise-primary hover:bg-consultwise-secondary transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            {currentQuestionIndex < questions.length - 1 ? (
              <>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </>
            ) : (
              "Submit Test"
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default TestScreen;
