import { BookOpen, Briefcase, Download } from 'lucide-react';
import { profileData } from '@/data/profile';
import { educationEntries, experienceEntries } from '@/data/resume';

export function ResumeView() {
  return (
    <article className="panel-article" aria-label="Resume">
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <section className="timeline" aria-labelledby="education-heading">
        <div className="title-wrapper">
          <div className="icon-box" aria-hidden="true">
            <BookOpen size={18} strokeWidth={1.8} />
          </div>
          <h3 id="education-heading" className="h3" style={{ textTransform: 'none' }}>
            Education &amp; Certifications
          </h3>
        </div>

        <ol className="timeline-list">
          {educationEntries.map((edu) => (
            <li key={edu.id} className="timeline-item">
              <h4 className="h4 timeline-item-title">{edu.title}</h4>
              <p className="timeline-org">{edu.institution}</p>
              <span>
                {edu.period} • {edu.detail}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="timeline" aria-labelledby="experience-heading">
        <div className="title-wrapper">
          <div className="icon-box" aria-hidden="true">
            <Briefcase size={18} strokeWidth={1.8} />
          </div>
          <h3 id="experience-heading" className="h3" style={{ textTransform: 'none' }}>
            Experience
          </h3>
        </div>

        <ol className="timeline-list">
          {experienceEntries.map((exp) => (
            <li key={exp.id} className="timeline-item">
              <h4 className="h4 timeline-item-title">{exp.role}</h4>
              <p className="timeline-org">{exp.company}</p>
              <span>{exp.period}</span>
              <p className="timeline-location">{exp.location}</p>
              <ul className="timeline-bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <div className="resume-actions">
        <a
          href={profileData.resumeUrl}
          download="Aqueel_Ahmed_Modern_Resume.pdf"
          className="btn-primary"
        >
          <Download size={16} aria-hidden="true" />
          <span>Download CV</span>
        </a>
      </div>
    </article>
  );
}
