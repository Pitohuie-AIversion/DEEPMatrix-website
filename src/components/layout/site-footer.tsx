import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <p>
          <strong>DEEPMATRIX</strong>
          <br />
          Intelligence Beneath the Surface.
        </p>
        <p>
          Capabilities and application concepts are clearly labeled where
          implementation evidence is not yet verified.
        </p>
        <Link className="text-link" href="/about">
          About DeepMatrix
        </Link>
      </div>
    </footer>
  );
}
