
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  FileText,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { jsPDF } from "jspdf";
import API from "../services/api";

const ReportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await API.get(`/resume/${id}`);
        setResume(response.data.resume);
      } catch (err) {
        console.error("Failed to fetch report:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load this resume report."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [id]);

  const handleDownloadPDF = () => {
    if (!resume?.analysis) return;

    const doc = new jsPDF();
    const analysis = resume.analysis;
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

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("ResumeAI Analysis Report", 20, y);
    y += 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Resume: ${resume.originalName}`, 20, y);
    y += 7;
    doc.text(`Target Role: ${resume.jobRole}`, 20, y);
    y += 7;

    doc.text(
      `Date: ${
        resume.createdAt
          ? new Date(resume.createdAt).toLocaleDateString("en-IN")
          : "N/A"
      }`,
      20,
      y
    );
    y += 12;

    addHeading("ATS Score");
    addText(`${analysis.score ?? "N/A"} / 100`);

    addHeading("Overall Summary");
    addText(analysis.summary);

    addHeading("Skills Detected");
    addText(analysis.skills?.join(", "));

    addHeading("Strengths");
    (analysis.strengths || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    addHeading("Weaknesses");
    (analysis.weaknesses || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    addHeading("Missing Skills");
    (analysis.missingSkills || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    addHeading("Improvement Suggestions");
    (analysis.suggestions || []).forEach((item, index) => {
      addText(`${index + 1}. ${item}`);
    });

    const fileName = (resume.originalName || "Resume")
      .replace(/\.pdf$/i, "")
      .replace(/[^a-z0-9-_]/gi, "_");

    doc.save(`${fileName}_Analysis_Report.pdf`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0b0b] text-white">
        <div className="flex items-center gap-3 text-gray-400">
          <LoaderCircle size={22} className="animate-spin" />
          Loading report...
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0b0b] px-6 text-center text-white">
        <AlertCircle size={40} className="mb-4 text-red-400" />

        <h1 className="text-xl font-semibold">
          Report unavailable
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {error || "This report could not be found."}
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const analysis = resume.analysis;

  return (
    <div className="min-h-screen bg-[#0b0b0b] px-5 py-8 text-[#f1f1ef] md:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <button
              onClick={() => navigate("/dashboard")}
              className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <div className="flex items-center gap-3">
              <FileText size={25} />

              <h1 className="text-2xl font-semibold md:text-3xl">
                Resume Analysis Report
              </h1>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              {resume.originalName}
            </p>
          </div>

          <button
            onClick={handleDownloadPDF}
            className="flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
          >
            <Download size={17} />
            Download PDF
          </button>
        </div>

        {/* Report Information */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Resume</p>
              <p className="mt-2 [overflow-wrap:anywhere]text-sm font-medium">
                {resume.originalName}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Target Job Role</p>
              <p className="mt-2 text-sm font-medium">
                {resume.jobRole}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Analysis Date</p>
              <p className="mt-2 text-sm font-medium">
                {resume.createdAt
                  ? new Date(resume.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )
                  : "Unavailable"}
              </p>
            </div>
          </div>
        </section>

        {/* ATS Score */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <p className="text-sm text-gray-400">Resume Score</p>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-5xl font-semibold">
              {analysis.score ?? 0}
            </span>

            <span className="mb-1 text-lg text-gray-500">/100</span>
          </div>

          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-white"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, Number(analysis.score) || 0)
                )}%`,
              }}
            />
          </div>
        </section>

        {/* Summary */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <h2 className="mb-3 text-lg font-semibold">
            Overall Summary
          </h2>

          <p className="text-sm leading-7 text-gray-400">
            {analysis.summary || "No summary available."}
          </p>
        </section>

        {/* Skills */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Skills Detected
          </h2>

          <div className="flex flex-wrap gap-2">
            {(analysis.skills || []).map((skill, index) => (
              <span
                key={index}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Strengths and Weaknesses */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-white/10 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Strengths
            </h2>

            <ul className="space-y-3">
              {(analysis.strengths || []).map((item, index) => (
                <li
                  key={index}
                  className="text-sm leading-6 text-gray-400"
                >
                  <span className="mr-2 text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-white/10 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Weaknesses
            </h2>

            <ul className="space-y-3">
              {(analysis.weaknesses || []).map((item, index) => (
                <li
                  key={index}
                  className="text-sm leading-6 text-gray-400"
                >
                  <span className="mr-2 text-white">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Missing Skills */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Missing Skills
          </h2>

          <ul className="space-y-2">
            {(analysis.missingSkills || []).map((skill, index) => (
              <li
                key={index}
                className="text-sm text-gray-400"
              >
                <span className="mr-2">−</span>
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Suggestions */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Improvement Suggestions
          </h2>

          <ol className="space-y-3">
            {(analysis.suggestions || []).map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm leading-6 text-gray-400"
              >
                <span className="font-semibold text-white">
                  {index + 1}.
                </span>
                {item}
              </li>
            ))}
          </ol>
        </section>

      </div>
    </div>
  );
};

export default ReportDetails;
