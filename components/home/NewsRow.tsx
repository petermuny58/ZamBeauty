import { NewsCard } from "@/components/news/NewsCard";
import { Section } from "@/components/ui/Section";
import type { NewsPost } from "@/types";

export function NewsRow({ posts }: { posts: NewsPost[] }) {
  return (
    <Section title="Latest news" href="/news">
      <ul className="grid gap-4 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id}>
            <NewsCard post={post} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
