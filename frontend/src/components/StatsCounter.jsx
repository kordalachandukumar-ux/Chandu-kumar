import React, { useState, useEffect, useRef } from 'react';

export default function StatsCounter({ target, suffix = '', label }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000; // 2 seconds
          const stepTime = Math.max(Math.floor(duration / target), 30);
          
          const timer = setInterval(() => {
            start += Math.ceil(target / (duration / stepTime));
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, stepTime);
          
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-4">
      <div className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium text-center">
        {label}
      </div>
    </div>
  );
}
