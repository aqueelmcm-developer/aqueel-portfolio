import { useEffect } from 'react';
import { BadgeCheck, FileText, X } from 'lucide-react';
import type { CredentialItem } from '../data/about';
import { profileData } from '../data/profile';

interface CertificateDrawerProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateDrawer({ credential, onClose }: CertificateDrawerProps) {
  useEffect(() => {
    if (!credential) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [credential, onClose]);

  if (!credential) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={credential.title}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3 className="drawer-title">{credential.title}</h3>
          <button
            type="button"
            className="modal-close-btn drawer-close-static"
            onClick={onClose}
            aria-label="Close credential details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-preview">
          <img src={credential.image} alt={credential.title} />
        </div>

        <div className="drawer-meta">
          <BadgeCheck size={16} color="var(--orange-yellow-crayola)" />
          <span>
            {credential.issuer} • {credential.date}
            {credential.scoreOrLevel ? ` • ${credential.scoreOrLevel}` : ''}
          </span>
        </div>

        <div className="drawer-tags">
          {credential.tags.map((tag) => (
            <span key={tag} className="project-tech-tag">
              {tag}
            </span>
          ))}
        </div>

        <p className="drawer-description">{credential.description}</p>
        <p className="drawer-description" style={{ color: 'var(--orange-yellow-crayola)' }}>
          {credential.credentialNote}
        </p>

        <div className="drawer-actions">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FileText size={16} />
            <span>View in Resume PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
