export const SITE = 'https://cr7xt.github.io';
export const NAME = 'Pruthviraj Chaudhari';
// Shown in the contact section. The owner chose to keep it public.
export const EMAIL = 'pruthviraj8811@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/pruthviraj-chaudhari7';
export const GITHUB = 'https://github.com/CR7XT';
export const RESUME = '/Pruthviraj-Chaudhari-Resume.pdf';
export const CARD = '/Pruthviraj-Chaudhari.vcf';
export const mailto = (subject?: string) => `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
