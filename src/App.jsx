import React, { useState, useEffect } from 'react';
import { 
  Moon, 
  Sun, 
  Printer, 
  FileDown, 
  Sparkles, 
  Award,
  RefreshCw
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { downloadPDF } from './utils/pdfGenerator';
import Hero from './components/Hero';
import Features from './components/Features';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Footer from './components/Footer';

const defaultResumeData = {
  personalInfo: {
    fullName: "Akshat Agarwal",
    email: "akshat.agarwal@example.com",
    phone: "+91 98765 43210",
    location: "New Delhi, India",
    linkedin: "linkedin.com/in/akshat-agarwal",
    github: "github.com/akshat-agarwal",
    profileImage: ""
  },
  summary: "Results-driven Software Engineer with 3+ years of experience specializing in building responsive web applications with React, Node.js, and modern CSS architectures. Passionate about coding efficiency, performance optimization, and creating intuitive user experiences that delight clients and stakeholders.",
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology in Computer Science",
      school: "Delhi Technological University",
      startYear: "2019",
      endYear: "2023"
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Digital Heroes Co.",
      role: "Frontend Developer",
      duration: "2023 - Present",
      description: "Designed and engineered the core UI/UX component library using React, improving performance speeds by 35%.\nCollaborated in an agile team of 8 engineers to ship modern SaaS web applications, ensuring responsive design across all viewports."
    },
    {
      id: "exp-2",
      company: "Tech Solutions India",
      role: "Software Engineering Intern",
      duration: "Jan 2023 - Jun 2023",
      description: "Optimized client side pages by introducing code-splitting, lazy loading, and asset reduction which cut load times by 1.2s.\nBuilt complex forms and dashboards using React Hooks and state management patterns."
    }
  ],
  skills: [
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "CSS3 / Vanilla CSS",
    "HTML5",
    "Git & GitHub",
    "RESTful APIs",
    "Responsive Web Design",
    "Tailwind CSS",
    "TypeScript"
  ],
  projects: [
    {
      id: "proj-1",
      name: "Interactive Analytics Dashboard",
      description: "A real-time dashboard featuring interactive charts, custom theme switching, drag-and-drop widgets, and local data persistence.",
      technologies: "React, Chart.js, CSS Grid, LocalStorage",
      link: "https://github.com/akshat-agarwal/analytics-dashboard"
    },
    {
      id: "proj-2",
      name: "Private File Share Platform",
      description: "A secure, end-to-end encrypted sharing platform allowing users to share media with expiration timers.",
      technologies: "Node.js, Express, React, Web Crypto API",
      link: "https://github.com/akshat-agarwal/secure-share"
    }
  ],
  themeColor: "#2563eb",
  template: "classic",
  fontFamily: "sans",
  fontSize: "medium"
};

function App() {
  // Resume state persisted in localStorage
  const [resumeData, setResumeData] = useLocalStorage('resume_builder_data', defaultResumeData);
  
  // PDF download loading state
  const [isDownloading, setIsDownloading] = useState(false);

  // Dark Mode toggler state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = window.localStorage.getItem('dark_mode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply Theme class
  useEffect(() => {
    window.localStorage.setItem('dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // Smooth scroll to builder workspace
  const handleScrollToBuilder = () => {
    const section = document.getElementById('builder-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Reset data to defaults
  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset the builder? This will overwrite your current changes with the default sample data.")) {
      setResumeData(defaultResumeData);
    }
  };

  // PDF Export Trigger
  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const sanitizedName = (resumeData.personalInfo.fullName || 'resume')
      .toLowerCase()
      .replace(/\s+/g, '-');
    await downloadPDF('resume-preview-sheet', `${sanitizedName}-resume.pdf`);
    setIsDownloading(false);
  };

  // Browser standard print trigger
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Header bar */}
      <header className="app-header">
        <div className="header-container">
          <div className="brand">
            <Award className="brand-logo-icon" size={28} />
            <span>HeroResume</span>
          </div>
          
          <div className="header-actions">
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={handleScrollToBuilder}
            >
              Resume Workspace
            </button>
            <button
              type="button"
              className="btn-theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Intro */}
      <Hero onStartClick={handleScrollToBuilder} />

      {/* Features Grid */}
      <Features />

      {/* Main Resume Builder Workspace */}
      <section id="builder-section" className="builder-section">
        <div className="builder-container">
          <div className="builder-header">
            <div className="builder-title-block">
              <h2 className="section-title">Resume Workspace</h2>
              <p className="section-subtitle">
                Enter your professional history on the left. See updates live on the right.
              </p>
            </div>
            
            <div className="hero-actions" style={{ marginTop: 0 }}>
              <button 
                type="button" 
                className="btn btn-secondary btn-md" 
                onClick={handlePrint}
                title="Print resume page using browser print setup"
              >
                <Printer size={16} /> Print Resume
              </button>
              <button 
                type="button" 
                className="btn btn-primary btn-md" 
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                title="Generate high-resolution image-based PDF download"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <FileDown size={16} /> Download PDF
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="builder-workspace">
            {/* Editor form (Left Panel) */}
            <ResumeForm 
              resumeData={resumeData} 
              setResumeData={setResumeData} 
              onReset={handleResetData}
            />

            {/* Resume Preview Sheet (Right Panel) */}
            <ResumePreview resumeData={resumeData} />
          </div>
        </div>
      </section>

      {/* Footnote & Mandatory Dev Details */}
      <Footer />
    </>
  );
}

export default App;
