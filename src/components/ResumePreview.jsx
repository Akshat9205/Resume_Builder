import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  ExternalLink 
} from 'lucide-react';

const Linkedin = ({ size = 24, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = ({ size = 24, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export default function ResumePreview({ resumeData }) {
  const { personalInfo, summary, education, experience, skills, projects, themeColor, template, fontFamily, fontSize } = resumeData;

  // Format URLs to display nicely
  const formatUrl = (url) => {
    if (!url) return '';
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  // Determine font stack class name
  const getFontClass = () => {
    switch (fontFamily) {
      case 'sans': return 'font-sans';
      case 'mono': return 'font-mono';
      case 'serif':
      default:
        return 'font-serif';
    }
  };

  // Determine base font size class
  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'small': return 'size-sm';
      case 'large': return 'size-lg';
      case 'medium':
      default:
        return 'size-md';
    }
  };

  // Dynamic CSS variables to pass to the preview container
  const inlineStyles = {
    '--accent-color': themeColor,
  };

  const renderContactInfo = () => {
    return (
      <div className="contact-info-list">
        {personalInfo.email && (
          <span className="contact-item">
            <Mail size={12} className="contact-icon" />
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          </span>
        )}
        {personalInfo.phone && (
          <span className="contact-item">
            <Phone size={12} className="contact-icon" />
            <span>{personalInfo.phone}</span>
          </span>
        )}
        {personalInfo.location && (
          <span className="contact-item">
            <MapPin size={12} className="contact-icon" />
            <span>{personalInfo.location}</span>
          </span>
        )}
        {personalInfo.linkedin && (
          <span className="contact-item">
            <Linkedin size={12} className="contact-icon" />
            <a href={`https://${formatUrl(personalInfo.linkedin)}`} target="_blank" rel="noopener noreferrer">
              {formatUrl(personalInfo.linkedin)}
            </a>
          </span>
        )}
        {personalInfo.github && (
          <span className="contact-item">
            <Github size={12} className="contact-icon" />
            <a href={`https://${formatUrl(personalInfo.github)}`} target="_blank" rel="noopener noreferrer">
              {formatUrl(personalInfo.github)}
            </a>
          </span>
        )}
      </div>
    );
  };

  // 1. CLASSIC TEMPLATE
  const renderClassic = () => {
    return (
      <div className="template-classic-wrapper">
        <header className={`classic-header ${personalInfo.profileImage ? 'classic-header-with-photo' : ''}`}>
          {personalInfo.profileImage && (
            <div className="resume-photo-container classic-photo-container">
              <img src={personalInfo.profileImage} alt="Profile" className="resume-photo" />
            </div>
          )}
          <div className="classic-header-text">
            <h1 className="classic-name">{personalInfo.fullName || 'Your Full Name'}</h1>
            {renderContactInfo()}
          </div>
        </header>

        {summary && (
          <section className="preview-section">
            <h2 className="classic-section-title">Professional Summary</h2>
            <div className="section-divider"></div>
            <p className="summary-text">{summary}</p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section className="preview-section">
            <h2 className="classic-section-title">Work Experience</h2>
            <div className="section-divider"></div>
            <div className="experience-list">
              {experience.map((exp) => (
                <div key={exp.id} className="experience-item">
                  <div className="item-header">
                    <div>
                      <span className="item-bold">{exp.role || 'Role / Position'}</span>
                      <span className="item-separator">at</span>
                      <span className="item-company">{exp.company || 'Company'}</span>
                    </div>
                    <span className="item-duration">{exp.duration}</span>
                  </div>
                  {exp.description && <p className="item-desc">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {education && education.length > 0 && (
          <section className="preview-section">
            <h2 className="classic-section-title">Education</h2>
            <div className="section-divider"></div>
            <div className="education-list">
              {education.map((edu) => (
                <div key={edu.id} className="education-item">
                  <div className="item-header">
                    <div>
                      <span className="item-bold">{edu.degree || 'Degree / Program'}</span>
                      <span className="item-separator">from</span>
                      <span className="item-school">{edu.school || 'School Name'}</span>
                    </div>
                    <span className="item-duration">
                      {edu.startYear && edu.endYear ? `${edu.startYear} - ${edu.endYear}` : edu.startYear || edu.endYear}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section className="preview-section">
            <h2 className="classic-section-title">Projects</h2>
            <div className="section-divider"></div>
            <div className="projects-list">
              {projects.map((proj) => (
                <div key={proj.id} className="project-item">
                  <div className="item-header">
                    <div>
                      <span className="item-bold">{proj.name || 'Project Name'}</span>
                      {proj.technologies && (
                        <span className="project-tech-badge">
                          {proj.technologies}
                        </span>
                      )}
                    </div>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        Link <ExternalLink size={10} style={{ marginLeft: 2 }} />
                      </a>
                    )}
                  </div>
                  {proj.description && <p className="item-desc">{proj.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {skills && skills.length > 0 && (
          <section className="preview-section">
            <h2 className="classic-section-title">Skills</h2>
            <div className="section-divider"></div>
            <div className="skills-tags-container">
              {skills.map((skill, idx) => (
                <span className="resume-skill-tag" key={idx}>{skill}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  };

  // 2. MODERN TEMPLATE (Split Columns)
  const renderModern = () => {
    return (
      <div className="template-modern-wrapper">
        <header className="modern-header">
          <h1 className="modern-name">{personalInfo.fullName || 'Your Full Name'}</h1>
          {renderContactInfo()}
        </header>

        <div className="modern-grid-layout">
          {/* Left Column (Narrow Sidebar) */}
          <aside className="modern-sidebar">
            {personalInfo.profileImage && (
              <div className="resume-photo-container modern-photo-container">
                <img src={personalInfo.profileImage} alt="Profile" className="resume-photo" />
              </div>
            )}
            {skills && skills.length > 0 && (
              <div className="sidebar-section">
                <h3 className="modern-side-title">Skills</h3>
                <div className="modern-skills-list">
                  {skills.map((skill, idx) => (
                    <div className="modern-skill-item" key={idx}>
                      <span className="skill-dot"></span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education && education.length > 0 && (
              <div className="sidebar-section">
                <h3 className="modern-side-title">Education</h3>
                <div className="modern-education-list">
                  {education.map((edu) => (
                    <div key={edu.id} className="modern-edu-item">
                      <p className="edu-deg">{edu.degree || 'Degree'}</p>
                      <p className="edu-sch">{edu.school || 'School'}</p>
                      <p className="edu-dur">
                        {edu.startYear && edu.endYear ? `${edu.startYear} - ${edu.endYear}` : edu.startYear || edu.endYear}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Column (Main Body) */}
          <main className="modern-main-content">
            {summary && (
              <section className="main-section">
                <h3 className="modern-section-title">Professional Profile</h3>
                <p className="summary-text">{summary}</p>
              </section>
            )}

            {experience && experience.length > 0 && (
              <section className="main-section">
                <h3 className="modern-section-title">Work Experience</h3>
                <div className="modern-experience-list">
                  {experience.map((exp) => (
                    <div key={exp.id} className="modern-item">
                      <div className="modern-item-header">
                        <div>
                          <h4 className="item-title">{exp.role || 'Role'}</h4>
                          <h5 className="item-subtitle">{exp.company || 'Company'}</h5>
                        </div>
                        <span className="modern-duration">{exp.duration}</span>
                      </div>
                      {exp.description && <p className="item-desc">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section className="main-section">
                <h3 className="modern-section-title">Key Projects</h3>
                <div className="modern-projects-list">
                  {projects.map((proj) => (
                    <div key={proj.id} className="modern-item">
                      <div className="modern-item-header">
                        <div>
                          <h4 className="item-title">
                            {proj.name || 'Project'}
                            {proj.link && (
                              <a href={proj.link} target="_blank" rel="noopener noreferrer" className="proj-link-icon">
                                <ExternalLink size={12} />
                              </a>
                            )}
                          </h4>
                          {proj.technologies && (
                            <p className="proj-tech">{proj.technologies}</p>
                          )}
                        </div>
                      </div>
                      {proj.description && <p className="item-desc">{proj.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    );
  };

  // 3. CREATIVE TECH TEMPLATE
  const renderCreative = () => {
    return (
      <div className="template-creative-wrapper">
        <header className="creative-header">
          <div className="creative-header-left">
            {personalInfo.profileImage && (
              <div className="resume-photo-container creative-photo-container">
                <img src={personalInfo.profileImage} alt="Profile" className="resume-photo" />
              </div>
            )}
            <div className="creative-title-block">
              <h1 className="creative-name">{personalInfo.fullName || 'Your Full Name'}</h1>
              <div className="accent-bar"></div>
            </div>
          </div>
          {renderContactInfo()}
        </header>

        {summary && (
          <section className="creative-section">
            <div className="creative-section-header">
              <span className="section-num">01</span>
              <h2 className="creative-section-title">Profile Summary</h2>
            </div>
            <p className="summary-text creative-body">{summary}</p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section className="creative-section">
            <div className="creative-section-header">
              <span className="section-num">02</span>
              <h2 className="creative-section-title">Experience Timeline</h2>
            </div>
            <div className="creative-timeline">
              {experience.map((exp) => (
                <div key={exp.id} className="timeline-node">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <span className="timeline-role">{exp.role || 'Role'}</span>
                        <span className="timeline-at">@</span>
                        <span className="timeline-company">{exp.company || 'Company'}</span>
                      </div>
                      <span className="timeline-duration">{exp.duration}</span>
                    </div>
                    {exp.description && <p className="item-desc">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section className="creative-section">
            <div className="creative-section-header">
              <span className="section-num">03</span>
              <h2 className="creative-section-title">Featured Projects</h2>
            </div>
            <div className="creative-projects-grid">
              {projects.map((proj) => (
                <div key={proj.id} className="creative-project-card">
                  <div className="creative-proj-header">
                    <h4 className="creative-proj-name">{proj.name || 'Project Name'}</h4>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="creative-proj-link">
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  {proj.technologies && (
                    <p className="creative-proj-tech">{proj.technologies}</p>
                  )}
                  {proj.description && <p className="item-desc">{proj.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="creative-split-footer">
          {education && education.length > 0 && (
            <section className="creative-footer-section">
              <div className="creative-section-header">
                <span className="section-num">04</span>
                <h2 className="creative-section-title">Education</h2>
              </div>
              <div className="creative-edu-list">
                {education.map((edu) => (
                  <div key={edu.id} className="creative-edu-item">
                    <p className="creative-edu-deg">{edu.degree || 'Degree'}</p>
                    <p className="creative-edu-sch">{edu.school || 'School'}</p>
                    <p className="creative-edu-dur">
                      {edu.startYear && edu.endYear ? `${edu.startYear} - ${edu.endYear}` : edu.startYear || edu.endYear}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills && skills.length > 0 && (
            <section className="creative-footer-section">
              <div className="creative-section-header">
                <span className="section-num">05</span>
                <h2 className="creative-section-title">Core Skills</h2>
              </div>
              <div className="skills-tags-container">
                {skills.map((skill, idx) => (
                  <span className="resume-skill-tag creative-tag" key={idx}>{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const renderTemplateContent = () => {
    switch (template) {
      case 'modern': return renderModern();
      case 'creative': return renderCreative();
      case 'classic':
      default:
        return renderClassic();
    }
  };

  return (
    <div className="resume-preview-container">
      <div 
        id="resume-preview-sheet" 
        className={`resume-preview-sheet ${getFontClass()} ${getFontSizeClass()}`} 
        style={inlineStyles}
      >
        {renderTemplateContent()}
      </div>
    </div>
  );
}
