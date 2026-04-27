import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VideoBackgroundProps {
  src: string;
  posterSrc?: string;
  className?: string;
  parallax?: boolean;
  overlay?: boolean;
  overlayColor?: string;
}

export default function VideoBackground({
  src,
  posterSrc,
  className = '',
  parallax = false,
  overlay = false,
  overlayColor = 'rgba(0,0,0,0.4)',
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setSource(undefined);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      mozConnection?: { saveData?: boolean };
      webkitConnection?: { saveData?: boolean };
    };
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;

    if (motionQuery.matches || connection?.saveData) return;

    const frame = window.requestAnimationFrame(() => setSource(src));
    return () => window.cancelAnimationFrame(frame);
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setLoaded(true);
    };
    const handleError = () => {
      setLoaded(false);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);
    if (video.readyState >= 3) setLoaded(true);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, [source]);

  useEffect(() => {
    if (!parallax || !containerRef.current || !videoRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const video = videoRef.current;
    gsap.set(video, { scale: 1.05, y: '5%' });

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.set(video, {
          scale: 1.05 - progress * 0.05,
          y: `${5 - progress * 10}%`,
        });
      },
    });

    return () => trigger.kill();
  }, [parallax]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={source}
        autoPlay={Boolean(source)}
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterSrc}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#3e3d3a] bg-cover bg-center"
          style={posterSrc ? { backgroundImage: `url(${posterSrc})` } : undefined}
        />
      )}
      {overlay && (
        <div
          className="absolute inset-0"
          style={{ background: overlayColor }}
        />
      )}
    </div>
  );
}
