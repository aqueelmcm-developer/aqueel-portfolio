import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestDemoOrLink: () => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onRequestDemoOrLink,
}: ProjectDrawerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const screens = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const hasGallery = Boolean(project.gallery && project.gallery.length > 1);
  const currentImage = screens[activeIndex] ?? project.image;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3 className="drawer-title">{project.title}</h3>
            <p className="project-category" style={{ marginTop: 4, marginBottom: 0 }}>
              {project.category} • {project.status}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn drawer-close-static"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className={`drawer-preview ${hasGallery ? 'drawer-preview-portrait' : ''}`}>
          <img
            src={currentImage}
            alt={`${project.title} screen ${activeIndex + 1}`}
          />
        </div>

        {hasGallery && (
          <div className="drawer-gallery" role="group" aria-label="App screenshot gallery">
            {screens.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`drawer-gallery-thumb ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show screen ${idx + 1}`}
              >
                <img src={src} alt={`${project.title} thumbnail ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}

        <div className="drawer-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tech-tag">
              {tag}
            </span>
          ))}
        </div>

        <p className="drawer-description">{project.details}</p>

        <div>
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--white-2)',
              marginBottom: '10px',
            }}
          >
            Key Engineering Highlights
          </h4>
          <ul style={{ display: 'grid', gap: '8px' }}>
            {project.highlights.map((item) => (
              <li
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: 'var(--light-gray)',
                }}
              >
                <CheckCircle2
                  size={15}
                  color="var(--orange-yellow-crayola)"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="drawer-actions">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={16} />
              <span>View Live App</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onRequestDemoOrLink();
              }}
            >
              <Mail size={16} />
              <span>Request Case Study / Store Link</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
