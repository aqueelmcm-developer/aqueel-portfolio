import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from 'lucide-react';
import { profileData } from '../data/profile';

interface SidebarProps {
  onOpenAvatar: () => void;
  onNavigateContact: () => void;
}

function formatKolkataTime(date: Date): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: profileData.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
    return `${formatted} (${profileData.timezoneLabel})`;
  } catch {
    return `12:00 (${profileData.timezoneLabel})`;
  }
}

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'github':
      return <Github size={16} strokeWidth={1.8} />;
    case 'linkedin':
      return <Linkedin size={16} strokeWidth={1.8} />;
    case 'facebook':
      return <Facebook size={16} strokeWidth={1.8} />;
    case 'instagram':
      return <Instagram size={16} strokeWidth={1.8} />;
    case 'appstore':
      return <Smartphone size={16} strokeWidth={1.8} />;
    case 'playstore':
      return <Globe size={16} strokeWidth={1.8} />;
    case 'x':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return <Mail size={16} strokeWidth={1.8} />;
  }
}

export function Sidebar({ onOpenAvatar, onNavigateContact }: SidebarProps) {
  const [expanded, setExpanded] = useState(false);
  const [localTime, setLocalTime] = useState(() => formatKolkataTime(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatKolkataTime(new Date()));
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <aside className={`sidebar ${expanded ? 'active' : ''}`} aria-label="Developer profile">
      <div className="sidebar-info">
        <button
          type="button"
          className="avatar-box"
          onClick={onOpenAvatar}
          aria-label="View full portrait photo"
          title="View photo"
        >
          <img src={profileData.avatar} alt={profileData.avatarAlt} />
        </button>

        <div className="info-content">
          <h1 className="name">{profileData.name}</h1>
          <p className="title">{profileData.role}</p>
        </div>

        <button
          type="button"
          className="info_more-btn"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Hide Contacts' : 'Show Contacts'}
        >
          <span className="info_more-label">
            {expanded ? 'Hide Contacts' : 'Show Contacts'}
          </span>
          <span className="chevron-icon" aria-hidden="true">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator" />

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box" aria-hidden="true">
              <Mail size={16} strokeWidth={1.8} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a href={`mailto:${profileData.email}`} className="contact-link">
                {profileData.email}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box" aria-hidden="true">
              <Phone size={16} strokeWidth={1.8} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Phone</p>
              <a href={`tel:${profileData.phone.replace(/\s+/g, '')}`} className="contact-link">
                {profileData.phone}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box" aria-hidden="true">
              <MapPin size={16} strokeWidth={1.8} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>{profileData.location}</address>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box" aria-hidden="true">
              <Clock size={16} strokeWidth={1.8} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Local Time</p>
              <time dateTime={new Date().toISOString()}>{localTime}</time>
            </div>
          </li>
        </ul>

        <div className="separator" />

        <ul className="social-list" aria-label="Social and developer profiles">
          {profileData.socials.map((item) => (
            <li key={item.id} className="social-item">
              {item.url ? (
                <a
                  href={item.url}
                  className="social-link"
                  aria-label={item.label}
                  title={item.label}
                  target={item.url.startsWith('http') ? '_blank' : undefined}
                  rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <SocialIcon id={item.id} />
                </a>
              ) : (
                <button
                  type="button"
                  className="social-link"
                  aria-label={item.label}
                  title={item.label}
                  onClick={onNavigateContact}
                >
                  <SocialIcon id={item.id} />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
