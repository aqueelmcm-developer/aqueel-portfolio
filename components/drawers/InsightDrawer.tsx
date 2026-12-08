'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BookOpen, X } from 'lucide-react';
import type { InsightItem } from '@/data/insights';
import { useModalDialog } from '@/hooks/useModalDialog';
import { getImageMeta } from '@/lib/image-meta';

interface InsightDrawerProps {
  insight: InsightItem | null;
  onClose: () => void;
}

export function InsightDrawer({ insight, onClose }: InsightDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModalDialog(Boolean(insight), onClose, panelRef);

  if (!insight) return null;

  const imgMeta = getImageMeta(insight.image);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={insight.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h3 className="drawer-title">{insight.title}</h3>
          <button
            type="button"
            className="modal-close-btn drawer-close-static"
            onClick={onClose}
            aria-label="Close engineering note"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-preview">
          <Image
            src={insight.image}
            alt={insight.title}
            width={imgMeta.width}
            height={imgMeta.height}
            unoptimized={imgMeta.isSvg}
          />
        </div>

        <div className="drawer-meta">
          <BookOpen size={15} color="var(--orange-yellow-crayola)" aria-hidden="true" />
          <span>
            {insight.category} • {insight.readTime}
          </span>
        </div>

        <div className="drawer-tags">
          {insight.tags.map((tag) => (
            <span key={tag} className="project-tech-tag">
              {tag}
            </span>
          ))}
        </div>

        {insight.body.map((paragraph, idx) => (
          <p key={idx} className="drawer-description">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
