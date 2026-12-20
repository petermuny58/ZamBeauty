import { NewsCard } from "@/components/news/NewsCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { JsonLd } from "@/components/ui/JsonLd";
import { ShareButton } from "@/components/ui/ShareButton";
import { getNewsPost, getNewsPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { NEWS_CATEGORY_LABELS } from "@/lib/labels";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

type NewsRouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: NewsRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return { title: "News" };
  return pageMetadata(post.title, post.excerpt, `/news/${post.slug}`);
}

export default async function NewsArticlePage({ params }: NewsRouteProps) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  const more = getNewsPosts().filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          image: `${SITE_URL}${post.image}`,
          mainEntityOfPage: `${SITE_URL}/news/${post.slug}`,
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/news", label: "News" },
          { label: post.title },
        ]}
      />
      <Container className="pb-16">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs font-bold tracking-wide text-secondary uppercase">
            {NEWS_CATEGORY_LABELS[post.category]}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">{formatDate(post.publishedAt)}</p>
          <ImageWithFallback
            src={post.image}
            fallback="/placeholders/news.svg"
            alt={post.title}
            width={1200}
            height={700}
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover"
          />
          <div className="mt-6 space-y-4 text-base leading-7">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <ShareButton title={post.title} text={post.excerpt} />
          </div>
        </article>
        {more.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">More news</h2>
            <ul className="mt-4 grid gap-4 lg:grid-cols-3">
              {more.map((item) => (
                <li key={item.id}>
                  <NewsCard post={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </>
  );
}
