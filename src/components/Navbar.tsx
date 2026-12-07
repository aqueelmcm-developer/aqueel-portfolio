export type TabId = 'about' | 'resume' | 'portfolio' | 'insights' | 'contact';

export const navTabs: Array<{ id: TabId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  return (
    <nav className="navbar" aria-label="Primary sections">
      <ul className="navbar-list">
        {navTabs.map((tab) => (
          <li key={tab.id} className="navbar-item">
            <button
              type="button"
              className={`navbar-link ${activeTab === tab.id ? 'active' : ''}`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => onSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
