import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-shell not-found">
      <span className="eyebrow">Page not found</span>
      <h1>This page is outside the current capability map.</h1>
      <p>Check the address or return to the DeepMatrix overview.</p>
      <Button
        className="mt-6 min-h-11 rounded-xl px-5 hover:bg-[var(--brand-blue-hover)]"
        nativeButton={false}
        render={<Link href="/" />}
        size="lg"
      >
        Back to overview
      </Button>
    </div>
  );
}
