import { NewsCard } from "@/components/news/NewsCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { getNewsPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "News",
  "Announcements and stories from ZamBeauty One Stop Shop.",
  "/news",
);

export default function NewsPage() {
  const posts = getNewsPosts();

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "News" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">News</h1>
        {posts.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No news yet">Stories will appear here when they are published.</EmptyState>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id}>
                <NewsCard post={post} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
