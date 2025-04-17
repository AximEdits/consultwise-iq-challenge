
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
    // Updated color palette to match #0092a9 and blue hues
    const colors = ['#0092a980', '#007a9180', '#00a9c980', '#0082a980', '#006a9080']; 
    const container = document.querySelector('.floating-elements') as HTMLDivElement;
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;
    
    // Reduce the number of elements for better performance and stability
    for (let i = 0; i < 12; i++) {
      const size = Math.random() * 50 + 20; // Slightly smaller elements
      elements.push({
        id: i,
        x: Math.random() * containerWidth,
        y: Math.random() * containerHeight,
        size,
        speed: Math.random() * 0.4 + 0.1, // Slower speed for stability
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.4 + 0.1, // Slightly lower opacity
        direction: Math.random() > 0.5 ? 1 : -1,
      });
      
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.id = `element-${i}`;
      container.appendChild(element);
    }
    
    function animate() {
      elements.forEach((el) => {
        // Slower movement for more stability
        el.y -= el.speed * el.direction * 0.5;
        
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
          // Use more abstract shapes
          element.style.borderRadius = Math.random() > 0.3 ? '50%' : '30%';
          // Add transition for smoother movement
          element.style.transition = 'top 1s linear, left 1s linear';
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
          border-radius: 50%;
          filter: blur(5px);
          pointer-events: none;
          z-index: 0;
          transform-origin: center center;
        }
        
        /* Cursor effects */
        .cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background-color: #0092a9;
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
          border: 2px solid #0092a9;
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
