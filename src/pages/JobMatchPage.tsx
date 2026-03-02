import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Search, Target, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { mockJobMatchResult } from "@/data/mockData";

export default function JobMatchPage() {
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [jd, setJd] = useState("");

  const handleAnalyze = () => {
    if (!jd.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 2000);
  };

  const { matchPercentage, matchedKeywords, missingKeywords, improvements } = mockJobMatchResult;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (matchPercentage / 100) * circumference;

  return (
    <div className="min-h-screen bg-secondary/30 py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Job Description Match</h1>
          <p className="text-muted-foreground">Compare your resume against a job posting</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Paste Job Description</h3>
          </div>
          <Textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the full job description here..."
            className="min-h-[160px] resize-none mb-4 bg-background"
          />
          <Button
            onClick={handleAnalyze}
            disabled={loading || !jd.trim()}
            className="gradient-primary border-0 text-primary-foreground hover:opacity-90"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Analyzing...
              </span>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Analyze Match
              </>
            )}
          </Button>
        </motion.div>

        {analyzed && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Match Score */}
            <div className="glass-card rounded-2xl p-8 flex flex-col items-center">
              <div className="relative flex items-center justify-center mb-4">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" strokeWidth="8" className="stroke-muted" />
                  <circle
                    cx="50" cy="50" r="45"
                    fill="none"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="text-primary"
                    style={{
                      stroke: "currentColor",
                      strokeDasharray: circumference,
                      strokeDashoffset: offset,
                      transition: "stroke-dashoffset 1.5s ease-out",
                    }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-bold text-foreground">{matchPercentage}%</span>
                  <span className="text-xs text-muted-foreground">Match</span>
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground max-w-md">
                Your resume matches {matchPercentage}% of the job requirements. Focus on the missing keywords below.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Matched */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
                  <Target className="h-5 w-5 text-green-500" /> Matched Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {matchedKeywords.map((k, i) => (
                    <span key={i} className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-400">
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
                  <Search className="h-5 w-5 text-red-500" /> Missing Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {missingKeywords.map((k, i) => (
                    <span key={i} className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-700 dark:text-red-400">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Improvements */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Suggested Improvements</h3>
              <ul className="space-y-3">
                {improvements.map((imp, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                    <ArrowRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    {imp}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
