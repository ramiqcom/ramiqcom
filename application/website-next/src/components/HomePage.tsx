import Image from 'next/image';
import Link from 'next/link';
import profileImage from '@/image/IMG_20241120_113504.jpg';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';
import PersonalTabs from '@/components/PersonalTabs';
import PlaceMap from '@/components/PlaceMap';
import { backgroundIntro, places } from '@/data/background';
import { books, politics } from '@/data/personal';
import { contacts, links, papers, videos } from '@/data/portfolio';
import { getProfile, getProjects } from '@/i18n/portfolio';
import type { Locale } from '@/i18n/types';
import { getUi, localePath } from '@/i18n/ui';

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  const profile = getProfile(locale);
  const projects = getProjects(locale);
  const navigation = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.background, href: '#background' },
    { label: t.nav.personal, href: '#personal' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.research, href: '#research' },
    { label: t.nav.videos, href: '#videos' },
    { label: t.nav.contact, href: '#contact' },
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

        <section id='background' className='container section'>
          <h2>{t.nav.background}</h2>
          <p className='lead'>{backgroundIntro[locale]}</p>
          <ol className='places'>
            {places.map((place) => (
              <li key={place.name} className='place'>
                <div className='place-text'>
                  <p className='eyebrow'>{place.stage[locale]}</p>
                  <h3>{place.name}</h3>
                  <p className='muted'>{place.area[locale]}</p>
                </div>
                <PlaceMap coordinates={place.coordinates} zoom={place.zoom} label={t.mapOf(place.name)} />
              </li>
            ))}
          </ol>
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
      </main>

      <footer id='contact' className='site-footer'>
        <div className='container'>
          <h2>{t.getInTouch}</h2>
          <ul className='contacts'>
            {contacts.map((contact) => (
              <li key={contact.label}>
                <a href={contact.href} target='_blank' rel='noreferrer'>
                  {contact.label}
                </a>
              </li>
            ))}
          </ul>
          <p className='muted'>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}
