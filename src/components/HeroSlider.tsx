import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Phone, MessageSquare } from 'lucide-react';
import '../styles/HeroSlider.css';

interface HeroSlide {
  id: string;
  label: string;
  heading: string;
  description: string;
  whatsappLabel: string;
  image: string;
  imageAlt: string;
}

const CALL_HREF = 'tel:+916304935877';
const WHATSAPP_HREF = 'https://wa.me/916304935877';
const AUTOPLAY_MS = 5500;
const SWIPE_THRESHOLD = 45;

const slides: HeroSlide[] = [
  {
    id: 'omni',
    label: 'Our Ambulance Services',
    heading: 'Reliable Omni Ambulance Service in Nellore',
    description:
      'Enquire about Omni ambulance transportation for local and outstation patient shifting. Contact our team to check vehicle availability.',
    whatsappLabel: 'WhatsApp Booking',
    image: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Representative ambulance vehicle parked on a road'
  },
  {
    id: 'eeco',
    label: 'Patient Transportation',
    heading: 'Eeco Ambulance Service in Nellore',
    description:
      'Contact our team for Eeco ambulance transportation enquiries and booking assistance. Share your pickup and destination details to check availability.',
    whatsappLabel: 'WhatsApp Booking',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Representative ambulance exterior waiting outside a hospital'
  },
  {
    id: 'force-tempo',
    label: 'Outstation Transportation',
    heading: 'Force Tempo Ambulance Service',
    description:
      'Discuss your long-distance patient transportation requirements and enquire about Force Tempo ambulance availability.',
    whatsappLabel: 'WhatsApp Booking',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Medical support equipment being prepared for patient transport'
  },
  {
    id: 'freezer-box-ambulance',
    label: 'Dignified Transportation',
    heading: 'Freezer Box Ambulance Service in Nellore',
    description:
      'Enquire about respectful freezer box ambulance transportation arrangements in Nellore and for outstation journeys.',
    whatsappLabel: 'WhatsApp Booking',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Representative ambulance interior prepared for dignified transport'
  },
  {
    id: 'freezer-box-services',
    label: 'Freezer Box Assistance',
    heading: 'Freezer Box Services in Nellore',
    description:
      'Contact Venkat Ambulance Service to discuss your freezer box requirements and available service arrangements.',
    whatsappLabel: 'WhatsApp Enquiry',
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Medical support setting representing freezer box service arrangements'
  }
];

export const HeroSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((index) => (index + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  }, []);

  // Respect the visitor's reduced-motion preference: no autoplay, no animation.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Autoplay, paused while the pointer rests on the slider or the tab is hidden.
  useEffect(() => {
    if (reducedMotion || hoverPaused || tabHidden) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoverPaused, tabHidden, next]);

  useEffect(() => {
    const onVisibilityChange = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') setHoverPaused(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') setHoverPaused(false);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) next();
    else prev();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prev();
    }
  };

  return (
    <section
      className="hero-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Venkat Ambulance Service highlights"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const HeadingTag: 'h1' | 'h2' = index === 0 ? 'h1' : 'h2';

        return (
          <article
            key={slide.id}
            className={isActive ? 'hero-slide is-active' : 'hero-slide'}
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1} of ${slides.length}`}
            aria-hidden={!isActive}
          >
            <div className="hero-slide__media">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
            <div className="hero-slide__overlay" aria-hidden="true" />

            <div className="hero-slide__inner">
              <div className="hero-slide__content">
                <span className="hero-slide__label">{slide.label}</span>
                <HeadingTag className="hero-slide__heading">{slide.heading}</HeadingTag>
                <p className="hero-slide__text">{slide.description}</p>

                <div className="hero-slide__actions">
                  <a className="hero-btn hero-btn--call" href={CALL_HREF} tabIndex={isActive ? 0 : -1}>
                    <Phone className="hero-btn__icon" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    className="hero-btn hero-btn--whatsapp"
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                  >
                    <MessageSquare className="hero-btn__icon" aria-hidden="true" />
                    <span>{slide.whatsappLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}

      <div className="hero-badge">
        <Clock className="hero-badge__icon" aria-hidden="true" />
        <div className="hero-badge__text">
          <span className="hero-badge__label">24/7 Booking Assistance</span>
          <a className="hero-badge__phone" href={CALL_HREF}>6304935877</a>
        </div>
      </div>

      <button type="button" className="hero-arrow hero-arrow--prev" onClick={prev} aria-label="Previous slide">
        <ChevronLeft aria-hidden="true" />
      </button>
      <button type="button" className="hero-arrow hero-arrow--next" onClick={next} aria-label="Next slide">
        <ChevronRight aria-hidden="true" />
      </button>

      <div className="hero-dots" role="tablist" aria-label="Choose a slide">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show slide ${index + 1}: ${slide.heading}`}
            className={index === activeIndex ? 'hero-dot is-active' : 'hero-dot'}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
};
