import React, { useState } from 'react';
import { 
  User, 
  BookOpen, 
  Briefcase, 
  FolderGit2, 
  Cpu, 
  FileText, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Sliders,
  Sparkles,
  Link as LinkIcon,
  Upload
} from 'lucide-react';

export default function ResumeForm({ resumeData, setResumeData, onReset }) {
  // Accordion active state
  const [activeSection, setActiveSection] = useState('personal');

  // Input states for current items being added
  const [skillInput, setSkillInput] = useState('');

  const toggleSection = (sectionName) => {
    setActiveSection(activeSection === sectionName ? null : sectionName);
  };

  // Personal Info handlers
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value
      }
    }));
  };

  // Professional Summary handler
  const handleSummaryChange = (e) => {
    setResumeData(prev => ({
      ...prev,
      summary: e.target.value
    }));
  };

  // Work Experience handlers
  const handleExperienceChange = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addExperience = () => {
    const newExp = {
      id: Date.now().toString(),
      company: '',
      role: '',
      duration: '',
      description: ''
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  // Education handlers
  const handleEducationChange = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addEducation = () => {
    const newEdu = {
      id: Date.now().toString(),
      degree: '',
      school: '',
      startYear: '',
      endYear: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // Project handlers
  const handleProjectChange = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => 
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const addProject = () => {
    const newProj = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: '',
      link: ''
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const removeProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  // Skills handlers
  const addSkill = (e) => {
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (trimmed && !resumeData.skills.includes(trimmed)) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, trimmed]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  // Theme settings handlers
  const handleSettingChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const colors = [
    { label: 'Royal Blue', value: '#2563eb' },
    { label: 'Emerald', value: '#059669' },
    { label: 'Indigo', value: '#4f46e5' },
    { label: 'Rose Red', value: '#e11d48' },
    { label: 'Amber', value: '#d97706' },
    { label: 'Slate', value: '#475569' }
  ];

  return (
    <div className="resume-form-container">
      {/* Settings Section (Sticky / Top) */}
      <div className="form-card settings-card glass">
        <h3 className="section-title-sm">
          <Sliders size={18} className="title-icon" />
          <span>Design & Layout Customization</span>
        </h3>
        
        <div className="settings-grid">
          <div className="setting-group">
            <label className="setting-label">Resume Template</label>
            <select 
              className="form-control"
              value={resumeData.template || 'classic'}
              onChange={(e) => handleSettingChange('template', e.target.value)}
            >
              <option value="classic">Classic Professional</option>
              <option value="modern">Modern Minimalist</option>
              <option value="creative">Creative tech</option>
            </select>
          </div>

          <div className="setting-group">
            <label className="setting-label">Font Family</label>
            <select 
              className="form-control"
              value={resumeData.fontFamily || 'serif'}
              onChange={(e) => handleSettingChange('fontFamily', e.target.value)}
            >
              <option value="serif">Classic Serif (Georgia)</option>
              <option value="sans">Modern Sans (Inter)</option>
              <option value="mono">Clean Monospace</option>
            </select>
          </div>

          <div className="setting-group">
            <label className="setting-label">Font Size</label>
            <select 
              className="form-control"
              value={resumeData.fontSize || 'medium'}
              onChange={(e) => handleSettingChange('fontSize', e.target.value)}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div className="setting-group">
            <label className="setting-label">Accent Color</label>
            <div className="color-picker-grid">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className={`color-dot ${resumeData.themeColor === color.value ? 'active' : ''}`}
                  style={{ backgroundColor: color.value }}
                  title={color.label}
                  onClick={() => handleSettingChange('themeColor', color.value)}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onReset}>
            Reset Sample Data
          </button>
        </div>
      </div>

      {/* 1. Personal Information Accordion */}
      <div className={`accordion-item glass ${activeSection === 'personal' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('personal')}>
          <div className="header-title">
            <User size={18} />
            <span>Personal Information</span>
          </div>
          {activeSection === 'personal' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'personal' && (
          <div className="accordion-content">
            <div className="form-grid">
              <div className="form-group col-full">
                <label className="form-label">Profile Photo</label>
                <div className="photo-upload-wrapper">
                  {resumeData.personalInfo.profileImage ? (
                    <div className="photo-preview-container">
                      <img 
                        src={resumeData.personalInfo.profileImage} 
                        alt="Profile Preview" 
                        className="photo-preview" 
                      />
                      <button 
                        type="button" 
                        className="btn btn-secondary btn-sm btn-remove-photo"
                        onClick={() => {
                          setResumeData(prev => ({
                            ...prev,
                            personalInfo: {
                              ...prev.personalInfo,
                              profileImage: ''
                            }
                          }));
                        }}
                      >
                        Remove Photo
                      </button>
                    </div>
                  ) : (
                    <div className="photo-upload-placeholder" style={{ width: '100%' }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        id="profile-image-upload" 
                        className="hidden-file-input"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setResumeData(prev => ({
                                ...prev,
                                personalInfo: {
                                  ...prev.personalInfo,
                                  profileImage: reader.result
                                }
                              }));
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <label htmlFor="profile-image-upload" className="photo-upload-label">
                        <Upload className="upload-icon" size={20} />
                        <span>Upload Profile Picture</span>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group col-full">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  name="fullName" 
                  value={resumeData.personalInfo.fullName} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={resumeData.personalInfo.email} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="john.doe@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={resumeData.personalInfo.phone} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location (City, State)</label>
                <input 
                  type="text" 
                  name="location" 
                  value={resumeData.personalInfo.location} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="New York, NY"
                />
              </div>
              <div className="form-group">
                <label className="form-label">LinkedIn URL</label>
                <input 
                  type="url" 
                  name="linkedin" 
                  value={resumeData.personalInfo.linkedin} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="linkedin.com/in/username"
                />
              </div>
              <div className="form-group col-full">
                <label className="form-label">GitHub URL</label>
                <input 
                  type="url" 
                  name="github" 
                  value={resumeData.personalInfo.github} 
                  onChange={handlePersonalChange}
                  className="form-control"
                  placeholder="github.com/username"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Professional Summary Accordion */}
      <div className={`accordion-item glass ${activeSection === 'summary' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('summary')}>
          <div className="header-title">
            <FileText size={18} />
            <span>Professional Summary</span>
          </div>
          {activeSection === 'summary' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'summary' && (
          <div className="accordion-content">
            <div className="form-group">
              <label className="form-label">Summary</label>
              <textarea 
                rows="4"
                value={resumeData.summary}
                onChange={handleSummaryChange}
                className="form-control"
                placeholder="Brief summary of your professional background, key strengths, and goals..."
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Work Experience Accordion */}
      <div className={`accordion-item glass ${activeSection === 'experience' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('experience')}>
          <div className="header-title">
            <Briefcase size={18} />
            <span>Work Experience</span>
          </div>
          {activeSection === 'experience' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'experience' && (
          <div className="accordion-content">
            {resumeData.experience.map((exp, index) => (
              <div className="sub-section-form" key={exp.id}>
                <div className="sub-section-header">
                  <h4>Position #{index + 1}</h4>
                  <button 
                    type="button" 
                    className="btn btn-icon text-danger"
                    onClick={() => removeExperience(exp.id)}
                    title="Remove experience"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <input 
                      type="text" 
                      value={exp.company} 
                      onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                      className="form-control"
                      placeholder="Google"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Role / Job Title</label>
                    <input 
                      type="text" 
                      value={exp.role} 
                      onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)}
                      className="form-control"
                      placeholder="Senior Engineer"
                    />
                  </div>
                  <div className="form-group col-full">
                    <label className="form-label">Duration (e.g. 2021 - Present or Jan 2020 - Dec 2021)</label>
                    <input 
                      type="text" 
                      value={exp.duration} 
                      onChange={(e) => handleExperienceChange(exp.id, 'duration', e.target.value)}
                      className="form-control"
                      placeholder="2022 - Present"
                    />
                  </div>
                  <div className="form-group col-full">
                    <label className="form-label">Description / Responsibilities</label>
                    <textarea 
                      rows="3"
                      value={exp.description} 
                      onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)}
                      className="form-control"
                      placeholder="Mention key achievements, technologies used, metrics improved..."
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button type="button" className="btn btn-secondary w-full" onClick={addExperience}>
              <Plus size={16} /> Add Work Experience
            </button>
          </div>
        )}
      </div>

      {/* 4. Education Accordion */}
      <div className={`accordion-item glass ${activeSection === 'education' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('education')}>
          <div className="header-title">
            <BookOpen size={18} />
            <span>Education</span>
          </div>
          {activeSection === 'education' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'education' && (
          <div className="accordion-content">
            {resumeData.education.map((edu, index) => (
              <div className="sub-section-form" key={edu.id}>
                <div className="sub-section-header">
                  <h4>Education #{index + 1}</h4>
                  <button 
                    type="button" 
                    className="btn btn-icon text-danger"
                    onClick={() => removeEducation(edu.id)}
                    title="Remove education"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Degree / Field of Study</label>
                    <input 
                      type="text" 
                      value={edu.degree} 
                      onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)}
                      className="form-control"
                      placeholder="B.S. in Computer Science"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">College / University</label>
                    <input 
                      type="text" 
                      value={edu.school} 
                      onChange={(e) => handleEducationChange(edu.id, 'school', e.target.value)}
                      className="form-control"
                      placeholder="Stanford University"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Year</label>
                    <input 
                      type="text" 
                      value={edu.startYear} 
                      onChange={(e) => handleEducationChange(edu.id, 'startYear', e.target.value)}
                      className="form-control"
                      placeholder="2018"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Year (or Expected)</label>
                    <input 
                      type="text" 
                      value={edu.endYear} 
                      onChange={(e) => handleEducationChange(edu.id, 'endYear', e.target.value)}
                      className="form-control"
                      placeholder="2022"
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button type="button" className="btn btn-secondary w-full" onClick={addEducation}>
              <Plus size={16} /> Add Education
            </button>
          </div>
        )}
      </div>

      {/* 5. Projects Accordion */}
      <div className={`accordion-item glass ${activeSection === 'projects' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('projects')}>
          <div className="header-title">
            <FolderGit2 size={18} />
            <span>Projects</span>
          </div>
          {activeSection === 'projects' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'projects' && (
          <div className="accordion-content">
            {resumeData.projects.map((proj, index) => (
              <div className="sub-section-form" key={proj.id}>
                <div className="sub-section-header">
                  <h4>Project #{index + 1}</h4>
                  <button 
                    type="button" 
                    className="btn btn-icon text-danger"
                    onClick={() => removeProject(proj.id)}
                    title="Remove project"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Project Name</label>
                    <input 
                      type="text" 
                      value={proj.name} 
                      onChange={(e) => handleProjectChange(proj.id, 'name', e.target.value)}
                      className="form-control"
                      placeholder="E-Commerce Hub"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Project Link (Optional)</label>
                    <input 
                      type="url" 
                      value={proj.link || ''} 
                      onChange={(e) => handleProjectChange(proj.id, 'link', e.target.value)}
                      className="form-control"
                      placeholder="https://github.com/... or live demo url"
                    />
                  </div>
                  <div className="form-group col-full">
                    <label className="form-label">Technologies Used</label>
                    <input 
                      type="text" 
                      value={proj.technologies} 
                      onChange={(e) => handleProjectChange(proj.id, 'technologies', e.target.value)}
                      className="form-control"
                      placeholder="React, Redux, Node.js, Express, MongoDB"
                    />
                  </div>
                  <div className="form-group col-full">
                    <label className="form-label">Description</label>
                    <textarea 
                      rows="3"
                      value={proj.description} 
                      onChange={(e) => handleProjectChange(proj.id, 'description', e.target.value)}
                      className="form-control"
                      placeholder="Describe what you built, the challenges you solved, and key features..."
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button type="button" className="btn btn-secondary w-full" onClick={addProject}>
              <Plus size={16} /> Add Project
            </button>
          </div>
        )}
      </div>

      {/* 6. Skills Accordion */}
      <div className={`accordion-item glass ${activeSection === 'skills' ? 'open' : ''}`}>
        <button className="accordion-header" onClick={() => toggleSection('skills')}>
          <div className="header-title">
            <Cpu size={18} />
            <span>Skills</span>
          </div>
          {activeSection === 'skills' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {activeSection === 'skills' && (
          <div className="accordion-content">
            <form onSubmit={addSkill} className="skills-input-wrapper">
              <input 
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="form-control"
                placeholder="Type a skill (e.g. JavaScript, Docker) and press enter"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Add
              </button>
            </form>
            
            <div className="skill-tags-editor">
              {resumeData.skills.length === 0 ? (
                <p className="no-tags-text">No skills added yet. Add some above!</p>
              ) : (
                resumeData.skills.map((skill, index) => (
                  <span className="skill-tag-edit" key={index}>
                    <span>{skill}</span>
                    <button 
                      type="button" 
                      className="tag-remove-btn"
                      onClick={() => removeSkill(skill)}
                    >
                      &times;
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
