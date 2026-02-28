
import React, { useEffect, useRef, useState, MouseEvent } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Explorations from './components/Explorations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/ui/Cursor';
import ProjectDetailPage from './components/ProjectDetailPage';

export interface NavigationProps {
  navigate: (path: string) => void;
}

type LogoOverlayState = 'hidden' | 'opening' | 'visible' | 'closing';

const App: React.FC = () => {
  const [route, setRoute] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [logoOverlayState, setLogoOverlayState] = useState<LogoOverlayState>('hidden');

  useEffect(() => {
    const checkForTouch = () => {
      return ( 'ontouchstart' in window ) || ( navigator.maxTouchPoints > 0 );
    };
    setIsTouchDevice(checkForTouch());
  }, []);
  
  useEffect(() => {
    const preloader = document.getElementById('preloader');
    const root = document.getElementById('root');

    if (preloader && root) {
      setTimeout(() => {
          root.classList.add('loaded');
          preloader.classList.add('hidden');
          preloader.addEventListener('transitionend', () => {
              try {
                if (preloader.parentNode) {
                  preloader.parentNode.removeChild(preloader);
                }
              } catch (e) { console.error("Error removing preloader:", e); }
          }, { once: true });
      }, 200);
    }
  }, []);

  const isOverlayActive = logoOverlayState !== 'hidden' && logoOverlayState !== 'closing';

  useEffect(() => {
    if (isOverlayActive) {
        document.body.classList.add('body-no-scroll');
    } else {
        document.body.classList.remove('body-no-scroll');
    }
    return () => {
        document.body.classList.remove('body-no-scroll');
    };
  }, [isOverlayActive]);


  const navigate = (path: string) => {
    window.scrollTo(0, 0);
    setRoute(path);
  };

  const handleOpenLogo = () => {
    setLogoOverlayState('opening');
    setTimeout(() => setLogoOverlayState('visible'), 10); // Small delay to ensure CSS transition triggers
  };

  const handleCloseLogo = () => {
    setLogoOverlayState('closing');
  };

  const MainPortfolio: React.FC = () => {
    const [activeSection, setActiveSection] = useState<string>('home');
    const sectionsRef = useRef<Record<string, HTMLElement | null>>({});

    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-40% 0px -60% 0px' }
      );

      const sections = ['home', 'principle', 'constructs', 'explorations', 'contact'];
      const observedElements: HTMLElement[] = [];
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          sectionsRef.current[id] = element;
          observer.observe(element);
          observedElements.push(element);
        }
      });

      return () => {
        observedElements.forEach((element) => {
          observer.unobserve(element);
        });
      };
    }, []);
    
    return (
      <>
        <Header activeSection={activeSection} onLogoClick={handleOpenLogo} />
        <main className="relative z-10 w-full">
          <Hero />
          <About />
          <Projects navigate={navigate} />
          <Explorations navigate={navigate} />
          <Contact />
        </main>
        <Footer />
      </>
    );
  };
  
  const renderContent = () => {
    if (route.startsWith('/project/')) {
      const slug = route.split('/').pop() || '';
      return <ProjectDetailPage slug={slug} navigate={navigate} />;
    }
    return <MainPortfolio />;
  };

  const LogoOverlay: React.FC = () => {
    const [glowStyle, setGlowStyle] = useState({});
    const overlayRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
      const handleAnimationEnd = (e: AnimationEvent) => {
        if (e.animationName === 'fade-out' && overlayRef.current === e.target) {
          setLogoOverlayState('hidden');
        }
      };
      
      const el = overlayRef.current;
      el?.addEventListener('animationend', handleAnimationEnd);
      return () => el?.removeEventListener('animationend', handleAnimationEnd);
    }, []);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setGlowStyle({
            background: `radial-gradient(circle at ${x}px ${y}px, rgba(var(--accent-rgb), 0.35) 0%, transparent 20%)`,
            opacity: 1,
        });
    };

    const handleMouseLeave = () => {
        setGlowStyle({ opacity: 0 });
    };
    
    const isVisible = logoOverlayState !== 'hidden';
    if (!isVisible) return null;

    return (
        <div
            ref={overlayRef}
            className={`logo-overlay ${logoOverlayState}`}
            onClick={handleCloseLogo}
            aria-hidden={!isOverlayActive}
            role="dialog"
            aria-modal="true"
        >
            <div className="hud-corner top-left"></div>
            <div className="hud-corner top-right"></div>
            <div className="hud-corner bottom-left"></div>
            <div className="hud-corner bottom-right"></div>

            <button
                className="logo-overlay-close-btn"
                aria-label="Close logo view"
                onClick={handleCloseLogo}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <div 
                className="logo-overlay-content" 
                onClick={(e) => e.stopPropagation()}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <div className="logo-interactive-glow" style={glowStyle} />
                <svg className="sol-overlay-svg" aria-label="Seed of Life AI Core Animation" role="img" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <g>
                        {[...Array(7)].map((_, i) => (
                          <g key={i}>
                            <circle 
                              className="sol-circle"
                              style={{ '--i': i } as React.CSSProperties}
                              cx={i === 0 ? 50 : 50 + 24 * Math.cos(i * Math.PI / 3)} 
                              cy={i === 0 ? 50 : 50 + 24 * Math.sin(i * Math.PI / 3)} 
                              r="24" 
                            />
                            <circle
                              className="sol-interference-pattern"
                              style={{ '--i': i } as React.CSSProperties}
                              cx={i === 0 ? 50 : 50 + 24 * Math.cos(i * Math.PI / 3)}
                              cy={i === 0 ? 50 : 50 + 24 * Math.sin(i * Math.PI / 3)}
                              r="24"
                            />
                          </g>
                        ))}
                    </g>
                </svg>
            </div>
        </div>
    );
  };


  return (
    <div className="bg-transparent text-[#A9B3C1] min-h-screen overflow-x-hidden antialiased">
      {!isTouchDevice && <Cursor />}
      {renderContent()}
      <LogoOverlay />
    </div>
  );
};

export default App;
