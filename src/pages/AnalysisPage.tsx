import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle, Sparkles, Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockAnalysisResult } from "@/data/mockData";

function ATSScoreCircle({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.style.setProperty("--target-offset", String(offset));
    }
  }, [offset]);

  const color = score >= 80 ? "text-green-500" : score >= 60 ? "text-yellow-500" : "text-red-500";

  return (
    <div className="relative flex items-center justify-center">
      <svg className="w-40 h-40 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" strokeWidth="8" className="stroke-muted" />
        <circle
          ref={circleRef}
          cx="50" cy="50" r="45"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={`${color} animate-progress-fill`}
          style={{
            stroke: "currentColor",
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
            ["--target-offset" as string]: offset,
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">ATS Score</span>
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const { atsScore, strengths, weaknesses, missingSkills, suggestions } = mockAnalysisResult;

  return (
    <div className="min-h-screen bg-secondary/30 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center gap-4">
          <Link to="/">
            <Button variant="outline" size="icon" className="rounded-xl">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">Resume Analysis</h1>
            <p className="text-muted-foreground">Detailed breakdown of your resume performance</p>
          </div>
        </motion.div>

        {/* Score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-8 mb-6 flex flex-col items-center sm:flex-row sm:items-center gap-8"
        >
          <ATSScoreCircle score={atsScore} />
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Your ATS Compatibility</h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Your resume scores {atsScore}/100 for ATS compatibility. {atsScore >= 80 ? "Great job!" : "There's room for improvement."} Review the suggestions below to boost your score.
            </p>
            <Button className="mt-4 gradient-primary border-0 text-primary-foreground hover:opacity-90">
              <Download className="mr-2 h-4 w-4" />
              Download PDF Report
            </Button>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Strengths */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
              <CheckCircle2 className="h-5 w-5 text-green-500" /> Strengths
            </h3>
            <ul className="space-y-3">
              {strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Weaknesses */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
              <XCircle className="h-5 w-5 text-red-500" /> Weaknesses
            </h3>
            <ul className="space-y-3">
              {weaknesses.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Missing Skills */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
              <AlertTriangle className="h-5 w-5 text-yellow-500" /> Missing Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((skill, i) => (
                <span key={i} className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Suggestions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
              <Sparkles className="h-5 w-5 text-primary" /> AI Suggestions
            </h3>
            <ul className="space-y-3">
              {suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground flex-shrink-0">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
