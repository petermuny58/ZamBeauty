import { Card } from "@/components/ui/Card";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { formatDate } from "@/lib/format";
import { NEWS_CATEGORY_LABELS } from "@/lib/labels";
import type { NewsPost } from "@/types";
import Link from "next/link";

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Card className="h-full">
      <Link href={`/news/${post.slug}`} className="flex h-full flex-col">
        <ImageWithFallback
          src={post.image}
          fallback="/placeholders/news.svg"
          alt=""
          width={1200}
          height={700}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-bold tracking-wide text-secondary uppercase">
            {NEWS_CATEGORY_LABELS[post.category]}
          </p>
          <h3 className="font-display text-lg font-bold">{post.title}</h3>
          <p className="text-sm text-muted">{formatDate(post.publishedAt)}</p>
          <p className="text-sm leading-6">{post.excerpt}</p>
        </div>
      </Link>
    </Card>
  );
}
