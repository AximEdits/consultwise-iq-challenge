
import React, { useEffect } from 'react';

type FloatingElement = {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  opacity: number;
  direction: number;
};

const FloatingElements: React.FC = () => {
  useEffect(() => {
    const elements: FloatingElement[] = [];
    const colors = ['#D6BCFA', '#9b87f5', '#6E59A5', '#9b87f540', '#D6BCFA30'];
    const container = document.querySelector('.floating-elements') as HTMLDivElement;
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;
    
    for (let i = 0; i < 15; i++) {
      const size = Math.random() * 60 + 20;
      elements.push({
        id: i,
        x: Math.random() * containerWidth,
        y: Math.random() * containerHeight,
        size,
        speed: Math.random() * 0.7 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.1,
        direction: Math.random() > 0.5 ? 1 : -1,
      });
      
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.id = `element-${i}`;
      container.appendChild(element);
    }
    
    function animate() {
      elements.forEach((el) => {
        el.y -= el.speed * el.direction;
        
        // Reset position when out of bounds
        if (el.y < -el.size) {
          el.y = containerHeight + el.size;
          el.x = Math.random() * containerWidth;
        } else if (el.y > containerHeight + el.size) {
          el.y = -el.size;
          el.x = Math.random() * containerWidth;
        }
        
        const element = document.getElementById(`element-${el.id}`);
        if (element) {
          element.style.left = `${el.x}px`;
          element.style.top = `${el.y}px`;
          element.style.width = `${el.size}px`;
          element.style.height = `${el.size}px`;
          element.style.backgroundColor = el.color;
          element.style.opacity = el.opacity.toString();
          element.style.borderRadius = Math.random() > 0.5 ? '50%' : '30%';
        }
      });
      
      requestAnimationFrame(animate);
    }
    
    animate();
    
    // Cursor effect
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);
    
    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorOutline);
    
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      
      // Position cursor elements with a slight delay
      cursorDot.style.left = `${clientX}px`;
      cursorDot.style.top = `${clientY}px`;
      
      setTimeout(() => {
        cursorOutline.style.left = `${clientX}px`;
        cursorOutline.style.top = `${clientY}px`;
      }, 100);
    });
    
    // Cleanup function
    return () => {
      document.removeEventListener('mousemove', () => {});
      if (cursorDot && cursorDot.parentNode) {
        document.body.removeChild(cursorDot);
      }
      if (cursorOutline && cursorOutline.parentNode) {
        document.body.removeChild(cursorOutline);
      }
      
      while (container && container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);
  
  return (
    <>
      <div className="floating-elements fixed inset-0 pointer-events-none z-0"></div>
      <style>
        {`
        /* Floating elements styles */
        .floating-element {
          position: absolute;
          background-color: #D6BCFA;
          border-radius: 50%;
          filter: blur(3px);
          pointer-events: none;
          z-index: 0;
          transition: transform 0.3s ease;
        }
        
        /* Cursor effects */
        .cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background-color: #6E59A5;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9999;
          transition: opacity 0.2s;
        }
        
        .cursor-outline {
          position: fixed;
          width: 40px;
          height: 40px;
          border: 2px solid #9b87f5;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9998;
          transition: width 0.2s, height 0.2s, opacity 0.2s;
        }
        
        a:hover ~ .cursor-dot,
        button:hover ~ .cursor-dot {
          transform: translate(-50%, -50%) scale(1.5);
          opacity: 0.5;
        }
        
        a:hover ~ .cursor-outline,
        button:hover ~ .cursor-outline {
          width: 60px;
          height: 60px;
          opacity: 0.5;
        }
        
        @media (max-width: 768px) {
          .cursor-dot, .cursor-outline {
            display: none;
          }
        }
        `}
      </style>
    </>
  );
};

export default FloatingElements;
