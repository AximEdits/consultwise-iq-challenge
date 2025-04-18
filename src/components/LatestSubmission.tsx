
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Separator } from "@/components/ui/separator";

const LatestSubmission: React.FC = () => {
  const [submission, setSubmission] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLatestSubmission() {
      try {
        setLoading(true);
        // Retrieve the latest submission
        const { data, error } = await supabase
          .from('iq_test_submissions')
          .select('*')
          .order('submitted_at', { ascending: false })
          .limit(1);

        if (error) {
          throw error;
        }

        if (data && data.length > 0) {
          setSubmission(data[0]);
        } else {
          setError("No submissions found");
        }
      } catch (err: any) {
        console.error("Error fetching submission:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLatestSubmission();
  }, []);

  if (loading) {
    return (
      <Card className="w-full max-w-2xl mx-auto mt-8">
        <CardContent className="p-6">
          <p className="text-center">Loading latest submission data...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-2xl mx-auto mt-8 border-red-200">
        <CardContent className="p-6">
          <p className="text-center text-red-500">Error: {error}</p>
          <p className="text-center text-sm mt-2">
            There might be an issue with the database connection or permissions.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!submission) {
    return (
      <Card className="w-full max-w-2xl mx-auto mt-8">
        <CardContent className="p-6">
          <p className="text-center">No submission data available.</p>
        </CardContent>
      </Card>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto mt-8">
      <CardHeader>
        <CardTitle className="text-xl text-center">Latest Test Submission</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-md font-medium">Candidate Information</h3>
          <p className="text-sm"><span className="font-semibold">Name:</span> {submission.candidate_name}</p>
          <p className="text-sm"><span className="font-semibold">Age:</span> {submission.candidate_age}</p>
          <p className="text-sm"><span className="font-semibold">Role:</span> {submission.candidate_role || "Not specified"}</p>
          <p className="text-sm"><span className="font-semibold">Submitted At:</span> {formatDate(submission.submitted_at)}</p>
        </div>
        
        <Separator />
        
        <div>
          <h3 className="text-md font-medium">Test Results</h3>
          <p className="text-sm"><span className="font-semibold">Total Score:</span> {submission.score} / {submission.total_questions} ({Math.round((submission.score / submission.total_questions) * 100)}%)</p>
          {submission.iq_score !== null && (
            <p className="text-sm"><span className="font-semibold">IQ Score:</span> {submission.iq_score} / {submission.iq_questions} ({Math.round((submission.iq_score / submission.iq_questions) * 100)}%)</p>
          )}
          {submission.eq_score !== null && (
            <p className="text-sm"><span className="font-semibold">EQ Score:</span> {submission.eq_score} / {submission.eq_questions} ({Math.round((submission.eq_score / submission.eq_questions) * 100)}%)</p>
          )}
          {submission.cultural_score !== null && (
            <p className="text-sm"><span className="font-semibold">Cultural Score:</span> {submission.cultural_score} / {submission.cultural_questions} ({Math.round((submission.cultural_score / submission.cultural_questions) * 100)}%)</p>
          )}
        </div>

        <Separator />
        
        <div>
          <h3 className="text-md font-medium">Email Status</h3>
          <p className="text-sm">
            If you didn't receive an email with this submission, check that:
          </p>
          <ul className="text-sm list-disc pl-5 mt-2">
            <li>The Formspree form is properly configured</li>
            <li>The email address is entered correctly</li>
            <li>The submission wasn't filtered as spam</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default LatestSubmission;
