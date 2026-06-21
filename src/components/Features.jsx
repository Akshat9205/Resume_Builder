import React from 'react';
import { Edit3, Palette, ShieldCheck, Printer, LayoutGrid, Sparkles } from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      icon: <Edit3 className="feat-icon text-primary" size={24} />,
      title: 'Live Interactive Editor',
      description: 'Fill in details in organized sections and watch your resume build instantly in the preview panel.'
    },
    {
      icon: <Palette className="feat-icon text-success" size={24} />,
      title: 'Templates & Color Themes',
      description: 'Choose between diverse recruiter-approved templates, color schemes, and font selections to stand out.'
    },
    {
      icon: <ShieldCheck className="feat-icon text-info" size={24} />,
      title: '100% Privacy & Local Save',
      description: 'Your data is yours alone. All personal data is saved in your local browser storage, and never uploaded to a server.'
    },
    {
      icon: <Printer className="feat-icon text-warning" size={24} />,
      title: 'Print-Ready & PDF Export',
      description: 'Export to standard PDF formats or print from your browser with specialized print styles optimized for recruiters.'
    },
    {
      icon: <LayoutGrid className="feat-icon text-purple" size={24} />,
      title: 'Dynamic Tags & Sub-sections',
      description: 'Easily manage skills, education milestones, project descriptions, and professional timelines dynamically.'
    },
    {
      icon: <Sparkles className="feat-icon text-rose" size={24} />,
      title: 'Modern and Clean Design',
      description: 'Crafted with premium styling that renders clean, modern resumes, avoiding outdated templates.'
    }
  ];

  return (
    <section id="features" className="features-section">
      <div className="section-header">
        <h2 className="section-title">Professional Resume Builder Features</h2>
        <p className="section-subtitle">Everything you need to create a modern resume that gets you noticed.</p>
      </div>
      
      <div className="features-grid">
        {featuresList.map((feat, idx) => (
          <div className="feature-card glass" key={idx}>
            <div className="feature-icon-wrapper">
              {feat.icon}
            </div>
            <h3 className="feature-card-title">{feat.title}</h3>
            <p className="feature-card-desc">{feat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
