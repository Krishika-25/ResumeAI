
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileText,
  Target,
  ShieldCheck,
  BarChart3,
  Upload,
  Search,
  TrendingUp,
  Menu,
  X,
  BrainCircuit,
  FileCheck2,
  ScanSearch,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "ATS Score Analysis",
    description:
      "Understand how well your resume performs against applicant tracking systems and spot formatting bottlenecks.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Feedback",
    description:
      "Get clear, practical suggestions to sharpen impact statements, phrasing, and overall structure.",
  },
  {
    icon: Target,
    title: "Job Match Insights",
    description:
      "Compare your resume against target roles and highlight missing keywords or alignment gaps.",
  },
  {
    icon: TrendingUp,
    title: "Skill Gap Detection",
    description:
      "Identify high-value skills to build next so your profile stands out for stronger opportunities.",
  },
];

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload your resume",
    description:
      "Drop in your current resume in PDF format—no complicated setup or rigid templates required.",
  },
  {
    number: "02",
    icon: Search,
    title: "Let AI analyze",
    description:
      "Evaluate structure, clarity, and role alignment across key hiring and ATS signals.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Explore your results",
    description:
      "Review clear scores, skill breakdowns, and prioritized edits you can apply right away.",
  },
];

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "Express",
  "REST APIs",
];

