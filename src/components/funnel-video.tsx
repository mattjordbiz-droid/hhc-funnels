"use client";

import { useEffect, useRef, useState } from "react";

const MEDIA = "https://hhc-media.vercel.app";

export function FunnelVideo({
  slug,
  label,
  lazy = false,
}: {
  slug: string;
  label: string;
  lazy?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [wide, setWide] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(!lazy);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const apply = () => setWide(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!lazy) return;
    const node = frame.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [lazy]);

  const ratio = wide ? "4x5" : "9x16";
  const poster = `${MEDIA}/videos/posters/${slug}-${ratio}.jpg`;
  const src = wide !== null && visible ? `${MEDIA}/videos/${slug}-${ratio}.mp4` : "";

  useEffect(() => {
    const node = video.current;
    if (!node || !src) return;
    if (node.getAttribute("src") === src) return;
    node.src = src;
    node.load();
    void node.play().catch(() => undefined);
  }, [src]);

  useEffect(() => {
    if (video.current) video.current.muted = muted;
  }, [muted, src]);

  return (
    <div ref={frame} className="relative aspect-[9/16] w-full overflow-hidden rounded-media bg-sage-deep md:aspect-[4/5]">
      <video
        ref={video}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
      />
      <button
        type="button"
        className="absolute bottom-3 right-3 rounded-button bg-ink/75 px-3 py-1.5 text-xs font-medium text-cream"
        aria-pressed={!muted}
        onClick={() => setMuted((current) => !current)}
      >
        {muted ? "Tap for sound" : "Mute"}
      </button>
    </div>
  );
}
