import { useEffect } from 'react';
import { X } from 'lucide-react';
import { profileData } from '../data/profile';

interface AvatarModalProps {
  open: boolean;
  onClose: () => void;
}

export function AvatarModal({ open, onClose }: AvatarModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Profile photograph lightbox"
      onClick={onClose}
    >
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close photo preview"
        >
          <X size={18} />
        </button>
        <img src={profileData.avatar} alt={profileData.avatarAlt} />
      </div>
    </div>
  );
}
