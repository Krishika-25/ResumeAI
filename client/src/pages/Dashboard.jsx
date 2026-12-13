
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import {
  LayoutDashboard,
  FileText,
  History,
  Settings,
  LogOut,
  Upload,
  Plus,
  ArrowUpRight,
  CheckCircle,
  Clock,
  Menu,
  X,
  Download,
} from "lucide-react";

import API from "../services/api";

// Reusable component for displaying a complete Gemini report
const AnalysisReport = ({ analysis, title, subtitle }) => {
  if (!analysis) return null;

  return (
    <section className="mb-10 rounded-xl border border-white/10 bg-white/3 p-6 md:p-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
          AI-powered report
        </p>

        <h2 className="mt-2 text-2xl font-semibold">
          {title}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {subtitle}
        </p>
      </div>

      {/* Resume Score */}
      <div className="mb-8 rounded-xl border border-white/10 bg-black/20 p-6">
        <p className="text-sm text-gray-400">Resume Score</p>

        <div className="mt-3 flex items-end gap-2">
          <span className="text-5xl font-semibold">
            {analysis.score}
          </span>

          <span className="mb-1 text-lg text-gray-500">/100</span>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-white transition-all"
            style={{
              width: `${Math.min(
                100,
                Math.max(0, Number(analysis.score) || 0)
              )}%`,
            }}
          />
        </div>
      </div>

      {/* Summary */}
      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold">
          Overall Summary
        </h3>

        <p className="text-sm leading-7 text-gray-400">
          {analysis.summary}
        </p>
      </div>

      {/* Skills */}
      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold">
          Skills Detected
        </h3>

        <div className="flex flex-wrap gap-2">
          {analysis.skills?.map((skill, index) => (
            <span
              key={index}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-5">
          <h3 className="mb-4 text-lg font-semibold">
            Strengths
          </h3>

          <ul className="space-y-3">
            {analysis.strengths?.map((item, index) => (
              <li
                key={index}
                className="text-sm leading-6 text-gray-400"
              >
                <span className="mr-2 text-gray-200">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 p-5">
          <h3 className="mb-4 text-lg font-semibold">
            Weaknesses
          </h3>

          <ul className="space-y-3">
            {analysis.weaknesses?.map((item, index) => (
              <li
                key={index}
                className="text-sm leading-6 text-gray-400"
              >
                <span className="mr-2 text-gray-200">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Missing Skills */}
      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold">
          Missing Skills
        </h3>

        <ul className="space-y-2">
          {analysis.missingSkills?.map((skill, index) => (
            <li
              key={index}
              className="text-sm text-gray-400"
            >
              <span className="mr-2">−</span>
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Suggestions */}
      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Improvement Suggestions
        </h3>

        <ol className="space-y-3">
          {analysis.suggestions?.map((suggestion, index) => (
            <li
              key={index}
              className="flex gap-3 text-sm leading-6 text-gray-400"
            >
              <span className="font-semibold text-white">
                {index + 1}.
              </span>

              {suggestion}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();

  // Download analysis report as PDF
  const handleDownloadPDF = (resumeData) => {
    if (!resumeData?.analysis) return;

    const doc = new jsPDF();
    const analysis = resumeData.analysis;

    let y = 20;

    const addHeading = (text) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(text, 20, y);
      y += 9;
    };

    const addText = (text) => {
      const lines = doc.splitTextToSize(String(text || "N/A"), 170);

      if (y + lines.length * 7 > 275) {
        doc.addPage();
        y = 20;
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(lines, 20, y);
      y += lines.length * 7 + 5;
    };

    // Report title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("ResumeAI Analysis Report", 20, y);
    y += 12;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Resume: ${resumeData.originalName || "Uploaded Resume"}`, 20, y);
    y += 7;
    doc.text(`Target Role: ${resumeData.jobRole || "Not specified"}`, 20, y);
    y += 7;
    doc.text(`Date: ${new Date().toLocaleDateString("en-IN")}`, 20, y);
    y += 12;

    // Score
    addHeading("ATS Score");
    addText(`${analysis.score ?? "N/A"} / 100`);

    // Summary
    addHeading("Overall Summary");
    addText(analysis.summary);

    // Skills
    addHeading("Skills Detected");
    addText(analysis.skills?.join(", "));

    // Strengths
    addHeading("Strengths");
    (analysis.strengths || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    // Weaknesses
    addHeading("Weaknesses");
    (analysis.weaknesses || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    // Missing skills
    addHeading("Missing Skills");
    (analysis.missingSkills || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    // Suggestions
    addHeading("Improvement Suggestions");
    (analysis.suggestions || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    const fileName = (resumeData.originalName || "Resume")
      .replace(/\.pdf$/i, "")
      .replace(/[^a-z0-9-_]/gi, "_");

    doc.save(`${fileName}_Analysis_Report.pdf`);
  };


  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [file, setFile] = useState(null);
  const [jobRole, setJobRole] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [deletingResumeId, setDeletingResumeId] = useState(null);

  const [toast, setToast] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [latestResumeInfo, setLatestResumeInfo] = useState({
    originalName: "",
    jobRole: "",
  });

  const [selectedResume, setSelectedResume] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  // Resume history
  const [recentAnalyses, setRecentAnalyses] = useState([]);

  // Dashboard statistics
  const [stats, setStats] = useState({
    totalAnalyses: 0,
    averageScore: 0,
    latestScore: 0,
  });

  const [historyLoading, setHistoryLoading] = useState(true);

  // Fetch resume history from MongoDB
  const fetchResumeHistory = async () => {
    try {
      const response = await API.get("/resume/my-resumes");

      const resumes = response.data.resumes || [];

      setRecentAnalyses(resumes);

      const total = resumes.length;

      const average =
        total > 0
          ? Math.round(
            resumes.reduce(
              (sum, resume) => sum + Number(resume.score || 0),
              0
            ) / total
          )
          : 0;

      const latest = total > 0 ? Number(resumes[0].score || 0) : 0;

      setStats({
        totalAnalyses: total,
        averageScore: average,
        latestScore: latest,
      });
    } catch (error) {
      console.error("Failed to fetch resume history:", error);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Automatically hide toast notifications
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast]);

  // Fetch an individual report
  const handleViewReport = async (resumeId) => {
    try {
      setReportLoading(true);
      setSelectedResume(null);

      const response = await API.get(`/resume/${resumeId}`);

      setSelectedResume(response.data.resume);

      setTimeout(() => {
        document
          .getElementById("selected-report")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (error) {
      console.error("Failed to fetch report:", error);

      setToast({
        type: "error",
        message:
          error.response?.data?.message ||
          "Failed to open resume report.",
      });
    } finally {
      setReportLoading(false);
    }
  };

  // Delete a resume analysis
  const handleDeleteResume = async () => {
    if (!resumeToDelete || deletingResumeId) return;

    const idToDelete = resumeToDelete;

    try {
      setDeletingResumeId(idToDelete);

      await API.delete(`/resume/${idToDelete}`);

      if (selectedResume?._id === idToDelete) {
        setSelectedResume(null);
      }

      setShowDeleteModal(false);
      setResumeToDelete(null);

      setToast({
        type: "success",
        message: "Resume analysis deleted successfully.",
      });

      await fetchResumeHistory();
    } catch (error) {
      console.error("Failed to delete resume:", error);

      setToast({
        type: "error",
        message:
          error.response?.data?.message ||
          "Failed to delete resume analysis.",
      });
    } finally {
      setDeletingResumeId(null);
    }
  };

  // Fetch history when dashboard loads
  useEffect(() => {
    fetchResumeHistory();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // Handle PDF selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile && selectedFile.type !== "application/pdf") {
      setUploadError("Please upload a PDF file.");
      setFile(null);
      e.target.value = "";
      return;
    }

    if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
      setUploadError("File size must not exceed 5 MB.");
      setFile(null);
      e.target.value = "";
      return;
    }

    setUploadError("");
    setFile(selectedFile || null);
  };

  // Upload and analyze resume
  const handleAnalyze = async () => {
    if (!file) {
      setUploadError("Please upload your resume first.");
      return;
    }

    if (!jobRole.trim()) {
      setUploadError("Please enter your target job role.");
      return;
    }

    try {
      setUploading(true);
      setUploadError("");
      setAnalysis(null);
      setSelectedResume(null);

      const formData = new FormData();

      formData.append("resume", file);
      formData.append("jobRole", jobRole.trim());

      const response = await API.post("/resume/upload", formData);

      if (!response.data.analysis) {
        throw new Error("AI analysis was not returned by the server.");
      }

      setAnalysis(response.data.analysis);

      setLatestResumeInfo({
        originalName: file.name,
        jobRole: jobRole.trim(),
      });

      setFile(null);
      setJobRole("");

      const fileInput = document.getElementById("resume-upload");

      if (fileInput) {
        fileInput.value = "";
      }

      await fetchResumeHistory();
    } catch (error) {
      setUploadError(
        error.response?.data?.message ||
        error.message ||
        "Resume analysis failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  // Sidebar navigation
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "New Analysis", icon: FileText, active: false },
    { name: "History", icon: History, active: false },
    { name: "Settings", icon: Settings, active: false },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#f1f1ef]">

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 top-4 z-50 w-full max-w-sm">
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 shadow-2xl ${toast.type === "success"
              ? "border-white/15 bg-[#171717]"
              : "border-red-500/30 bg-[#201313]"
              }`}
          >
            {toast.type === "success" ? (
              <CheckCircle
                size={20}
                className="mt-0.5 shrink-0 text-green-400"
              />
            ) : (
              <X
                size={20}
                className="mt-0.5 shrink-0 text-red-400"
              />
            )}

            <p className="flex-1 text-sm leading-6 text-gray-200">
              {toast.message}
            </p>

            <button
              onClick={() => setToast(null)}
              className="text-gray-500 transition hover:text-white"
              aria-label="Close notification"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 lg:hidden">
        <Link to="/" className="text-xl font-bold tracking-tight">
          ResumeAI<span className="text-gray-500">.</span>
        </Link>

        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`${menuOpen ? "block" : "hidden"
            } absolute inset-y-0 left-0 z-20 w-64 border-r border-white/10 bg-[#0b0b0b] p-6 lg:relative lg:block`}
        >
          <Link
            to="/"
            className="hidden text-2xl font-bold tracking-tight lg:block"
          >
            ResumeAI<span className="text-gray-500">.</span>
          </Link>

          <div className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
              Workspace
            </p>

            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setMenuOpen(false);

                      if (item.name === "New Analysis") {
                        document
                          .getElementById("upload-section")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }

                      if (item.name === "History") {
                        document
                          .getElementById("history-section")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                      if (item.name === "Settings") {
                        navigate("/settings");
                      }
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${item.active
                      ? "bg-white text-black"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Account */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="mb-5 border-t border-white/10 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {user.name || "User Account"}
                  </p>

                  <p className="text-xs text-gray-500">Free Plan</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-white"
            >
              <LogOut size={17} />
              Log out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-6 py-8 md:px-10 lg:px-12">

          {/* Top Bar */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Workspace / Overview
              </p>

              <h1 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                Dashboard
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your resumes and track your progress.
              </p>
            </div>

            <button
              onClick={() =>
                document
                  .getElementById("upload-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hidden items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 sm:flex"
            >
              <Plus size={17} />
              New Analysis
            </button>
          </div>

          {/* Statistics */}
          <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

            <div className="rounded-xl border border-white/10 bg-white/3 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">Total Analyses</p>
                <FileText size={19} className="text-gray-500" />
              </div>

              <h2 className="mt-5 text-3xl font-semibold">
                {stats.totalAnalyses}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Resumes analyzed so far
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/3 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">Average ATS Score</p>
                <ArrowUpRight size={19} className="text-gray-500" />
              </div>

              <h2 className="mt-5 text-3xl font-semibold">
                {stats.averageScore}%
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Across all your analyses
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/3 p-5 sm:col-span-2 xl:col-span-1">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">Latest ATS Score</p>
                <CheckCircle size={19} className="text-gray-500" />
              </div>

              <h2 className="mt-5 text-3xl font-semibold">
                {stats.latestScore}%
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Your latest analysis result
              </p>
            </div>

          </div>

          {/* Upload Section */}
          <section
            id="upload-section"
            className="mb-10 rounded-xl border border-white/10 bg-white/3 p-6 md:p-8"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Get started
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Analyze your resume
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Upload your resume and tell us which role you're targeting.
              </p>
            </div>

            {/* PDF Upload */}
            <label
              htmlFor="resume-upload"
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/20 px-5 py-12 text-center transition hover:border-white/50 hover:bg-white/3"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Upload size={22} />
              </div>

              <p className="text-sm font-medium">
                {file ? file.name : "Click to upload your resume"}
              </p>

              <p className="mt-2 text-xs text-gray-500">
                PDF files only (Maximum 5 MB)
              </p>

              <input
                id="resume-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* Target Job Role */}
            <div className="mt-6">
              <label
                htmlFor="job-role"
                className="mb-2 block text-sm font-medium"
              >
                Target Job Role
              </label>

              <input
                id="job-role"
                type="text"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                placeholder="e.g. Full Stack Developer"
                className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-white/40"
              />
            </div>

            {/* Upload Error */}
            {uploadError && (
              <p className="mt-4 rounded-md border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                {uploadError}
              </p>
            )}

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={uploading}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {uploading ? "Analyzing..." : "Analyze Resume"}

              {!uploading && <ArrowUpRight size={17} />}
            </button>
          </section>


          {/* Latest AI Analysis */}
          {analysis && (
            <>
              <div className="mb-4 flex justify-end">
                <button
                  onClick={() =>
                    handleDownloadPDF({
                      ...latestResumeInfo,
                      analysis,
                    })
                  }
                  className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
                >
                  <Download size={17} />
                  Download PDF
                </button>
              </div>

              <AnalysisReport
                analysis={analysis}
                title="Your Resume Analysis"
                subtitle="Gemini's analysis for your target job role."
              />
            </>
          )}


          {/* Previous Report Loading */}
          {reportLoading && (
            <section className="mb-10 rounded-xl border border-white/10 bg-white/3 p-8 text-center">
              <p className="text-sm text-gray-400">
                Loading your previous report...
              </p>
            </section>
          )}

          {/* Selected Previous Report */}
          {selectedResume && (
            <div id="selected-report">
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Previous analysis
                  </p>

                  <h2 className="mt-2 text-lg font-semibold">
                    {selectedResume.originalName}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Target role: {selectedResume.jobRole}
                  </p>
                </div>


                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleDownloadPDF(selectedResume)}
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200"
                  >
                    <Download size={16} />
                    Download PDF
                  </button>

                  <button
                    onClick={() => setSelectedResume(null)}
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5"
                  >
                    <X size={16} />
                    Close Report
                  </button>
                </div>

              </div>

              <AnalysisReport
                analysis={selectedResume.analysis}
                title="Previous Resume Analysis"
                subtitle="Your saved Gemini report retrieved from MongoDB."
              />
            </div>
          )}

          {/* Recent Analyses */}
          <section id="history-section">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">
                  Recent Analyses
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your previous resume analysis activity.
                </p>
              </div>

              <button
                onClick={fetchResumeHistory}
                disabled={historyLoading}
                className="text-sm text-gray-400 transition hover:text-white disabled:opacity-50"
              >
                {historyLoading ? "Loading..." : "Refresh"}
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-white/3 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">Resume</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">ATS Score</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {historyLoading ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-5 py-8 text-center text-gray-500"
                      >
                        Loading your resume history...
                      </td>
                    </tr>
                  ) : recentAnalyses.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-5 py-12">
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
                            <FileText
                              size={24}
                              className="text-gray-400"
                            />
                          </div>

                          <h3 className="text-base font-semibold text-white">
                            No resume analyses yet
                          </h3>

                          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                            Your analysis history will appear here once you
                            upload your first resume.
                          </p>

                          <button
                            onClick={() =>
                              document
                                .getElementById("upload-section")
                                ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="mt-5 flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
                          >
                            <Upload size={16} />
                            Analyze Your First Resume
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    recentAnalyses.map((item) => (
                      <tr
                        key={item._id}
                        className="border-b border-white/5 last:border-0 hover:bg-white/2"
                      >
                        <td className="px-5 py-5">
                          <p className="font-medium">
                            {item.originalName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {item.jobRole}
                          </p>
                        </td>

                        <td className="px-5 py-5 text-gray-500">
                          <span className="flex items-center gap-2">
                            <Clock size={14} />

                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                              : "Date unavailable"}
                          </span>
                        </td>

                        <td className="px-5 py-5 font-semibold">
                          {item.score}%
                        </td>

                        <td className="px-5 py-5">
                          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                            Completed
                          </span>
                        </td>

                        <td className="px-5 py-5">
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => navigate(`/reports/${item._id}`)}
                              disabled={deletingResumeId !== null}
                              className="whitespace-nowrap text-sm font-medium text-white underline underline-offset-4 transition hover:text-gray-400 disabled:opacity-50"
                            >
                              View Report
                            </button>

                            <button
                              onClick={() => {
                                setResumeToDelete(item._id);
                                setShowDeleteModal(true);
                              }}
                              disabled={deletingResumeId !== null}
                              className="whitespace-nowrap text-sm font-medium text-red-400 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#171717] p-6 shadow-2xl">
            <h2 className="text-xl font-semibold text-white">
              Delete Resume Analysis?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Are you sure you want to permanently delete this resume
              analysis? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  if (deletingResumeId) return;

                  setShowDeleteModal(false);
                  setResumeToDelete(null);
                }}
                disabled={deletingResumeId !== null}
                className="rounded-lg border border-gray-600 px-4 py-2 text-sm text-gray-300 transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteResume}
                disabled={deletingResumeId !== null}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deletingResumeId ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
