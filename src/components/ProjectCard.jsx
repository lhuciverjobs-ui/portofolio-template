import React from 'react';

const ProjectCard = ({ 
  title, 
  description, 
  image, 
  techIcons, 
  className = '', 
  children 
}) => {
  return (
    <div className={`bento-card project-card ${className}`}>
      <h3 className="project-title">{title}</h3>
      <p className="project-desc">{description}</p>
      
      {techIcons && (
        <div className="tech-stack">
          {techIcons.map((icon, index) => (
            <span key={index} title={icon.name} className="tech-icon">
              {/* If it's a string, we might just render text or an img tag. 
                  Assuming we pass SVG strings or icon components */}
              {icon.svg ? (
                <div dangerouslySetInnerHTML={{ __html: icon.svg }} style={{width: 24, height: 24, fill: 'currentColor'}} />
              ) : (
                icon.component
              )}
            </span>
          ))}
        </div>
      )}

      {image && (
        <img src={image} alt={title} className="project-card-image" />
      )}
      
      {children}
    </div>
  );
};

export default ProjectCard;
