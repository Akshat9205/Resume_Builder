import React from 'react';
import { ExternalLink, Heart, Mail, User } from 'lucide-react';

export default function Footer() {
  const handleHeroClick = () => {
    window.open('https://digitalheroesco.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* Mandatory details block */}
        <div className="developer-info glass">
          <h4 className="info-title">Developer Details</h4>
          <div className="info-item">
            <User size={14} className="info-icon" />
            <span>Name: <strong>Akshat Agarwal</strong></span>
          </div>
          <div className="info-item">
            <Mail size={14} className="info-icon" />
            <span>Email: <strong>akshat.agarwal@example.com</strong></span>
          </div>
        </div>

        {/* Brand / Hero Button */}
        <div className="footer-cta">
          <button 
            type="button" 
            className="btn btn-hero btn-lg" 
            onClick={handleHeroClick}
          >
            Built for Digital Heroes <ExternalLink size={16} style={{ marginLeft: 6 }} />
          </button>
        </div>

        {/* Bottom copyright details */}
        <div className="footer-bottom-text">
          <p>© {new Date().getFullYear()} Resume Builder. All rights reserved.</p>
          <p className="made-with">
            Made with <Heart size={12} className="heart-icon" /> for the Developer Trial Task.
          </p>
        </div>
      </div>
    </footer>
  );
}
