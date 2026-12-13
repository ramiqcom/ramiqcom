import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';
import ProjectMap from '@/components/ProjectMap';
import { getProfile, getProject } from '@/i18n/portfolio';
import type { Locale } from '@/i18n/types';
import { alternates, getUi, localePath } from '@/i18n/ui';

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(locale, slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${getProfile(locale).name}`,
    description: project.description,
    alternates: alternates(locale, `/projects/${slug}`),
  };
}

export default function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProject(locale, slug);
  if (!project) notFound();
  const t = getUi(locale);
  const profile = getProfile(locale);
  const projectsHref = `${localePath(locale)}#projects`;

  return (
    <>
      <header className='site-header'>
        <nav className='container nav'>
          <Link href={localePath(locale)} className='brand' aria-label={`${profile.name}, ${t.home}`}>
            <Logo />
          </Link>
          <div className='nav-end'>
            <ul>
              <li>
                <Link href={projectsHref}>{t.allProjects}</Link>
              </li>
            </ul>
            <LanguageSwitcher locale={locale} path={`/projects/${slug}`} />
          </div>
        </nav>
      </header>

      <main className='container project'>
        <p className='eyebrow'>{t.project}</p>
        <h1>{project.title}</h1>
        <p className='lead'>{project.description}</p>
        <div className='actions'>
          <a className='button primary' href={project.repo} target='_blank' rel='noreferrer'>
            {t.sourceOnGitHub}
          </a>
          {project.demo && (
            <a className='button' href={project.demo} target='_blank' rel='noreferrer'>
              {t.liveDemo}
            </a>
          )}
        </div>

        {project.map && (
          <section className='section-tight' aria-label={t.outputMap}>
            <ProjectMap slug={project.slug} config={project.map} text={t.map} />
          </section>
        )}

        <div className='project-body'>
          <section>
            <h2>{t.nav.about}</h2>
            {project.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>{t.method}</h2>
            <ol className='steps'>
              {project.method.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2>{t.tools}</h2>
            <ul className='chips'>
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>{t.dataSources}</h2>
            <ul className='sources'>
              {project.data.map((source) => (
                <li key={source.name}>
                  {source.url ? (
                    <a href={source.url} target='_blank' rel='noreferrer'>
                      {source.name}
                    </a>
                  ) : (
                    source.name
                  )}
                  <span className='muted'> · {source.provider}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className='site-footer'>
        <div className='container'>
          <Link href={projectsHref}>← {t.backToProjects}</Link>
        </div>
      </footer>
    </>
  );
}
