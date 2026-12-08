export interface SocialItem {
  id: string;
  label: string;
  /** Populate with live URL when ready; null shows a gentle pending notice or routes to Contact */
  url: string | null;
}

export const profileData = {
  name: 'Aqueel Ahmed',
  role: 'Senior Mobile Developer',
  headline: 'Senior Mobile Application Developer | Flutter • iOS • Android • AI Mobile Solutions',
  avatar: '/images/aqueel-avatar.jpg',
  avatarAlt: 'Aqueel Ahmed — Senior Mobile Application Developer',
  email: 'aqueelmcm@gmail.com',
  phone: '+91 8149399138',
  location: 'Malegaon, Nashik, Maharashtra, India - 423203',
  fullLocation: 'Malegaon, Nashik, Maharashtra, India - 423203',
  resumeUrl: '/resume/Aqueel_Ahmed_Modern_Resume.pdf',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Malegaon,+Nashik,+Maharashtra,+India+423203',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=74.45%2C20.50%2C74.58%2C20.62&layer=mapnik&marker=20.5579%2C74.5089',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/aqueel-ahmed-9623b4130?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/share/1ChE2CFk4z/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/aqueel1371?jplx=azFmYXUyNnhqZHNh',
    },
    {
      id: 'mail',
      label: 'Email Aqueel Ahmed',
      url: 'mailto:aqueelmcm@gmail.com',
    },
  ] as SocialItem[],
};
