import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects';

const ITEMS_PER_PAGE = 6;

interface PortfolioTabProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioTab({ onSelectProject }: PortfolioTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectOpen, setSelectOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleProjects = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProjects, safePage]);

  const handleCategoryChange = (category: 'All' | ProjectCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setSelectOpen(false);
  };

  return (
    <article className="panel-article" aria-label="Portfolio">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section aria-label="Projects showcase">
        {/* Desktop & Tablet inline filter tabs */}
        <ul className="filter-list" role="tablist" aria-label="Project categories">
          {projectCategories.map((category) => (
            <li key={category} className="filter-item">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile (<768px) filter dropdown */}
        <div className="filter-select-box">
          <button
            type="button"
            className={`filter-select ${selectOpen ? 'active' : ''}`}
            aria-expanded={selectOpen}
            onClick={() => setSelectOpen((prev) => !prev)}
          >
            <span>{selectedCategory}</span>
            <span className="select-icon" aria-hidden="true">
              <ChevronDown size={16} />
            </span>
          </button>

          {selectOpen && (
            <ul className="select-list" role="listbox" aria-label="Project categories">
              {projectCategories.map((category) => (
                <li key={category} className="select-item">
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === category}
                    className={selectedCategory === category ? 'active' : ''}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Project Cards Grid */}
        <ul className="project-list">
          {visibleProjects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                className="project-card"
                style={{ width: '100%' }}
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title}`}
              >
                <div className="project-img">
                  {project.gallery && project.gallery.length > 1 ? (
                    <div className="project-phone-strip">
                      {project.gallery.slice(0, 3).map((src, idx) => (
                        <div key={src} className="project-phone-slot">
                          <img
                            src={src}
                            alt={`${project.title} screen ${idx + 1}`}
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  )}
                  <div className="project-img-overlay">
                    <span className="view-project-pill">
                      <Eye size={13} />
                      <span>View Project</span>
                    </span>
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">
                  {project.category} • {project.status}
                </p>
                <p className="project-description">{project.summary}</p>

                <div className="project-tech-list">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="project-tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            </li>
          ))}
        </ul>

        {/* Pagination */}
        <div className="pagination-bar" aria-label="Portfolio pagination">
          <button
            type="button"
            className="page-btn"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={15} />
            <span>Prev</span>
          </button>

          <span className="page-indicator">
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            className="page-btn"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            <span>Next</span>
            <ChevronRight size={15} />
          </button>
        </div>
      </section>
    </article>
  );
}
