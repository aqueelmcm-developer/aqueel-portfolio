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
  location: 'Pune / Malegaon, India',
  fullLocation: 'Pune / Malegaon, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'UTC+05:30',
  resumeUrl: '/resume/Aqueel_Ahmed_Modern_Resume.pdf',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pune,+Maharashtra,+India',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=73.72%2C18.42%2C73.98%2C18.62&layer=mapnik&marker=18.5204%2C73.8567',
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
