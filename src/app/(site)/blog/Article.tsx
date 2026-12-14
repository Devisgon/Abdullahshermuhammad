import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { createPageMetadata, siteUrl, siteName } from '@/lib/seo';
import type { posts } from '@/content/blog';

type Post = (typeof posts)[number] & { alt?: string; category?: string };

export function articleMetadata(post: Post, title = post.title): Metadata {
  const base = createPageMetadata({ ...post, title });
  const images = [
    {
      url: siteUrl + post.cover,
      alt: post.alt ?? post.title,
      width: 1440,
      height: 810,
    },
  ];
  return {
    ...base,
    title: { absolute: title },
    authors: [{ name: siteName }],
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.date,
      images,
    },
    twitter: {
      title,
      description: post.description,
      card: 'summary_large_image',
      images,
    },
  };
}

export function Banner({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={'/images/blog/' + src + '.webp'}
      alt={alt}
      width={1440}
      height={810}
      className="w-full rounded-xl"
    />
  );
}

export function Comparison({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-base [&_th]:bg-subtle [&_td]:border-b [&_td]:border-edge [&_td]:p-3 [&_th]:p-3">
        <thead>
          <tr>
            {rows[0].map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Article({
  post,
  children,
  cta,
  banner,
}: {
  post: Post;
  children: React.ReactNode;
  cta: string;
  banner?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: siteUrl + post.cover,
    datePublished: post.date,
    articleSection: post.category,
    mainEntityOfPage: siteUrl + post.path,
    author: { '@type': 'Person', name: siteName, url: siteUrl + '/about/' },
  };
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: 'Blog', path: '/blog/' },
          { name: post.title, path: post.path },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="mx-auto max-w-4xl space-y-6 px-5 py-12 text-lg leading-8 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold [&_a]:underline [&_a]:underline-offset-4 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6">
        <h1 className="text-4xl font-bold tracking-tight text-link md:text-6xl">
          {post.title}
        </h1>
        <p className="text-base text-muted">
          By <Link href="/about/">{siteName}</Link> ·{' '}
          <time dateTime={post.date}>
            {new Intl.DateTimeFormat('en-GB', {
              dateStyle: 'long',
              timeZone: 'UTC',
            }).format(new Date(post.date))}
          </time>
        </p>
        <Image
          src={post.cover}
          alt={post.alt ?? post.title}
          width={1440}
          height={810}
          preload
          className="w-full rounded-xl"
        />
        {children}
        {banner && (
          <Link className="block" href="/book-call/">
            <Banner src={banner} alt={cta} />
          </Link>
        )}
        <Link
          className="inline-block rounded-lg bg-brand px-5 py-3 font-bold text-white"
          href="/book-call/"
        >
          {cta}
        </Link>
        <p className="flex flex-wrap gap-4 text-base">
          <a href="https://www.devisgon.com">www.devisgon.com</a>
          <a href="mailto:info@devisgon.com">info@devisgon.com</a>
          <a href="https://wa.me/923316944411">WhatsApp +92 331 6944411</a>
        </p>
      </article>
    </main>
  );
}
