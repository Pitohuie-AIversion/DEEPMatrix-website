import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-shell not-found">
      <span className="eyebrow">Page not found</span>
      <h1>This page is outside the current capability map.</h1>
      <p>Check the address or return to the DeepMatrix overview.</p>
      <Link className="button-link mt-6" href="/">
        Back to overview
      </Link>
    </div>
  );
}
