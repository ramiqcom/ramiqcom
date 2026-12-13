import ProjectPage, { projectMetadata } from '@/components/ProjectPage';
import { projects } from '@/data/portfolio';
import type { Locale } from '@/i18n/types';

type Params = { params: { lang: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Params) {
  return projectMetadata(params.lang, params.slug);
}

export default function Page({ params }: Params) {
  return <ProjectPage locale={params.lang} slug={params.slug} />;
}
