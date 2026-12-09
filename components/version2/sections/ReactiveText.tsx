"use client";

import { useEffect, useRef } from "react";
import "./ReactiveText.css";

interface ReactiveTextProps {
  children: string;
  className?: string;
  /** Strength of the displacement effect (0-1). Default: 0.5 */
  strength?: number;
  /** Distance at which cursor starts affecting text (px). Default: 150 */
  radius?: number;
}

/**
 * Text that responds to cursor proximity with subtle character-level displacement.
 * Each character moves independently based on its distance from the cursor.
 * Inspired by Burax's cursor-reactive "alive" text effect.
 */
export function ReactiveText({ 
  children, 
  className = "",
  strength = 0.5,
  radius = 150
}: ReactiveTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof children !== 'string') return;

    const letters = Array.from(container.querySelectorAll<HTMLSpanElement>('.reactive-letter'));
    if (letters.length === 0) return;

    let frame = 0;
    const targetTransforms = letters.map(() => ({ x: 0, y: 0, rotate: 0 }));
    const currentTransforms = letters.map(() => ({ x: 0, y: 0, rotate: 0 }));

    const handlePointerMove = (e: PointerEvent) => {
      letters.forEach((letter, index) => {
        const rect = letter.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const distance = Math.hypot(dx, dy);

        if (distance < radius) {
          // Calculate influence based on distance (closer = stronger)
          const influence = (1 - distance / radius) * strength;
          
          // Displacement: letter moves away from cursor
          const angle = Math.atan2(dy, dx);
          targetTransforms[index].x = -Math.cos(angle) * influence * 12;
          targetTransforms[index].y = -Math.sin(angle) * influence * 12;
          
          // Subtle rotation based on horizontal displacement
          targetTransforms[index].rotate = (dx / radius) * influence * 4;
        } else {
          // Return to rest position
          targetTransforms[index].x = 0;
          targetTransforms[index].y = 0;
          targetTransforms[index].rotate = 0;
        }
      });
    };

    const animate = () => {
      // Spring-like smooth interpolation
      const springStrength = 0.18;
      const damping = 0.75;
      
      letters.forEach((letter, index) => {
        const target = targetTransforms[index];
        const current = currentTransforms[index];
        
        current.x += (target.x - current.x) * springStrength;
        current.y += (target.y - current.y) * springStrength;
        current.rotate += (target.rotate - current.rotate) * springStrength;
        
        // Apply damping
        current.x *= damping;
        current.y *= damping;
        current.rotate *= damping;

        letter.style.transform = `translate(${current.x}px, ${current.y}px) rotate(${current.rotate}deg)`;
      });

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [children, strength, radius]);

  // Split text into individual characters
  const renderCharacters = () => {
    if (typeof children !== 'string') return children;
    
    return children.split('').map((char, index) => (
      <span 
        key={index} 
        className={`reactive-letter${char === ' ' ? ' space' : ''}`}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <span ref={containerRef} className={`reactive-text ${className}`}>
      {renderCharacters()}
    </span>
  );
}
