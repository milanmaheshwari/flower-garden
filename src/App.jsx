import React, { useState, useCallback, useRef, useEffect } from 'react';
import Flower from './Flower';
import './App.css';

const MAX_FLOWERS = 50;

const App = () => {
  const [flowers, setFlowers] = useState([]);
  const [ripples, setRipples] = useState([]);
  const [bouquetFlowers, setBouquetFlowers] = useState([]);
  const [isFormingBouquet, setIsFormingBouquet] = useState(false);
  const [bouquetProgress, setBouquetProgress] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const svgRef = useRef(null);
  const [svgSize, setSvgSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const updateSize = () => {
      setSvgSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Trigger bouquet formation when max flowers reached
  useEffect(() => {
    if (flowers.length === MAX_FLOWERS && !isFormingBouquet) {
      setIsFormingBouquet(true);
      
      // Calculate bouquet positions - flowers clustered lower on screen
      const centerX = svgSize.width / 2;
      const centerY = svgSize.height * 0.65; // Position lower (65% down the screen)
      
      const newBouquetFlowers = flowers.map((flower, index) => {
        // Calculate original stem length using the same seed-based method as Flower component
        const seed = flower.id.toString().split('.').join('');
        let seedValue = parseInt(seed.slice(-9)) || 0;
        const random = () => {
          seedValue = (seedValue * 9301 + 49297) % 233280;
          return seedValue / 233280;
        };
        const originalStemLength = 200 + random() * 300; // 200-500px (same as Flower component)
        
        // Distribute flowers in a circular/spiral pattern around center
        const angle = (index / MAX_FLOWERS) * Math.PI * 2;
        const radius = (index % 3) * 25 + (index % 7) * 15; // Vary radius for depth
        const bouquetX = centerX + Math.cos(angle) * radius;
        const bouquetY = centerY - 60 + Math.sin(angle) * radius * 0.4; // Position around lower center
        
        // Slightly longer stems for final bouquet (100-140px instead of 60-100px)
        const bouquetStemLength = 100 + (index % 5) * 10; // 100-140px for final bouquet
        
        return {
          ...flower,
          originalX: flower.x, // Store original position
          originalY: flower.y,
          originalStemLength, // Store original stem length
          bouquetX,
          bouquetY,
          bouquetRotation: (index % 5) * 12 - 24, // Slight rotation variation
          bouquetScale: 1.15 + (index % 3) * 0.08, // Slightly larger
          bouquetStemLength, // Final stem length for bouquet
        };
      });
      
      setBouquetFlowers(newBouquetFlowers);
      
      // Animate bouquet formation
      const startTime = Date.now();
      const duration = 1200; // 1.2 seconds
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        setBouquetProgress(progress);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Show message after bouquet animation completes
          setTimeout(() => {
            setShowMessage(true);
          }, 300);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [flowers.length, isFormingBouquet, svgSize]);

  const handleClick = useCallback((e) => {
    if (flowers.length >= MAX_FLOWERS) {
      return; // Don't add more flowers if we've reached the max
    }

    // Distribute flowers across the lower two-thirds of the screen
    // Create a natural field-like arrangement
    const seed = flowers.length;
    const random = () => {
      // Use seed for consistent but varied positioning
      return ((seed * 9301 + 49297) % 1000) / 1000;
    };
    
    // X position: spread across most of the width with some margin
    const marginX = svgSize.width * 0.1;
    const x = marginX + (random() * (svgSize.width - marginX * 2));
    
    // Y position: bottom area, with some variation for natural look
    // Stems originate from bottom, so y is the bottom position
    // Create depth by varying the bottom position slightly
    const y = svgSize.height - 20 - (random() * 40); // Variation in bottom position for depth

    // Add ripple effect at click position
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const rippleId = Date.now();
    setRipples((prev) => [...prev, { id: rippleId, x: clickX, y: clickY }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 400);

    const newFlower = {
      id: Date.now() + Math.random(),
      x,
      y,
    };

    setFlowers((prev) => [...prev, newFlower]);
  }, [flowers.length, svgSize]);

  return (
    <div className="app" onClick={handleClick}>
      <svg
        ref={svgRef}
        className={`flower-canvas ${showMessage ? 'bouquet-complete' : ''}`}
        width={svgSize.width}
        height={svgSize.height}
        viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
      >
        <defs>
          {/* Glow filter for ethereal flower effect */}
          <filter id="flowerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          {/* Enhanced glow for bouquet */}
          <filter id="bouquetGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <style>{`
            @keyframes flowerAppear {
              0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
              }
              50% {
                transform: scale(1.1) rotate(180deg);
              }
              100% {
                opacity: 1;
                transform: scale(1) rotate(360deg);
              }
            }
            
            @keyframes bouquetPulse {
              0%, 100% {
                filter: brightness(1);
              }
              50% {
                filter: brightness(1.2);
              }
            }
            
            .flower {
              transform-origin: center;
              transition: transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .bouquet-complete .bouquet-flower {
              animation: bouquetPulse 3s ease-in-out infinite;
            }
          `}</style>
        </defs>
        {isFormingBouquet
          ? bouquetFlowers.map((flower) => {
              // Interpolate between original and bouquet position
              const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
              const progress = easeOutCubic(bouquetProgress);
              
              const currentX = flower.originalX + (flower.bouquetX - flower.originalX) * progress;
              const currentY = flower.originalY + (flower.bouquetY - flower.originalY) * progress;
              const currentRotation = flower.bouquetRotation * progress;
              const currentScale = 1 + (flower.bouquetScale - 1) * progress;
              // Interpolate stem length from original to bouquet length during animation
              const currentStemLength = flower.originalStemLength + (flower.bouquetStemLength - flower.originalStemLength) * progress;
              
              return (
                <Flower
                  key={flower.id}
                  x={currentX}
                  y={currentY}
                  id={flower.id}
                  rotation={currentRotation}
                  scale={currentScale}
                  isBouquet={true}
                  stemLength={currentStemLength}
                />
              );
            })
          : flowers.map((flower) => (
              <Flower key={flower.id} x={flower.x} y={flower.y} id={flower.id} />
            ))}
        {ripples.map((ripple) => (
          <circle
            key={ripple.id}
            cx={ripple.x}
            cy={ripple.y}
            r="0"
            fill="none"
            stroke="#FF6B9D"
            strokeWidth="2"
            opacity="0.6"
            className="ripple"
          />
        ))}
      </svg>
      {flowers.length === 0 && (
        <div className="instruction-text">
          Click To Add Flowers
        </div>
      )}
      {flowers.length > 0 && !isFormingBouquet && (
        <div className="flower-count">
          {flowers.length} / {MAX_FLOWERS}
        </div>
      )}
      {showMessage && (
        <div className="message-container">
          <div className="message-text">I love you Ash!</div>
        </div>
      )}
    </div>
  );
};

export default App;
