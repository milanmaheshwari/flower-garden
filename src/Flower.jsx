import React, { useMemo } from 'react';

// Color variations for layered petals
// Each array contains [outer, middle, inner] colors
const FLOWER_COLOR_VARIATIONS = [
  ['#C8A8E9', '#FF6B9D', '#FF7F50'], // Purple, Pink, Coral
  ['#FFB3BA', '#FF6B9D', '#FFD700'], // Peach, Pink, Gold
  ['#E8A5A5', '#C8A8E9', '#FF6B9D'], // Dusty Rose, Lavender, Pink
  ['#FF6B9D', '#FFB3BA', '#FFE5B4'], // Pink, Peach, Butter Yellow
  ['#C8A8E9', '#E8A5A5', '#FF6B9D'], // Lavender, Dusty Rose, Pink
  ['#FFB3BA', '#FF6B9D', '#FF7F50'], // Peach, Pink, Coral
  ['#E8A5A5', '#FF6B9D', '#FFD700'], // Dusty Rose, Pink, Gold
  ['#C8A8E9', '#FFB3BA', '#FF6B9D'], // Lavender, Peach, Pink
  ['#B19CD9', '#FF8CC8', '#FFA07A'], // Deeper Purple, Bright Pink, Light Salmon
  ['#FFC0CB', '#FF69B4', '#FFB347'], // Light Pink, Hot Pink, Orange
  ['#DDA0DD', '#FF6B9D', '#FFDAB9'], // Plum, Pink, Peach Puff
  ['#E6E6FA', '#FFB6C1', '#FFE4E1'], // Lavender Blush, Light Pink, Misty Rose
  ['#C8A8E9', '#FF1493', '#FF6347'], // Purple, Deep Pink, Tomato
  ['#DA70D6', '#FF6B9D', '#FFA500'], // Orchid, Pink, Orange
  ['#BA55D3', '#FF69B4', '#FF8C00'], // Medium Orchid, Hot Pink, Dark Orange
  ['#9370DB', '#FF6B9D', '#FF7F50'], // Medium Purple, Pink, Coral
  ['#FFB3BA', '#FF1493', '#FFD700'], // Peach, Deep Pink, Gold
  ['#E8A5A5', '#C8A8E9', '#FF69B4'], // Dusty Rose, Lavender, Hot Pink
  ['#FF6B9D', '#FFB3BA', '#FFA07A'], // Pink, Peach, Light Salmon
  ['#C8A8E9', '#E8A5A5', '#FF8CC8'], // Lavender, Dusty Rose, Bright Pink
];

const STEM_COLOR = '#9ACD32'; // Yellowish-green like in the reference

