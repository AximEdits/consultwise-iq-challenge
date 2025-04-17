
import React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface EmailSettingsProps {
  sendFullAnswers: boolean;
  onChange: (value: boolean) => void;
}

const EmailSettings: React.FC<EmailSettingsProps> = ({ sendFullAnswers, onChange }) => {
  return (
    <Card className="w-full mb-4 border-consultwise-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-consultwise-primary" />
          <CardTitle className="text-lg font-medium">Email Settings</CardTitle>
        </div>
        <CardDescription>Configure how your test results will be delivered by email</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent className="pt-4">
        <div className="flex items-center space-x-2">
          <Switch 
            id="full-answers" 
            checked={sendFullAnswers} 
            onCheckedChange={onChange} 
          />
          <Label htmlFor="full-answers" className="text-sm font-medium">
            Include full answers in email results
          </Label>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          When enabled, a detailed report with all your answers will be sent. 
          Otherwise, only your score will be included.
        </p>
      </CardContent>
    </Card>
  );
};

export default EmailSettings;
