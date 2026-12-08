'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BadgeCheck, FileText, X } from 'lucide-react';
import type { CredentialItem } from '@/data/about';
import { profileData } from '@/data/profile';
import { useModalDialog } from '@/hooks/useModalDialog';
import { getImageMeta } from '@/lib/image-meta';

interface CertificateDrawerProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateDrawer({ credential, onClose }: CertificateDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModalDialog(Boolean(credential), onClose, panelRef);

  if (!credential) return null;

  const imgMeta = getImageMeta(credential.image);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={credential.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h3 className="drawer-title">{credential.title}</h3>
          <button
            type="button"
            className="modal-close-btn drawer-close-static"
            onClick={onClose}
            aria-label="Close credential details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-preview">
          <Image
            src={credential.image}
            alt={credential.title}
            width={imgMeta.width}
            height={imgMeta.height}
            unoptimized={imgMeta.isSvg}
          />
        </div>

        <div className="drawer-meta">
          <BadgeCheck size={16} color="var(--orange-yellow-crayola)" aria-hidden="true" />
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
            <FileText size={16} aria-hidden="true" />
            <span>View in Resume PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