// Helper function to adjust hue slightly for more variation
const adjustHue = (hex, hueShift) => {
  // Convert hex to RGB
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  
  // Convert RGB to HSL
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  
  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
      default: h = 0;
    }
  }
  
  // Adjust hue (hueShift is in degrees, convert to 0-1 range)
  h = (h + hueShift / 360) % 1;
  if (h < 0) h += 1;
  
  // Convert HSL back to RGB
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };
  
  let newR, newG, newB;
  if (s === 0) {
    newR = newG = newB = l; // achromatic
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    newR = hue2rgb(p, q, h + 1/3);
    newG = hue2rgb(p, q, h);
    newB = hue2rgb(p, q, h - 1/3);
  }
  
  // Convert back to hex
  const toHex = (x) => {
    const hex = Math.round(x * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
};

const Flower = ({ x, y, id, rotation: propRotation, scale: propScale, isBouquet = false, stemLength: propStemLength }) => {
  // Random properties for variety - use id as seed for consistency
  const flowerProps = useMemo(() => {
    // Use id to seed random values for consistency
    const seed = id.toString().split('.').join('');
    let seedValue = parseInt(seed.slice(-9)) || 0;
    
    const random = () => {
      seedValue = (seedValue * 9301 + 49297) % 233280;
      return seedValue / 233280;
    };
    
    // Select base colors
    const baseColors = FLOWER_COLOR_VARIATIONS[Math.floor(random() * FLOWER_COLOR_VARIATIONS.length)];
    
    // Apply slight hue variation to each color layer (-15 to +15 degrees)
    const hueVariation = (random() - 0.5) * 30; // -15 to +15 degrees
    const colors = baseColors.map(color => adjustHue(color, hueVariation));
    
    return {
      colors,
      rotation: (random() - 0.5) * 30, // Less rotation for more natural look (-15 to 15 degrees)
      size: 0.7 + random() * 0.5, // 70% - 120% of base size for more variety
      stemLength: 200 + random() * 300, // 200-500px for varying heights, reaching closer to center
      widthVariation: 0.85 + random() * 0.3, // More width variation
    };
  }, [id]);

  const { colors, rotation: defaultRotation, size, stemLength: defaultStemLength, widthVariation } = flowerProps;
  const rotation = propRotation !== undefined ? propRotation : defaultRotation;
  const scale = propScale !== undefined ? propScale : 1;
  const stemLength = propStemLength !== undefined ? propStemLength : defaultStemLength;
  const [outerColor, middleColor, innerColor] = colors;

  const baseSize = 50;
  const flowerSize = baseSize * size;
  const flowerWidth = flowerSize * widthVariation;
  
  // Create layered petal shapes - wider at top, narrows toward stem
  // Outer layer (largest) - stylized shape wider at top
  const outerTopWidth = flowerWidth * 0.5;
  const outerBottomWidth = flowerWidth * 0.2;
  const outerHeight = flowerSize * 0.7;
  const outerPath = `M 0 ${-outerHeight * 0.4}
    C ${outerTopWidth * 0.4} ${-outerHeight * 0.5}, ${outerTopWidth * 0.6} ${-outerHeight * 0.5}, ${outerTopWidth} ${-outerHeight * 0.3}
    C ${outerTopWidth * 0.8} ${-outerHeight * 0.1}, ${outerTopWidth * 0.6} ${outerHeight * 0.1}, ${outerBottomWidth} ${outerHeight * 0.3}
    C ${outerBottomWidth * 0.5} ${outerHeight * 0.4}, 0 ${outerHeight * 0.4}, 0 ${outerHeight * 0.4}
    C 0 ${outerHeight * 0.4}, ${-outerBottomWidth * 0.5} ${outerHeight * 0.4}, ${-outerBottomWidth} ${outerHeight * 0.3}
    C ${-outerTopWidth * 0.6} ${outerHeight * 0.1}, ${-outerTopWidth * 0.8} ${-outerHeight * 0.1}, ${-outerTopWidth} ${-outerHeight * 0.3}
    C ${-outerTopWidth * 0.6} ${-outerHeight * 0.5}, ${-outerTopWidth * 0.4} ${-outerHeight * 0.5}, 0 ${-outerHeight * 0.4} Z`;
  
  // Middle layer (medium)
  const middleTopWidth = flowerWidth * 0.35;
  const middleBottomWidth = flowerWidth * 0.15;
  const middleHeight = flowerSize * 0.55;
  const middlePath = `M 0 ${-middleHeight * 0.35}
    C ${middleTopWidth * 0.4} ${-middleHeight * 0.45}, ${middleTopWidth * 0.6} ${-middleHeight * 0.45}, ${middleTopWidth} ${-middleHeight * 0.25}
    C ${middleTopWidth * 0.8} ${-middleHeight * 0.05}, ${middleTopWidth * 0.6} ${middleHeight * 0.1}, ${middleBottomWidth} ${middleHeight * 0.25}
    C ${middleBottomWidth * 0.5} ${middleHeight * 0.35}, 0 ${middleHeight * 0.35}, 0 ${middleHeight * 0.35}
    C 0 ${middleHeight * 0.35}, ${-middleBottomWidth * 0.5} ${middleHeight * 0.35}, ${-middleBottomWidth} ${middleHeight * 0.25}
    C ${-middleTopWidth * 0.6} ${middleHeight * 0.1}, ${-middleTopWidth * 0.8} ${-middleHeight * 0.05}, ${-middleTopWidth} ${-middleHeight * 0.25}
    C ${-middleTopWidth * 0.6} ${-middleHeight * 0.45}, ${-middleTopWidth * 0.4} ${-middleHeight * 0.45}, 0 ${-middleHeight * 0.35} Z`;
  
  // Inner layer (smallest, center)
  const innerTopWidth = flowerWidth * 0.25;
  const innerBottomWidth = flowerWidth * 0.1;
  const innerHeight = flowerSize * 0.4;
  const innerPath = `M 0 ${-innerHeight * 0.3}
    C ${innerTopWidth * 0.4} ${-innerHeight * 0.4}, ${innerTopWidth * 0.6} ${-innerHeight * 0.4}, ${innerTopWidth} ${-innerHeight * 0.2}
    C ${innerTopWidth * 0.8} ${-innerHeight * 0.05}, ${innerTopWidth * 0.6} ${innerHeight * 0.05}, ${innerBottomWidth} ${innerHeight * 0.2}
    C ${innerBottomWidth * 0.5} ${innerHeight * 0.3}, 0 ${innerHeight * 0.3}, 0 ${innerHeight * 0.3}
    C 0 ${innerHeight * 0.3}, ${-innerBottomWidth * 0.5} ${innerHeight * 0.3}, ${-innerBottomWidth} ${innerHeight * 0.2}
    C ${-innerTopWidth * 0.6} ${innerHeight * 0.05}, ${-innerTopWidth * 0.8} ${-innerHeight * 0.05}, ${-innerTopWidth} ${-innerHeight * 0.2}
    C ${-innerTopWidth * 0.6} ${-innerHeight * 0.4}, ${-innerTopWidth * 0.4} ${-innerHeight * 0.4}, 0 ${-innerHeight * 0.3} Z`;

  // Stem path - straight and vertical, originates from bottom, grows upward
  // The y coordinate passed is the bottom position where stem should start
  const stemStartX = 0;
  const stemStartY = 0; // Start at bottom (y position is the base)
  const stemEndX = 0; // No horizontal curve - keep it straight
  const stemEndY = -stemLength; // Grow upward (negative Y)

  return (
    <g
      transform={isBouquet ? `translate(${x}, ${y})` : `translate(${x}, ${y})`}
      className={isBouquet ? 'flower bouquet-flower' : 'flower'}
      style={{
        ...(isBouquet ? {} : { animation: 'flowerAppear 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)' }),
      }}
    >
      {/* Stem - straight and vertical, no rotation */}
      <line
        x1={stemStartX}
        y1={stemStartY}
        x2={stemEndX}
        y2={stemEndY}
        stroke={STEM_COLOR}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Flower head positioned at the end of the stem, with rotation */}
      <g 
        transform={`translate(${stemEndX}, ${stemEndY}) rotate(${rotation}) scale(${scale})`} 
        filter={isBouquet ? "url(#bouquetGlow)" : "url(#flowerGlow)"}
      >
          {/* Layered Petals - Outer layer (largest) */}
          <path
            d={outerPath}
            fill={outerColor}
            opacity="0.9"
          />

          {/* Middle layer */}
          <path
            d={middlePath}
            fill={middleColor}
            opacity="0.9"
          />

          {/* Inner layer (center) */}
          <path
            d={innerPath}
            fill={innerColor}
            opacity="0.9"
          />
        </g>
      </g>
  );
};

export default Flower;
