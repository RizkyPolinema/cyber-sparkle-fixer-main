import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -10% 0px',
    triggerOnce = true
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
};

export const ScrollAnimatedSection = ({ 
  children, 
  className = "",
  animation = "slide-up",
  delay = 0,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  animation?: "slide-up" | "slide-down" | "slide-left" | "slide-right" | "fade-in" | "scale-in";
  delay?: number;
  [key: string]: any;
}) => {
  const { ref, isVisible } = useScrollAnimation();

  const getAnimationClasses = () => {
    const baseClasses = "transition-all duration-700 ease-out";
    
    if (isVisible) {
      return `${baseClasses} opacity-100 transform translate-x-0 translate-y-0 scale-100`;
    }

    switch (animation) {
      case "slide-up":
        return `${baseClasses} opacity-0 transform translate-y-8`;
      case "slide-down":
        return `${baseClasses} opacity-0 transform -translate-y-8`;
      case "slide-left":
        return `${baseClasses} opacity-0 transform translate-x-8`;
      case "slide-right":
        return `${baseClasses} opacity-0 transform -translate-x-8`;
      case "fade-in":
        return `${baseClasses} opacity-0`;
      case "scale-in":
        return `${baseClasses} opacity-0 transform scale-95`;
      default:
        return `${baseClasses} opacity-0 transform translate-y-8`;
    }
  };

  return (
    <div
      ref={ref}
      className={`${getAnimationClasses()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
};