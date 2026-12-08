'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Mail, X } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { useModalDialog } from '@/hooks/useModalDialog';
import { getImageMeta } from '@/lib/image-meta';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ProjectDrawerContent({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  useModalDialog(true, onClose, panelRef);

  const screens =
    project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const hasGallery = Boolean(project.gallery && project.gallery.length > 1);
  const currentImage = screens[activeIndex] ?? project.image;
  const currentMeta = getImageMeta(currentImage);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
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
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={`drawer-preview ${hasGallery ? 'drawer-preview-portrait' : ''}`}>
          <Image
            src={currentImage}
            alt={`${project.title} screen ${activeIndex + 1}`}
            width={currentMeta.width}
            height={currentMeta.height}
            sizes="(max-width: 480px) 90vw, 392px"
            unoptimized={currentMeta.isSvg}
          />
        </div>

        {hasGallery && (
          <div className="drawer-gallery" role="group" aria-label="App screenshot gallery">
            {screens.map((src, idx) => {
              const thumbMeta = getImageMeta(src);
              return (
                <button
                  key={src}
                  type="button"
                  className={`drawer-gallery-thumb ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show screen ${idx + 1}`}
                  aria-pressed={idx === activeIndex}
                >
                  <Image
                    src={src}
                    alt={`${project.title} thumbnail ${idx + 1}`}
                    width={thumbMeta.width}
                    height={thumbMeta.height}
                    sizes="90px"
                    unoptimized={thumbMeta.isSvg}
                  />
                </button>
              );
            })}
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
                  aria-hidden="true"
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
              <ExternalLink size={16} aria-hidden="true" />
              <span>View Live App</span>
            </a>
          ) : (
            <Link href="/contact" className="btn-primary" onClick={onClose}>
              <Mail size={16} aria-hidden="true" />
              <span>Request Case Study / Store Link</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  if (!project) return null;
  return <ProjectDrawerContent key={project.id} project={project} onClose={onClose} />;
}
