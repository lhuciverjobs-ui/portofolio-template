import React, { useState } from 'react';
import { FileText, Link, Mail } from 'lucide-react';

const Sidebar = () => {
  const [copied, setCopied] = useState(false);

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('lhuciverjobs@gmail.com').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
    // Fallback: try opening native mail client
    window.location.href = 'mailto:lhuciverjobs@gmail.com';
  };

  return (
    <aside className="sidebar">
      <div className="logo-container">
        <span className="logo-text">L</span>
      </div>
      
      <h1>Lhuciver</h1>
      <div className="profile-description">
        <p>
          <strong>Lhuciver</strong> is a professional <strong>Cyber Security Specialist</strong> & <strong>Bug Hunter</strong> certified by several prestigious universities.
        </p>
        <p style={{ marginTop: '12px' }}>
          With comprehensive experience in identifying critical vulnerabilities, he is dedicated to securing and strengthening modern digital environments.
        </p>
      </div>
      
      <div className="sidebar-links">
        <a href="#resume" className="sidebar-link">
          <FileText /> Resume
        </a>
        <a 
          href="https://www.linkedin.com/in/lhuver" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sidebar-link"
        >
          <Link /> LinkedIn
        </a>
        <a 
          href="mailto:lhuciverjobs@gmail.com" 
          onClick={handleEmailClick} 
          className="sidebar-link"
        >
          <Mail /> Email
        </a>
      </div>

      {copied && (
        <div className="toast-notification">
          Email copied to clipboard!
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
