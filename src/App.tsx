import { useEffect, useState } from 'react';
import type { CredentialItem } from './data/about';
import type { InsightItem } from './data/insights';
import type { ProjectItem } from './data/projects';
import { profileData } from './data/profile';
import { AvatarModal } from './components/AvatarModal';
import { CertificateDrawer } from './components/CertificateDrawer';
import { InsightDrawer } from './components/InsightDrawer';
import { Navbar, navTabs, type TabId } from './components/Navbar';
import { ProjectDrawer } from './components/ProjectDrawer';
import { Sidebar } from './components/Sidebar';
import { AboutTab } from './components/tabs/AboutTab';
import { ContactTab } from './components/tabs/ContactTab';
import { InsightsTab } from './components/tabs/InsightsTab';
import { PortfolioTab } from './components/tabs/PortfolioTab';
import { ResumeTab } from './components/tabs/ResumeTab';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);

  useEffect(() => {
    const label = navTabs.find((t) => t.id === activeTab)?.label ?? 'About';
    document.title = `${label} — ${profileData.name}`;
  }, [activeTab]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <main className="app-main">
        <Sidebar
          onOpenAvatar={() => setAvatarOpen(true)}
          onNavigateContact={() => handleSelectTab('contact')}
        />

        <div className="main-content">
          <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

          {activeTab === 'about' && (
            <AboutTab onSelectCredential={(cred) => setSelectedCredential(cred)} />
          )}
          {activeTab === 'resume' && <ResumeTab />}
          {activeTab === 'portfolio' && (
            <PortfolioTab onSelectProject={(proj) => setSelectedProject(proj)} />
          )}
          {activeTab === 'insights' && (
            <InsightsTab onSelectInsight={(item) => setSelectedInsight(item)} />
          )}
          {activeTab === 'contact' && <ContactTab />}
        </div>
      </main>

      <AvatarModal open={avatarOpen} onClose={() => setAvatarOpen(false)} />
      <CertificateDrawer
        credential={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestDemoOrLink={() => handleSelectTab('contact')}
      />
      <InsightDrawer
        insight={selectedInsight}
        onClose={() => setSelectedInsight(null)}
      />
    </>
  );
}

export default App;
