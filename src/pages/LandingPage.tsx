import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Target, Search, Sparkles, Upload, Brain, BarChart3, Check, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0, 0, 0.2, 1] as const },
  }),
};

const features = [
  {
    icon: BarChart3,
    title: "ATS Score Analysis",
    description: "Get an instant compatibility score showing how well your resume passes Applicant Tracking Systems.",
  },
  {
    icon: Target,
    title: "Job Description Matching",
    description: "Compare your resume against any job posting to identify alignment and gaps.",
  },
  {
    icon: Search,
    title: "Skill Gap Detection",
    description: "Discover missing skills and keywords that recruiters and ATS systems look for.",
  },
  {
    icon: Sparkles,
    title: "AI Rewrite Suggestions",
    description: "Receive intelligent suggestions to strengthen every section of your resume.",
  },
];

const steps = [
  { icon: Upload, title: "Upload Resume", description: "Drag & drop your PDF or DOCX resume file" },
  { icon: Brain, title: "AI Analyzes Content", description: "Our AI engine scans every detail in seconds" },
  { icon: BarChart3, title: "Get Detailed Report", description: "Receive actionable insights and scoring" },
];


export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">ResumeIQ</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">How It Works</a>
            <a href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Free for All</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link to="/register">
              <Button size="sm" className="gradient-primary border-0 text-primary-foreground hover:opacity-90">Sign up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="absolute top-20 right-0 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative mx-auto px-6">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            animate="visible"
          >
            <motion.div
              custom={0}
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground shadow-soft"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI-Powered Resume Intelligence
            </motion.div>
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Optimize Your Resume{" "}
              <span className="text-gradient">with AI</span>
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mb-10 text-lg text-muted-foreground sm:text-xl"
            >
              Get ATS Score, Skill Gap Analysis & Smart Suggestions in Seconds
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="gradient-primary border-0 text-primary-foreground hover:opacity-90 px-8 h-12 text-base">
                  Analyze Resume
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/analysis">
                <Button size="lg" variant="outline" className="px-8 h-12 text-base">
                  View Demo
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Everything you need to land the job
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Powerful AI tools to analyze, optimize, and perfect your resume for any role.
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group rounded-2xl border border-border bg-card p-6 hover-lift cursor-default"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:gradient-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-6">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">How It Works</h2>
            <p className="text-muted-foreground">Three simple steps to a better resume</p>
          </motion.div>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
                  <div className="absolute inset-0 rounded-2xl bg-accent" />
                  <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full gradient-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </div>
                  <step.icon className="relative h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free for All */}
      <section id="pricing" className="py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">100% Free. No Catch.</h2>
            <p className="mb-8 text-muted-foreground">Every feature is completely free — unlimited analyses, job matching, AI rewrite suggestions, and PDF reports.</p>
            <div className="inline-flex flex-wrap justify-center gap-3">
              {["Unlimited Analyses", "Job Matching", "Resume Rewrite", "PDF Reports", "Priority Support"].map((f) => (
                <span key={f} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground shadow-soft">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/register">
                <Button size="lg" className="gradient-primary border-0 text-primary-foreground hover:opacity-90 px-8 h-12 text-base">
                  Get Started — It's Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg gradient-primary">
                <Zap className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">ResumeIQ</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">Privacy Policy</a>
              <a href="#" className="transition-colors hover:text-foreground">Terms</a>
              <a href="#" className="transition-colors hover:text-foreground">Contact</a>
              <Link to="/login" className="transition-colors hover:text-foreground">Login</Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 ResumeIQ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
