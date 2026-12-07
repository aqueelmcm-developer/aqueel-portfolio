import { insights, type InsightItem } from '../../data/insights';

interface InsightsTabProps {
  onSelectInsight: (item: InsightItem) => void;
}

export function InsightsTab({ onSelectInsight }: InsightsTabProps) {
  return (
    <article className="panel-article" aria-label="Engineering Insights">
      <header>
        <h2 className="h2 article-title">Insights</h2>
      </header>

      <section aria-label="Engineering notes and articles">
        <ul className="blog-posts-list">
          {insights.map((item) => (
            <li key={item.id} className="blog-card">
              <button
                type="button"
                className="blog-card-btn"
                onClick={() => onSelectInsight(item)}
                aria-label={`Read engineering note: ${item.title}`}
              >
                <figure className="blog-banner-box">
                  <img src={item.image} alt={item.title} loading="lazy" />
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
          ))}
        </ul>
      </section>
    </article>
  );
}
