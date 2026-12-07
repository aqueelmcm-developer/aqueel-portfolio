import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { InsightItem } from '../data/insights';

interface InsightDrawerProps {
  insight: InsightItem | null;
  onClose: () => void;
}

export function InsightDrawer({ insight, onClose }: InsightDrawerProps) {
  useEffect(() => {
    if (!insight) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [insight, onClose]);

  if (!insight) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={insight.title}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3 className="drawer-title">{insight.title}</h3>
          <button
            type="button"
            className="modal-close-btn drawer-close-static"
            onClick={onClose}
            aria-label="Close engineering note"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-preview">
          <img src={insight.image} alt={insight.title} />
        </div>

        <div className="drawer-meta">
          <BookOpen size={15} color="var(--orange-yellow-crayola)" />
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
