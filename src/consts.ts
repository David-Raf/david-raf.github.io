// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'David Rafalski';
export const SITE_DESCRIPTION = 'The academic portfolio of David Rafalski.';

export const CV_URL = '/files/David-Rafalski-Resume.pdf';

export const CONTACT = {
  organization: 'David Rafalski',
  addressLines: [
    'Electrical Engineering',
    'University of Florida',
  ],
  emails: [
    'd.rafalski@ufl.edu',
  ],
};

export type SocialIcon = 'website' | 'scholar' | 'email' | 'github' | 'linkedin' | 'twitter';

export const SOCIAL_LINKS: ReadonlyArray<{
  label: string;
  href: string;
  icon: SocialIcon;
}> = [
    {
      label: 'GitHub',
      href: 'https://github.com/david-raf',
      icon: 'github',
    },
    {
      label: 'Email',
      href: 'mailto:d.rafalski@ufl.edu',
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/davidrafalski99/',
      icon: 'linkedin',
    },
  ];

export const FOOTER_CREDIT = {
  designerName: 'Shravan Goswami',
  designerUrl: 'https://shravangoswami.com',
  editorName: 'David Rafalski',
  editorUrl: 'https://github.com/david-raf',
  sourceLabel: 'Open Source',
  sourceUrl: 'https://github.com/shravanngoswamii/astro-scholar',
};

// Umami analytics — configured via environment variables so no tracking ID is
// committed. Set PUBLIC_UMAMI_WEBSITE_ID (e.g. in a .env file or a CI variable)
// to enable it; leave it unset to disable analytics entirely.
export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';
