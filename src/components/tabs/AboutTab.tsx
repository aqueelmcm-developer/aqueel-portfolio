import { Layers, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import {
  aboutParagraphs,
  aiAssistants,
  credentials,
  services,
  skills,
  type CredentialItem,
  type ServiceItem,
} from '../../data/about';

interface AboutTabProps {
  onSelectCredential: (item: CredentialItem) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'smartphone':
      return <Smartphone size={32} strokeWidth={1.6} />;
    case 'layers':
      return <Layers size={32} strokeWidth={1.6} />;
    case 'sparkles':
      return <Sparkles size={32} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck size={32} strokeWidth={1.6} />;
  }
}

function AiBrandIcon({ id }: { id: string }) {
  if (id === 'chatgpt') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M12 3a4.5 4.5 0 0 1 4.1 2.64A4.5 4.5 0 0 1 20 10a4.5 4.5 0 0 1-1.35 3.22A4.5 4.5 0 0 1 16 20.5a4.5 4.5 0 0 1-3.9-2.25A4.5 4.5 0 0 1 4 14a4.5 4.5 0 0 1 1.35-3.22A4.5 4.5 0 0 1 8 3.5 4.5 4.5 0 0 1 12 3Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  if (id === 'claude') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="7" />
      <path d="M5 19L19 5" />
    </svg>
  );
}

export function AboutTab({ onSelectCredential }: AboutTabProps) {
  return (
    <article className="panel-article" aria-label="About me">
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <section className="about-text">
        {aboutParagraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </section>

      <section className="service" aria-labelledby="services-heading">
        <h3 id="services-heading" className="h3 service-title">
          What I&apos;m doing
        </h3>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.id} className="service-item">
              <div className="service-icon-box" aria-hidden="true">
                <ServiceIcon icon={service.icon} />
              </div>
              <div className="service-content-box">
                <h4 className="h4 service-item-title">{service.title}</h4>
                <p className="service-item-text">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="skills-section" aria-labelledby="skills-heading">
        <h3 id="skills-heading" className="h3 skills-title">
          Skills
        </h3>
        <ul className="skills-list">
          {skills.map((skill) => (
            <li key={skill.name}>
              <a
                href={skill.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="skill-chip"
                title={`${skill.name} (${skill.category})`}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 6,
                    background: `${skill.color}22`,
                    border: `1px solid ${skill.color}66`,
                    color: skill.color,
                    fontSize: '9px',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    letterSpacing: '-0.2px',
                  }}
                >
                  {skill.shortCode}
                </span>
                <span>{skill.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="certificates-section" aria-labelledby="credentials-heading">
        <h3 id="credentials-heading" className="h3 certificates-title">
          Certifications &amp; Credentials
        </h3>
        <ul className="certificates-list has-scrollbar">
          {credentials.map((cred) => (
            <li key={cred.id} className="certificate-card">
              <button
                type="button"
                style={{ width: '100%' }}
                onClick={() => onSelectCredential(cred)}
                aria-label={`View details for ${cred.title}`}
              >
                <div className="certificate-thumb">
                  <img src={cred.image} alt={cred.title} loading="lazy" />
                </div>
                <p className="certificate-name">{cred.title}</p>
                <p className="certificate-meta">
                  {cred.issuer} • {cred.date}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="still-curious" aria-label="Ask AI about my work">
        <h2 className="still-curious-title">Still curious? Ask AI about my work</h2>
        <div className="ai-links">
          {aiAssistants.map((assistant) => (
            <a
              key={assistant.id}
              href={assistant.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ai-link"
              aria-label={assistant.name}
              title={assistant.name}
            >
              <AiBrandIcon id={assistant.id} />
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
