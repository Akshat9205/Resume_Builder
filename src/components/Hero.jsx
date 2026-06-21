import React from 'react';
import { ArrowRight, Sparkles, FileText, BadgeCheck, Zap } from 'lucide-react';

export default function Hero({ onStartClick }) {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles className="badge-icon" size={16} />
            <span>AI-Enhanced Professional Resumes</span>
          </div>
          <h1 className="hero-title">
            Land your next job with a <span className="text-gradient">standout resume</span>.
          </h1>
          <p className="hero-subtitle">
            Create a recruiter-ready resume in minutes with our professional templates. Real-time preview, instant styling, and local auto-save included.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={onStartClick}>
              Build My Resume Now <ArrowRight size={18} />
            </button>
            <a href="#features" className="btn btn-secondary btn-lg">
              Explore Features
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">ATS Friendly</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">No Sign Up</span>
              <span className="stat-label">Required</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Free</span>
              <span className="stat-label">PDF Export</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card-wrapper">
            <div className="visual-card glass">
              <div className="visual-header">
                <div className="avatar-placeholder"></div>
                <div className="header-info-placeholder">
                  <div className="line line-title"></div>
                  <div className="line line-subtitle"></div>
                </div>
              </div>
              <div className="visual-body">
                <div className="line line-full"></div>
                <div className="line line-full"></div>
                <div className="line line-half"></div>
                <div className="visual-tags">
                  <span className="visual-tag">React.js</span>
                  <span className="visual-tag">Node.js</span>
                  <span className="visual-tag">UX/UI</span>
                </div>
              </div>
            </div>
            
            {/* Decorative floating badges for high-fidelity aesthetics */}
            <div className="floating-badge badge-top glass">
              <BadgeCheck className="text-success" size={20} />
              <div>
                <p className="badge-title">Recruiter Approved</p>
                <p className="badge-desc">Approved layouts</p>
              </div>
            </div>
            
            <div className="floating-badge badge-bottom glass">
              <Zap className="text-warning" size={20} />
              <div>
                <p className="badge-title">Instant Preview</p>
                <p className="badge-desc">No lag updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
