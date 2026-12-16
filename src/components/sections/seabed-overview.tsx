"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SeabedCopy } from "@/data/home";

const artwork = "/images/seabed-layout.webp";

export function SeabedOverview({ copy }: { copy: SeabedCopy }) {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!active || !canvas.current || !image.current) return;
    const surface = canvas.current;
    const poster = image.current;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const fallback = () => {
      if (cancelled) return;
      setActive(false);
      setNotice(copy.fallback);
    };
    surface.addEventListener("webglcontextlost", fallback);
    Promise.all([import("./seabed-perspective"), poster.decode()])
      .then(([{ mountPerspective }]) => {
        if (cancelled) return;
        dispose = mountPerspective(surface, poster);
        surface.style.visibility = "visible";
        if (document.activeElement === toggle.current) surface.focus({ preventScroll: true });
      })
      .catch(fallback);
    return () => {
      cancelled = true;
      surface.removeEventListener("webglcontextlost", fallback);
      dispose?.();
    };
  }, [active, copy.fallback]);

  return (
    <figure className="seabed-overview">
      <div className="seabed-overview__art">
        <Image ref={image} src={artwork} alt={copy.alt} width={1380} height={768} sizes="(max-width: 900px) 100vw, 50vw" preload />
        {active && <canvas ref={canvas} tabIndex={0} aria-label={copy.view} aria-describedby="seabed-instructions" />}
      </div>
      <figcaption>
        <span className="eyebrow">{copy.eyebrow}</span>
        <h2>{copy.heading}</h2>
        <p id="seabed-instructions" aria-live="polite">{notice || (active ? copy.instructions : copy.caption)}</p>
        <div className="seabed-overview__tools">
          <button type="button" ref={toggle} aria-pressed={active} onClick={() => { setNotice(""); setActive(!active); }}>{copy.toggle}</button>
          <a className="text-link" href={artwork}>{copy.full}</a>
        </div>
      </figcaption>
    </figure>
  );
}
