import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import VideoBackground from '@/components/VideoBackground';
import StaggeredHeadline from '@/components/StaggeredHeadline';

interface HeroSectionProps {
  caption: string;
  headline: string;
  subhead: string;
  ctaText: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  videoSrc: string;
  posterSrc?: string;
}

export default function HeroSection({
  caption,
  headline,
  subhead,
  ctaText,
  ctaHref = '#collection',
  secondaryCtaText = 'Next Theme',
  secondaryCtaHref = '/',
  videoSrc,
  posterSrc,
}: HeroSectionProps) {
  const captionRef = useRef<HTMLParagraphElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 });

    tl.fromTo(
      captionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
      .fromTo(
        subheadRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      <VideoBackground
        src={videoSrc}
        posterSrc={posterSrc}
        parallax
        overlay
        overlayColor="linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.12) 100%)"
      />

      <div className="relative z-10 flex min-h-screen items-center px-6 pb-20 pt-28 md:px-16 lg:px-24">
        <div className="max-w-[720px]">
          <p
            ref={captionRef}
            className="caption-text mb-6 opacity-0"
          >
            {caption}
          </p>

          <StaggeredHeadline
            text={headline}
            as="h1"
            className="font-display text-6xl md:text-8xl lg:text-9xl uppercase text-[#d1cfb9] leading-[1.05] max-w-[900px] mb-8"
            delay={0.2}
          />

          <p
            ref={subheadRef}
            className="font-body text-[1rem] md:text-[1.125rem] font-light text-[#a7a37d] max-w-[480px] leading-[1.7] mb-10 opacity-0"
          >
            {subhead}
          </p>

          <div
            ref={ctaRef}
            className="hero-actions flex flex-wrap gap-3 opacity-0"
          >
            <a href={ctaHref} className="btn-filled">
              {ctaText}
            </a>
            <a href={secondaryCtaHref} className="btn-outlined">
              {secondaryCtaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
