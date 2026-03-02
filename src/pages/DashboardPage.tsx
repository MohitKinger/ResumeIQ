import { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard, FileText, Target, Settings, LogOut, Upload, Zap, Menu, X, BarChart3, Trophy, Files,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockPreviousAnalyses, mockStats } from "@/data/mockData";

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Files, label: "My Resumes", path: "/dashboard/resumes" },
  { icon: Target, label: "Job Match", path: "/job-match" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

function DashboardContent() {
  return (
    <>
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Welcome back! 👋</h1>
        <p className="mt-1 text-muted-foreground">Here's an overview of your resume analytics.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        {[
          { icon: Files, label: "Total Resumes", value: mockStats.totalResumes, color: "text-primary" },
          { icon: BarChart3, label: "Average ATS Score", value: mockStats.averageScore, color: "text-yellow-500" },
          { icon: Trophy, label: "Best Score", value: mockStats.bestScore, color: "text-green-500" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="glass-card rounded-2xl p-6 hover-lift"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Upload */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-8 mb-8"
      >
        <Link to="/analysis">
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background/50 p-10 transition-colors hover:border-primary/50 hover:bg-accent/30 cursor-pointer">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent mb-4">
              <Upload className="h-7 w-7 text-primary" />
            </div>
            <p className="font-semibold text-foreground mb-1">Upload Resume</p>
            <p className="text-sm text-muted-foreground">Drag & drop PDF or DOCX, or click to browse</p>
          </div>
        </Link>
      </motion.div>

      {/* Previous Analyses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Previous Analyses</h2>
        <div className="space-y-3">
          {mockPreviousAnalyses.map((item) => (
            <Link
              key={item.id}
              to="/analysis"
              className="flex items-center justify-between rounded-xl border border-border bg-background/50 p-4 transition-all hover:shadow-soft hover:border-primary/30"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
              </div>
              <div className={`text-sm font-bold ${item.score >= 80 ? "text-green-500" : item.score >= 60 ? "text-yellow-500" : "text-red-500"}`}>
                {item.score}/100
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </>
  );
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">ResumeIQ</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {sidebarLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center border-b border-border bg-card/50 backdrop-blur-sm px-6">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden text-muted-foreground hover:text-foreground">
            <Menu className="h-5 w-5" />
          </button>
        </header>
        <main className="flex-1 p-6">
          <DashboardContent />
        </main>
      </div>
    </div>
  );
}
