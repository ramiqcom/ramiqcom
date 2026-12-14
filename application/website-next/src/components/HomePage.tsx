import Image from 'next/image';
import Link from 'next/link';
import profileImage from '@/image/IMG_20241120_113504.jpg';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ContactLinks from '@/components/ContactLinks';
import Logo from '@/components/Logo';
import PersonalTabs from '@/components/PersonalTabs';
import PlaceTimeline from '@/components/PlaceTimeline';
import { backgroundIntro, places } from '@/data/background';
import { partners } from '@/data/partners';
import { books, politics } from '@/data/personal';
import { contacts, links, papers, videos } from '@/data/portfolio';

const emailHref = contacts.find((contact) => contact.label === 'Email')!.href;
import { getProfile, getProjects } from '@/i18n/portfolio';
import type { Locale } from '@/i18n/types';
import { getUi, localePath } from '@/i18n/ui';

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  const profile = getProfile(locale);
  const projects = getProjects(locale);
  const navigation = [
    { label: t.nav.contact, href: '#contact' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.personal, href: '#personal' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.research, href: '#research' },
    { label: t.nav.videos, href: '#videos' },
    { label: t.nav.background, href: '#background' },
  ];

  return (
    <>
      <header className='site-header'>
        <nav className='container nav'>
          <a href='#top' className='brand' aria-label={`${profile.name}, ${t.home}`}>
            <Logo />
          </a>
          <div className='nav-end'>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <LanguageSwitcher locale={locale} />
          </div>
        </nav>
      </header>

      <main id='top'>
        <section className='container hero'>
          <div className='hero-text'>
            <p className='eyebrow'>{profile.role}</p>
            <h1>{t.greeting(profile.name)}</h1>
            <p className='lead'>{profile.summary}</p>
            <p className='muted'>
              {profile.location} ·{' '}
              <a href={profile.company.url} target='_blank' rel='noreferrer'>
                {profile.company.name}
              </a>
            </p>
            <div className='actions'>
              <a className='button primary' href='#projects'>
                {t.viewProjects}
              </a>
              <a className='button' href='#research'>
                {t.readResearch}
              </a>
              <a className='button' href={t.cvUrl} target='_blank' rel='noreferrer'>
                {t.downloadCv}
              </a>
            </div>
          </div>
          <Image
            className='portrait'
            src={profileImage}
            alt={t.portrait(profile.name)}
            width={320}
            height={320}
            priority
          />
        </section>

        <section id='contact' className='container contact'>
          <h2>{t.getInTouch}</h2>
          <ContactLinks />
          <div className='hire'>
            <p className='hire-title'>
              <span className='hire-dot' aria-hidden='true' />
              {t.hire.title}
            </p>
            <p className='muted'>{t.hire.text}</p>
            <ul className='chips'>
              {t.hire.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <a className='button primary' href={`${emailHref}?subject=${encodeURIComponent(t.hire.subject)}`}>
              {t.hire.cta}
            </a>
          </div>
          <div className='partners'>
            <p className='eyebrow'>{t.hire.workedWith}</p>
            <ul>
              {partners.map((partner) => (
                <li key={partner.name}>
                  <a href={partner.url} target='_blank' rel='noreferrer' title={partner.name}>
                    {partner.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={partner.logo} alt={partner.name} loading='lazy' />
                    ) : (
                      <span>{partner.name}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id='about' className='container section'>
          <h2>{t.nav.about}</h2>
          <div className='about'>
            <div>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className='chips'>
              {profile.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id='personal' className='container section'>
          <h2>{t.personal.title}</h2>
          <PersonalTabs
            content={{
              labels: t.personal,
              hobbies: t.hobbies,
              politics: {
                name: politics.name[locale],
                intro: politics.intro[locale],
                what: politics.what[locale],
                goals: politics.goals[locale],
                parties: politics.parties.map((party) => ({
                  name: party.name,
                  where: party.where[locale],
                  note: party.note[locale],
                })),
                partiesNote: politics.partiesNote[locale],
              },
              books: books.map((book) => ({
                ...book,
                author: book.author.replace(' and ', ` ${t.and} `),
                summary: book.summary[locale],
              })),
            }}
          />
        </section>

        <section id='projects' className='container section'>
          <h2>{t.nav.projects}</h2>
          <div className='grid'>
            {projects.map((project) => (
              <article key={project.slug} className='card project-card'>
                <h3>
                  <Link href={localePath(locale, `/projects/${project.slug}`)} className='stretched'>
                    {project.title}
                  </Link>
                </h3>
                <p>{project.description}</p>
                <ul className='chips small'>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className='card-links'>
                  <Link href={localePath(locale, `/projects/${project.slug}`)}>{t.detailsAndMap}</Link>
                  {project.demo && (
                    <a href={project.demo} target='_blank' rel='noreferrer'>
                      {t.liveDemo}
                    </a>
                  )}
                  <a href={project.repo} target='_blank' rel='noreferrer'>
                    {t.sourceCode}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className='more'>
            {t.moreOn}{' '}
            <a href={links.github} target='_blank' rel='noreferrer'>
              GitHub
            </a>
            .
          </p>
        </section>

        <section id='research' className='container section'>
          <h2>{t.nav.research}</h2>
          {t.papersNote && <p className='muted'>{t.papersNote}</p>}
          <ol className='papers'>
            {papers.map((paper) => (
              <li key={paper.doi}>
                <a href={`https://doi.org/${paper.doi}`} target='_blank' rel='noreferrer' lang='en'>
                  {paper.title}
                </a>
                <span className='muted'>
                  {paper.venue}, {paper.year}
                </span>
              </li>
            ))}
          </ol>
          <p className='more'>
            {t.fullListOn}{' '}
            <a
              href='https://scholar.google.com/citations?user=TAZp-ggAAAAJ&hl=en'
              target='_blank'
              rel='noreferrer'
            >
              Google Scholar
            </a>{' '}
            {t.and}{' '}
            <a href='https://orcid.org/0009-0006-9501-9071' target='_blank' rel='noreferrer'>
              ORCID
            </a>
            .
          </p>
        </section>

        <section id='videos' className='container section'>
          <h2>{t.nav.videos}</h2>
          <p className='muted'>
            {t.videosIntro}
            {t.videosNote && ` ${t.videosNote}`}
          </p>
          <div className='grid'>
            {videos.map((video) => (
              <a
                key={video.id}
                className='card video'
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target='_blank'
                rel='noreferrer'
              >
                <Image
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=''
                  width={480}
                  height={360}
                  unoptimized
                />
                <h3 lang='en'>{video.title}</h3>
                <span className='muted'>{video.year}</span>
              </a>
            ))}
          </div>
          <p className='more'>
            {t.watchMoreOn}{' '}
            <a href={links.youtube} target='_blank' rel='noreferrer'>
              YouTube
            </a>
            .
          </p>
        </section>

        <section id='background' className='container section'>
          <h2>{t.nav.background}</h2>
          <p className='lead'>{backgroundIntro[locale]}</p>
          <PlaceTimeline
            steps={places.map((place) => ({
              stage: place.stage[locale],
              name: place.name,
              area: place.area[locale],
              coordinates: place.coordinates,
              zoom: place.zoom,
              mapLabel: t.mapOf(place.name),
            }))}
          />
        </section>
      </main>

      <footer className='site-footer'>
        <div className='container'>
          <p className='muted'>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}
