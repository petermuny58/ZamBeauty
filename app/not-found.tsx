import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Page not found",
  description: "That page is not on the ZamBeauty One Stop Shop website.",
};

export default function NotFound() {
  return (
    <Container className="py-20">
      <p className="text-sm font-bold tracking-wide text-secondary uppercase">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold">We cannot find that page</h1>
      <p className="mt-3 max-w-xl text-muted">The link may be old, or the page has not been added yet.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href="/">Home</Button>
        <Button href="/stores" variant="secondary">
          Stores
        </Button>
        <Button href="/contact" variant="ghost">
          Contact
        </Button>
      </div>
    </Container>
  );
}
