
import { useState } from 'react';
import { Candidate } from "@/types/iq-test";

export const useCandidate = () => {
  const [candidate, setCandidate] = useState<Candidate>({ 
    name: "", 
    age: 0, 
    role: "Executive" 
  });

  return {
    candidate,
    setCandidate
  };
};
