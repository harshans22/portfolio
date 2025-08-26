// MatrixGrid.jsx
import { useCallback, useEffect, useState } from 'react';

const MatrixGrid = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080
  });

  // Grid configuration
  const GRID_SIZE = 80; // Increased size to reduce number of cells
  const HIGHLIGHT_RADIUS = 300; // Reduced radius for better performance
  const BASE_OPACITY = 0; // Base grid opacity (invisible outside radius)
  const MAX_HIGHLIGHT_OPACITY = 0.6; // Reduced for better performance

  // Update mouse position
  const handleMouseMove = useCallback((e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  // Update window size on resize
  const handleResize = useCallback(() => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [handleMouseMove, handleResize]);

  // Calculate grid dimensions
  const cols = Math.ceil(windowSize.width / GRID_SIZE) + 2;
  const rows = Math.ceil(windowSize.height / GRID_SIZE) + 2;

  // Generate grid cells
  const gridCells = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * GRID_SIZE;
      const y = row * GRID_SIZE;
      
      // Calculate distance from mouse
      const centerX = x + GRID_SIZE / 2;
      const centerY = y + GRID_SIZE / 2;
      const distance = Math.sqrt(
        Math.pow(mousePos.x - centerX, 2) + Math.pow(mousePos.y - centerY, 2)
      );
      
      // Calculate opacity and 3D effect based on distance
      let opacity = 0; // Default to invisible
      let elevation = 0; // 3D elevation effect
      let shadowIntensity = 0;
      if (distance < HIGHLIGHT_RADIUS) {
        const intensity = 1 - (distance / HIGHLIGHT_RADIUS);
        opacity = MAX_HIGHLIGHT_OPACITY * Math.pow(intensity, 1.5);
        elevation = intensity * 15; // Reduced elevation for better performance
        shadowIntensity = intensity * 0.6;
      }

      gridCells.push(
        <div
          key={`${row}-${col}`}
          className="grid-cell"
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: GRID_SIZE,
            height: GRID_SIZE,
            background: `rgba(255, 255, 255, ${opacity * 0.1})`, // Simplified background
            border: `1px solid rgba(255, 255, 255, ${opacity * 0.4})`,
            borderTop: `1px solid rgba(255, 255, 255, ${opacity * 0.6})`,
            borderLeft: `1px solid rgba(255, 255, 255, ${opacity * 0.5})`,
            transform: `translateY(-${elevation}px)`, // Simple Y translation for proper 3D look
            boxShadow: `
              0 ${elevation}px ${elevation * 2}px rgba(0, 0, 0, ${shadowIntensity}),
              inset 0 1px 0 rgba(255, 255, 255, ${opacity * 0.3})
            `,
            transition: 'transform 0.2s ease-out, box-shadow 0.2s ease-out, border-color 0.2s ease-out',
            pointerEvents: 'none',
            display: opacity > 0 ? 'block' : 'none',
            willChange: 'transform' // Optimize for animations
          }}
        />
      );
    }
  }

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        zIndex: -1,
        background: '#0a0a0a'
      }}
    >
      {gridCells}
    </div>
  );
};

export default MatrixGrid;
