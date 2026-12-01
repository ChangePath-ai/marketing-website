// Free / personal mailbox providers. Employer sign-ups must use a work address.
// Keep in sync with FREE_EMAIL_DOMAINS in public/employers.js (a test checks this).
export const FREE_EMAIL_DOMAINS = [
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.de', 'ymail.com', 'rocketmail.com',
  'hotmail.com', 'hotmail.de', 'outlook.com', 'outlook.de', 'live.com', 'live.de', 'msn.com',
  'icloud.com', 'me.com', 'mac.com', 'aol.com', 'aol.de', 'aim.com', 'mail.com',
  'gmx.de', 'gmx.net', 'gmx.at', 'gmx.ch', 'gmx.com', 'gmx.eu', 'web.de', 't-online.de',
  'freenet.de', 'arcor.de', 'online.de', 'mail.de', 'email.de', '1und1.de', 'vodafone.de', 'kabelmail.de',
  'posteo.de', 'posteo.net', 'mailbox.org', 'proton.me', 'protonmail.com', 'protonmail.ch', 'pm.me',
  'tutanota.com', 'tutanota.de', 'tuta.io', 'tuta.com', 'bluewin.ch', 'yandex.com', 'mail.ru',
  'zoho.com', 'fastmail.com', 'hey.com'
];

export const isWorkEmail = email => !FREE_EMAIL_DOMAINS.includes(String(email).split('@').pop().toLowerCase());
