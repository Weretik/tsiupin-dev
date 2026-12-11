// Public contacts, given by the owner for this site.
export const contacts = {
  phone: '+380990672780',
  phoneText: '+380 99 067 27 80',
  telegram: 'Vitaliy_DOTNET',
  email: 'vitaliy@tsiupin.dev',
  linkedin: 'https://www.linkedin.com/in/vitaliythupin',
  github: 'https://github.com/Weretik',
} as const;

export const telegramUrl = `https://t.me/${contacts.telegram}`;
export const viberUrl = `viber://chat?number=%2B${contacts.phone.slice(1)}`;

// Verification link for the Google AI Professional Certificate (Coursera, December 2026), given by the owner.
export const googleAiCertificateUrl = 'https://coursera.org/share/faa58a7dcf640b5358444701b6688528';
