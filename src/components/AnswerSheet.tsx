
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { questions } from "@/data/questions";

const AnswerSheet: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-6">IQ Test Answer Sheet</h1>
      
      <div className="grid gap-4 md:grid-cols-2">
        {questions.map((question) => (
          <Card key={question.id} className="shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-md font-medium">
                {question.id}. {question.text}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-2">
                {question.options.map((option, index) => (
                  <div 
                    key={index} 
                    className={`p-3 rounded-md ${
                      index === question.correctAnswer 
                        ? "bg-green-100 border border-green-300" 
                        : "bg-gray-50 border border-gray-200"
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-2 ${
                        index === question.correctAnswer 
                          ? "bg-green-500 text-white" 
                          : "bg-gray-200"
                      }`}>
                        {index === question.correctAnswer && "✓"}
                      </div>
                      <span className={index === question.correctAnswer ? "font-medium" : ""}>
                        {option}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AnswerSheet;
