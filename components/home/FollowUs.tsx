import { Container } from "@/components/ui/Container";
import type { SocialLinks } from "@/types";

const labels: Record<keyof SocialLinks, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  x: "X",
  youtube: "YouTube",
};

export function FollowUs({ social }: { social: SocialLinks }) {
  const links = (Object.keys(labels) as (keyof SocialLinks)[])
    .map((key) => ({ key, href: social[key] }))
    .filter((item): item is { key: keyof SocialLinks; href: string } => Boolean(item.href));

  return (
    <section className="pb-4">
      <Container>
        <h2 className="font-display text-2xl font-bold">Follow us</h2>
        {links.length === 0 ? (
          <p className="mt-3 text-muted">TODO: social links not published on the current site.</p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {links.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold shadow-[var(--shadow-card)]"
                >
                  {labels[item.key]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
