import dynamic from 'next/dynamic';
import { pageMetadata } from '@/utils/metadata';

const ProjectList = dynamic(() => import('../components/Project/ProjectList'));

export const metadata = pageMetadata({
  title: 'Projects | Samsul Islam',
  description:
    'Web, Shopify, mobile and machine learning projects built by Samsul Islam, with case studies and results.',
  path: '/projects',
});

export default function Projects() {
  return (
    <div>
      <ProjectList />
    </div>
  );
}
