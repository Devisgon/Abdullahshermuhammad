import { posts } from '@/content/blog';
import type { MetadataRoute } from 'next';
import { industries } from '@/content/industries';
import { offerPaths } from '@/content/offers';
import { projectPath, projects } from '@/content/projects';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const pages = [
  '/', '/about/', '/assessment/', '/book-call/', '/case-studies/',
  '/contact/', '/faq/', '/industries/', '/partners/', '/pricing/',
  '/privacy/', '/services/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    '/blog/', ...posts.map(post => post.path),
    ...offerPaths.map(slug => `/${slug}/`),
    ...projects.map(project => projectPath(project.slug)),
    ...Object.keys(industries).map(slug => `/industries/${slug}/`),
  ];

  return paths.map(path => ({ url: new URL(path, siteUrl).toString() }));
}