function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-neutral-400">
      <span className="h-px w-6 bg-neutral-600" />
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [fileName, setFileName] = useState("");
  const [targetRole, setTargetRole] = useState(
    "Frontend / Full-Stack Engineer"
  );
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const openAnalyzer = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  const handleAnalyzeSubmit = (e) => {
    e.preventDefault();

    if (!fileName || !targetRole.trim()) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-[#f4f4f2] antialiased selection:bg-white selection:text-black">

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-full max-w-3xl -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-0 top-160 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#09090b]/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

          <Link to="/" className="group flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4f4f2] text-black transition-transform group-hover:scale-105">
              <FileCheck2 size={17} />
            </div>
            <span className="text-base font-semibold tracking-tight text-white">
              ResumeAI
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            <a href="#features" className="text-sm text-neutral-400 transition hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-neutral-400 transition hover:text-white">
              How it works
            </a>
            <a href="#about" className="text-sm text-neutral-400 transition hover:text-white">
              About
            </a>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <Link to="/login" className="text-sm text-neutral-300 transition hover:text-white">
              Log in
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f2] px-4 py-2 text-sm font-medium text-black transition hover:bg-white"
            >
              Get started
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-200 transition hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0e0e11] px-5 py-6 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">

              <a href="#features" onClick={closeMenu} className="py-1 text-sm text-neutral-300">
                Features
              </a>

              <a href="#how-it-works" onClick={closeMenu} className="py-1 text-sm text-neutral-300">
                How it works
              </a>

              <a href="#about" onClick={closeMenu} className="py-1 text-sm text-neutral-300">
                About
              </a>

              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="w-full rounded-lg border border-white/15 py-2.5 text-center text-sm font-medium text-neutral-200"
                >
                  Log in
                </Link>

                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="w-full rounded-lg bg-[#f4f4f2] py-2.5 text-center text-sm font-medium text-black"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>

        {/* HERO */}
        <section className="px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:px-12 lg:pb-32 lg:pt-40">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

            <div className="max-w-2xl">
              <SectionLabel>Smarter resume analysis</SectionLabel>

              <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Your resume deserves
                <span className="mt-1.5 block text-neutral-500">
                  a second look.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400">
                Get a clearer picture of your resume&apos;s strengths, identify
                what needs improvement, and see how well it aligns with your
                next opportunity.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={openAnalyzer}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#f4f4f2] px-6 py-3.5 text-sm font-medium text-black shadow-lg shadow-white/5 transition hover:bg-white active:scale-95"
                >
                  Analyze my resume
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-neutral-200 transition hover:bg-white/10"
                >
                  See how it works
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-6">
                {["AI-powered insights", "PDF support", "Practical feedback"].map(
                  (item) => (
                    <span key={item} className="flex items-center gap-2 text-xs text-neutral-400">
                      <CheckCircle2 size={14} className="text-neutral-500" />
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* DASHBOARD PREVIEW */}
            <div className="w-full min-w-0">
              <div className="rounded-2xl border border-white/10 bg-[#151518] p-1.5 shadow-2xl shadow-black/60">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114]">

                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      </div>
                      <div className="ml-1">
                        <p className="text-sm font-medium text-white">
                          Resume overview
                        </p>
                        <p className="text-xs text-neutral-500">
                          Sample analysis report
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                      <Sparkles size={12} />
                      Preview
                    </span>
                  </div>

                  <div className="space-y-4 p-5 sm:p-6">

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-[#17171c] p-4 sm:p-5">
                        <p className="text-xs font-medium text-neutral-400">
                          ATS compatibility
                        </p>

                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span className="text-4xl font-semibold text-white">84</span>
                          <span className="text-xs text-neutral-500">/100</span>
                        </div>

                        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-5/6 rounded-full bg-[#f4f4f2]" />
                        </div>

                        <p className="mt-3 text-xs text-neutral-500">
                          Clean layout and scannable headings
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#17171c] p-4 sm:p-5">
                        <p className="text-xs font-medium text-neutral-400">
                          Matched skills
                        </p>

                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span className="text-4xl font-semibold text-white">12</span>
                          <span className="text-xs text-neutral-500">/15</span>
                        </div>

                        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-4/5 rounded-full bg-neutral-400" />
                        </div>

                        <p className="mt-3 text-xs text-neutral-500">
                          3 core role keywords suggested
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#17171c] p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-white">
                          Detected skills
                        </p>
                        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-neutral-400">
                          06 identified
                        </span>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span key={skill} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#202027] px-2.5 py-1.5 text-xs text-neutral-200">
                            <Check size={12} className="text-neutral-400" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#17171c] p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <FileText size={15} className="text-neutral-300" />
                        <p className="text-sm font-medium text-white">
                          Suggested improvement
                        </p>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-neutral-400">
                        Quantify outcomes in your project and experience bullets
                        to make your impact unmistakable.
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              <p className="mt-3 text-center text-xs text-neutral-500">
                Illustrative preview — sample report for layout demonstration.
              </p>
            </div>

          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-y border-white/10 bg-white/5 px-5 py-7 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { icon: ShieldCheck, label: "Privacy-conscious" },
              { icon: BrainCircuit, label: "AI-powered analysis" },
              { icon: FileText, label: "PDF resume support" },
              { icon: CheckCircle2, label: "Actionable feedback" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center justify-center gap-2.5 text-xs font-medium text-neutral-400 sm:justify-start sm:text-sm">
                <Icon size={17} className="shrink-0 text-neutral-300" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <SectionLabel>What ResumeAI offers</SectionLabel>

              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Everything you need to
                <span className="mt-1 block text-neutral-500">
                  improve your resume.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
                Understand how recruiters and screening tools read your profile
                with clear scores and focused next steps.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
              {features.map(({ icon: Icon, title, description }) => (
                <article key={title} className="group flex flex-col rounded-xl border border-white/10 bg-[#101013] p-6 transition hover:border-white/20 hover:bg-[#141418]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#19191f]">
                    <Icon size={18} className="text-neutral-200" />
                  </div>

                  <h3 className="mt-6 text-base font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                    {description}
                  </p>

                  <div className="mt-6 flex items-center gap-1.5 pt-2 text-xs font-medium text-neutral-500">
                    <span>Learn more</span>
                    <ArrowUpRight size={14} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="scroll-mt-20 border-y border-white/10 bg-[#0d0d10] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <SectionLabel>How it works</SectionLabel>

              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Simple steps.
                <span className="mt-1 block text-neutral-500">
                  Clearer direction.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                Go from a rough draft to a sharper resume in three quick steps.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
              {steps.map(({ number, icon: Icon, title, description }) => (
                <article key={number} className="flex flex-col rounded-xl border border-white/10 bg-[#131317] p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-neutral-500">
                      STEP {number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#1a1a20]">
                      <Icon size={17} className="text-neutral-200" />
                    </div>
                  </div>

                  <h3 className="mt-9 text-lg font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="about" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#151519] px-6 py-14 text-center shadow-2xl shadow-black/40 sm:px-12 sm:py-20">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5">
              <FileCheck2 size={21} className="text-neutral-200" />
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Make your next application
              <span className="mt-1 block text-neutral-500">
                a stronger one.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              See what&apos;s already working in your resume, catch overlooked
              gaps, and apply with greater confidence.
            </p>

            <Link to="/signup" className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-[#f4f4f2] px-7 py-3.5 text-sm font-medium text-black transition hover:bg-white">
              Get started
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link to="/" className="flex items-center gap-2">
            <FileCheck2 size={18} className="text-neutral-300" />
            <span className="text-sm font-semibold text-white">ResumeAI</span>
          </Link>

          <p className="text-center text-xs text-neutral-500">
            © 2026 ResumeAI. Built to help you move forward.
          </p>

          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#how-it-works" className="hover:text-white">How it works</a>
            <a href="#about" className="hover:text-white">About</a>
          </div>
        </div>
      </footer>

      {/* ANALYZER MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#121216] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Analyze your resume
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Select a PDF and target role to preview the flow.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-neutral-400 hover:bg-white/5 hover:text-white"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-sm font-medium text-white">
                  Ready for analysis
                </p>

                <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                  "{fileName}" selected for{" "}
                  <span className="font-medium text-white">{targetRole}</span>.
                  Backend integration is the next step.
                </p>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-4 w-full rounded-lg bg-[#f4f4f2] py-2.5 text-xs font-semibold text-black hover:bg-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleAnalyzeSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-300">
                    Target role
                  </label>

                  <input
                    type="text"
                    required
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#19191f] px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/30"
                    placeholder="e.g. Frontend Engineer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300">
                    Resume (PDF)
                  </label>

                  <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#16161c] px-4 py-6 text-center hover:border-white/30">
                    <Upload size={18} className="text-neutral-400" />

                    <span className="mt-2 text-xs font-medium text-neutral-200">
                      {fileName || "Choose a PDF file"}
                    </span>

                    <span className="mt-0.5 text-xs text-neutral-500">
                      PDF up to 5MB
                    </span>

                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      required
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (file && file.type === "application/pdf") {
                          setFileName(file.name);
                        } else {
                          setFileName("");
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-neutral-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f2] px-4 py-2.5 text-xs font-semibold text-black hover:bg-white"
                  >
                    Run preview
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
