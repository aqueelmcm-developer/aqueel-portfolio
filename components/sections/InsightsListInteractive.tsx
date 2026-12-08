'use client';

import { useState } from 'react';
import Image from 'next/image';
import { insights, type InsightItem } from '@/data/insights';
import { getImageMeta } from '@/lib/image-meta';
import { InsightDrawer } from '@/components/drawers/InsightDrawer';

export function InsightsListInteractive() {
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);

  return (
    <>
      <ul className="blog-posts-list">
        {insights.map((item) => {
          const imgMeta = getImageMeta(item.image);
          return (
            <li key={item.id} className="blog-card">
              <button
                type="button"
                className="blog-card-btn"
                onClick={() => setSelectedInsight(item)}
                aria-label={`Read engineering note: ${item.title}`}
              >
                <figure className="blog-banner-box">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={imgMeta.width}
                    height={imgMeta.height}
                    loading="eager"
                    unoptimized={imgMeta.isSvg}
                  />
                </figure>

                <div className="blog-content">
                  <h3 className="blog-item-title">{item.title}</h3>
                  <p className="blog-text">{item.summary}</p>
                  <div className="blog-meta">
                    <span>{item.category}</span>
                    <span aria-hidden="true">•</span>
                    <span>{item.readTime}</span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <InsightDrawer
        insight={selectedInsight}
        onClose={() => setSelectedInsight(null)}
      />
    </>
  );
}
