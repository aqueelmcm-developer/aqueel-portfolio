'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useModalDialog } from '@/hooks/useModalDialog';

interface AvatarModalProps {
  open: boolean;
  onClose: () => void;
}

export function AvatarModal({ open, onClose }: AvatarModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  useModalDialog(open, onClose, cardRef);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Profile photograph lightbox"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        className="lightbox-card"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close photo preview"
        >
          <X size={18} aria-hidden="true" />
        </button>
        <Image
          src={profileData.avatar}
          alt={profileData.avatarAlt}
          width={1080}
          height={1440}
          sizes="(max-width: 500px) 92vw, 460px"
          priority
        />
      </div>
    </div>
  );
}
