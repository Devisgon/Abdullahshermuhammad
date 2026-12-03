import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { posts } from '@/content/blog';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'AI and Business Automation Blog',
  description:
    'Practical guides from Abdullah Sher Muhammad on automating everyday work, from capturing job details to sending customer estimates.',
  path: '/blog/',
});

export default function Blog() {
  return (
    <main>
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog/' }]} />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="mb-10 text-4xl font-bold">
          AI and business automation guides
        </h1>
        {posts.map((post) => (
          <Link
            key={post.path}
            href={post.path}
            className="grid items-center gap-7 rounded-2xl border border-edge bg-panel p-5 hover:border-highlight md:grid-cols-2"
          >
            <Image
              src={post.cover}
              alt=""
              width={1200}
              height={675}
              className="w-full rounded-xl"
            />
            <div>
              <h2 className="mb-3 text-2xl font-bold text-link">
                {post.title}
              </h2>
              <p className="text-muted">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
