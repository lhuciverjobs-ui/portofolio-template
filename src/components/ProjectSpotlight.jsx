import React from 'react';
import { X } from 'lucide-react';

const ProjectSpotlight = ({ className = '' }) => {
  return (
    <div className={`bento-card spotlight-card ${className}`}>
      <button className="close-btn" aria-label="Close spotlight">
        <X size={24} />
      </button>
      
      <div className="spotlight-content">
        <h2 className="project-title" style={{ fontSize: '24px' }}>Project Spotlight: lhuciverjobs-ui</h2>
        <div className="spotlight-subtitle">(GitHub Repo)</div>
        
        <p className="project-desc" style={{ fontSize: '16px', color: '#fff' }}>
          lhuciverjobs-ui: A comprehensive job search user interface built with [React/Angular, Tailwind CSS]
        </p>
        
        <ul className="spotlight-features">
          <li><strong>Key Features:</strong> Responsive, Advanced Filters, Detailed Postings</li>
          <li><strong>View on GitHub:</strong> <a href="https://github.com/lhuciverjobs-ui" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'underline'}}>https://github.com/lhuciverjobs-ui</a></li>
        </ul>
      </div>
      
      <div className="spotlight-image-container">
        <img src="./jobboard.png" alt="Job Board UI" />
      </div>
    </div>
  );
};

export default ProjectSpotlight;
