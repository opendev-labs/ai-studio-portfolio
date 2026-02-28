import { useEffect, RefObject } from 'react';

const useFadeIn = (ref: RefObject<HTMLElement>, delay: number = 0) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.style.opacity = '1';
          target.style.transform = 'translateY(0px)';
          target.style.willChange = 'auto'; // Reset after animation
          observer.unobserve(target);
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      // Set initial state for the animation
      currentRef.style.opacity = '0';
      currentRef.style.transform = 'translateY(30px)'; // Increased distance for a more noticeable effect
      
      // Define the transition properties for a slower, smoother animation
      currentRef.style.transitionProperty = 'opacity, transform';
      currentRef.style.transitionDuration = '1200ms'; // Increased duration
      currentRef.style.transitionTimingFunction = 'cubic-bezier(0.16, 1, 0.3, 1)'; // A smooth ease-out-quint curve
      currentRef.style.transitionDelay = `${delay}ms`;
      currentRef.style.willChange = 'transform, opacity'; // Optimize for animation
      
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, delay]);
};

export default useFadeIn;