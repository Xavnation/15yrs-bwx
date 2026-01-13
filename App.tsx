import React, { useRef, useEffect, useState } from 'react';
import Hero from './components/Hero';
import { PartyDetails } from './types';

// Configuration for the party
const partyDetails: PartyDetails = {
  hostName: "Sofia e Mateus",
  age: 15,
  date: "21 de Março, 2026",
  time: "19:00",
  location: "Empire Rooftop",
  address: "Manhattan, New York"
};

const App: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Section Refs
  const heroSectionRef = useRef<HTMLElement>(null);
  const infoSectionRef = useRef<HTMLElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  
  const [activeSlide, setActiveSlide] = useState(0);

  // Enable vertical mouse wheel to scroll horizontally
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (evt: WheelEvent) => {
      if (evt.deltaY !== 0) {
        evt.preventDefault();
        container.scrollLeft += evt.deltaY;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  // Handle Intersection (Slide Detection & Video Autoplay)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === heroSectionRef.current) setActiveSlide(0);
            if (entry.target === infoSectionRef.current) setActiveSlide(1);
            if (entry.target === videoSectionRef.current) setActiveSlide(2);
          }

          // Handle Video Playback specifically based on visibility of the video section
          if (entry.target === videoSectionRef.current) {
            if (entry.isIntersecting) {
              if (videoRef.current) {
                videoRef.current.currentTime = 0;
                const playPromise = videoRef.current.play();
                if (playPromise !== undefined) {
                  playPromise.catch(() => {
                    console.log("Autoplay blocked, trying muted.");
                    if (videoRef.current) {
                      videoRef.current.muted = true;
                      videoRef.current.play();
                    }
                  });
                }
              }
            } else {
              if (videoRef.current) {
                videoRef.current.pause();
              }
            }
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    if (heroSectionRef.current) observer.observe(heroSectionRef.current);
    if (infoSectionRef.current) observer.observe(infoSectionRef.current);
    if (videoSectionRef.current) observer.observe(videoSectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Helper for micro-interaction classes
  const getSlideClasses = (index: number) => {
    const isActive = activeSlide === index;
    return `w-full h-full transition-all duration-1000 ease-out transform ${
      isActive ? 'scale-100 opacity-100 blur-0' : 'scale-95 opacity-60 blur-sm'
    }`;
  };

  return (
    <div className="relative w-screen h-screen bg-black">
      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes organic-alpha {
          0% { opacity: 1; }
          25% { opacity: 0.5; }
          50% { opacity: 0.9; }
          75% { opacity: 0.4; }
          100% { opacity: 1; }
        }

        @keyframes subtle-breath {
          0% { transform: scale(1); filter: brightness(1) saturate(1); }
          50% { transform: scale(1.05); filter: brightness(1.1) saturate(1.1); }
          100% { transform: scale(1); filter: brightness(1) saturate(1); }
        }

        .animate-organic-alpha {
          animation: organic-alpha 4s ease-in-out infinite;
        }

        .animate-subtle-breath {
          animation: subtle-breath 10s ease-in-out infinite;
          will-change: transform, filter;
        }
      `}</style>
      
      {/* Global Logo Overlay - Visible only on the first slide */}
      <div 
        className={`fixed top-6 left-6 md:top-10 md:left-10 z-50 pointer-events-none transition-all duration-1000 ease-in-out ${
          activeSlide === 0 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 -translate-y-4 blur-sm'
        }`}
      >
        <img 
          src="https://cpftfmgnbtmtkrzdnagm.supabase.co/storage/v1/object/public/15%20ANOS%20VIDEO/SMlogo_gold.png" 
          alt="SM Logo" 
          className="w-16 md:w-24 drop-shadow-lg animate-organic-alpha"
        />
      </div>

      {/* Scroll Container */}
      <div 
        ref={scrollContainerRef}
        className="flex flex-row w-full h-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        
        {/* Slide 1: Hero Section */}
        <section ref={heroSectionRef} className="min-w-full w-screen h-screen snap-center relative overflow-hidden flex items-center justify-center bg-black">
          <div className={getSlideClasses(0)}>
            <Hero details={partyDetails} />
          </div>
        </section>

        {/* Slide 2: Info Image */}
        <section ref={infoSectionRef} className="min-w-full w-screen h-screen snap-center relative overflow-hidden flex items-center justify-center bg-black">
          <div className={`${getSlideClasses(1)} overflow-hidden`}>
            <img 
              src="https://cpftfmgnbtmtkrzdnagm.supabase.co/storage/v1/object/public/15%20ANOS%20VIDEO/tela2_v2_final.png" 
              alt="Party Details" 
              className="w-full h-full object-cover animate-subtle-breath"
            />
          </div>
        </section>

        {/* Slide 3: Full Screen Video */}
        <section 
          ref={videoSectionRef}
          className="min-w-full w-screen h-screen snap-center bg-black relative overflow-hidden flex items-center justify-center"
        >
          <div className={getSlideClasses(2)}>
            <video
              ref={videoRef}
              playsInline
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1514525253440-b393452e3383?q=80&w=2000&auto=format&fit=crop"
            >
              <source src="https://cpftfmgnbtmtkrzdnagm.supabase.co/storage/v1/object/public/15%20ANOS%20VIDEO/video_plane.mp4" type="video/mp4" />
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </section>
      </div>

      {/* Pagination Dots (Fixed Overlay) */}
      <div className="fixed bottom-8 left-0 w-full z-50 flex justify-center items-center gap-3 pointer-events-none">
        {[0, 1, 2].map((index) => (
          <div 
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-500 ease-out border border-white/40 shadow-sm ${
              activeSlide === index ? 'bg-white scale-150 opacity-100' : 'bg-transparent opacity-40 scale-100'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default App;