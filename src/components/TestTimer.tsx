
import React, { useMemo } from 'react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestTimerProps {
  timeRemaining: number;
  isActive: boolean;
}

const TestTimer: React.FC<TestTimerProps> = ({ timeRemaining, isActive }) => {
  const { minutes, seconds } = useMemo(() => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    return {
      minutes: mins,
      seconds: secs,
    };
  }, [timeRemaining]);

  // Calculate percentage of time remaining (45 minutes = 2700 seconds)
  const percentageRemaining = (timeRemaining / 2700) * 100;
  
  // Determine the color of the progress bar based on time remaining
  const progressColor = useMemo(() => {
    if (percentageRemaining > 50) return "bg-[#0092a9]";
    if (percentageRemaining > 25) return "bg-[#00a9c9]";
    return "bg-red-500";
  }, [percentageRemaining]);

  const pulseClass = useMemo(() => {
    if (timeRemaining <= 300) return "animate-pulse text-red-600"; // Last 5 minutes
    return "";
  }, [timeRemaining]);

  return (
    <Card className="p-3 shadow-lg bg-white bg-opacity-95 backdrop-blur-sm border-[#0092a9]/30 transition-all duration-300 hover:shadow-[#00a9c9]/30 hover:border-[#0092a9]/60">
      <div className="flex items-center gap-2 mb-2">
        <Clock className={`w-5 h-5 ${timeRemaining <= 300 ? 'text-red-500' : 'text-[#0092a9]'}`} />
        <div className={`font-bold ${pulseClass}`}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>
      <Progress 
        value={percentageRemaining} 
        className={cn(`h-1.5 w-full ${timeRemaining <= 300 ? 'animate-pulse' : ''}`, progressColor)}
      />
    </Card>
  );
};

export default TestTimer;
