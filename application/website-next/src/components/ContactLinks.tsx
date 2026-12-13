import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedin, FaSteam, FaYoutube } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { SiGooglescholar, SiOrcid, SiResearchgate } from 'react-icons/si';
import { contacts } from '@/data/portfolio';

// Brand marks: Font Awesome (CC BY 4.0) and Simple Icons (CC0), via react-icons.
const ICONS: Record<(typeof contacts)[number]['label'], IconType> = {
  Email: MdEmail,
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  YouTube: FaYoutube,
  'Google Scholar': SiGooglescholar,
  ORCID: SiOrcid,
  ResearchGate: SiResearchgate,
  Steam: FaSteam,
};

export default function ContactLinks() {
  return (
    <ul className='contact-icons'>
      {contacts.map(({ label, href }) => {
        const Icon = ICONS[label];
        return (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel='noreferrer'
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden='true' focusable='false' />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
