import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectMap from '@/components/ProjectMap';
import { profile, projects } from '@/data/portfolio';

// Rendered per request, so DATA_BASE_URL is read from the Cloud Run
// environment rather than frozen at build time.
export const dynamic = 'force-dynamic';

type Params = { params: { slug: string } };

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateMetadata({ params }: Params): Metadata {
  const project = findProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${profile.name}`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: Params) {
  const project = findProject(params.slug);
  if (!project) notFound();

  const dataBaseUrl = process.env.DATA_BASE_URL?.replace(/\/+$/, '');

  return (
    <>
      <header className='site-header'>
        <nav className='container nav'>
          <Link href='/' className='brand'>
            {profile.name}
          </Link>
          <ul>
            <li>
              <Link href='/#projects'>All projects</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className='container project'>
        <p className='eyebrow'>Project</p>
        <h1>{project.title}</h1>
        <p className='lead'>{project.description}</p>
        <div className='actions'>
          <a className='button primary' href={project.repo} target='_blank' rel='noreferrer'>
            Source code on GitHub
          </a>
          {project.demo && (
            <a className='button' href={project.demo} target='_blank' rel='noreferrer'>
              Live demo
            </a>
          )}
        </div>

        {project.map && (
          <section className='section-tight' aria-label='Output map'>
            <ProjectMap slug={project.slug} config={project.map} dataBaseUrl={dataBaseUrl} />
          </section>
        )}

        <div className='project-body'>
          <section>
            <h2>About</h2>
            {project.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>Method</h2>
            <ol className='steps'>
              {project.method.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2>Tools</h2>
            <ul className='chips'>
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Data sources</h2>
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
          <Link href='/#projects'>← Back to all projects</Link>
        </div>
      </footer>
    </>
  );
}
