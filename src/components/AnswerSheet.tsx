
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { questions } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const AnswerSheet: React.FC = () => {
  const { toast } = useToast();

  const copyAnswersToClipboard = () => {
    const answersText = questions.map(q => {
      const correctOptionLetter = String.fromCharCode(65 + q.correctAnswer); // Convert index to A, B, C, D
      return `${q.id}. ${q.text} - Answer: ${correctOptionLetter}) ${q.options[q.correctAnswer]}`;
    }).join('\n\n');
    
    navigator.clipboard.writeText(answersText)
      .then(() => {
        toast({
          title: "Copied to clipboard",
          description: "All answers have been copied to your clipboard.",
        });
      })
      .catch(err => {
        toast({
          title: "Copy failed",
          description: "Could not copy text to clipboard. Try selecting and copying manually.",
          variant: "destructive",
        });
        console.error('Failed to copy: ', err);
      });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">IQ Test Answer Sheet</h1>
        <Button onClick={copyAnswersToClipboard}>Copy All Answers</Button>
      </div>
      
      <Card className="mb-6 p-4">
        <CardContent>
          <div className="whitespace-pre-line font-mono text-sm">
            {questions.map(question => {
              const correctOptionLetter = String.fromCharCode(65 + question.correctAnswer); // Convert index to A, B, C, D
              return (
                <div key={question.id} className="mb-4 pb-2 border-b border-gray-200">
                  <p><strong>{question.id}. {question.text}</strong></p>
                  <p className="mt-1 text-green-600 font-medium">Answer: {correctOptionLetter}) {question.options[question.correctAnswer]}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnswerSheet;
