import ProjectPage, { projectMetadata } from '@/components/ProjectPage';
import { projects } from '@/data/portfolio';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Params) {
  return projectMetadata('en', params.slug);
}

export default function Page({ params }: Params) {
  return <ProjectPage locale='en' slug={params.slug} />;
}
