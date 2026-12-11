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
          P1 foundation · Static concepts are labeled; unverified capabilities
          are not presented as implemented.
        </p>
        <Link className="text-link" href="/about">
          About DeepMatrix
        </Link>
      </div>
    </footer>
  );
}
