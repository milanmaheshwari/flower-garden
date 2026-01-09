# Flower Drawing App - Design System

## Overview
A romantic, interactive web application where users click to draw flowers on the screen. After reaching a maximum number of flowers, they combine into a beautiful bouquet with a heartfelt message.

## Design Philosophy
- **Romantic & Delicate**: Soft, warm colors and gentle animations
- **Playful & Interactive**: Engaging click interactions with visual feedback
- **Elegant & Minimal**: Clean interface that doesn't distract from the flowers
- **Celebratory**: The final bouquet moment should feel special and meaningful

---

## Color Palette

### Primary Colors
- **Rose Pink**: `#FF6B9D` - Main accent color for flowers and interactive elements
- **Soft Peach**: `#FFB3BA` - Secondary flower color, hover states
- **Lavender**: `#C8A8E9` - Tertiary flower color, variety
- **Cream**: `#FFF8F0` - Background color, soft and warm

### Secondary Colors
- **Sage Green**: `#A8D5BA` - Leaf and stem colors
- **Mint**: `#B8E6CC` - Lighter leaf accents
- **Dusty Rose**: `#E8A5A5` - Alternative flower petals
- **Butter Yellow**: `#FFE5B4` - Flower centers, highlights

### Neutral Colors
- **Warm White**: `#FFFEF9` - Primary background
- **Soft Gray**: `#F5F5F0` - Subtle borders, shadows
- **Charcoal**: `#4A4A4A` - Text color (soft, not harsh black)
- **Light Gray**: `#E8E8E3` - Disabled states, subtle dividers

---

## Typography

### Font Families
- **Primary Font**: 'Playfair Display' (Google Fonts)
  - Elegant serif for headings and the special message
  - Weights: 400 (Regular), 600 (SemiBold), 700 (Bold)
  
- **Secondary Font**: 'Inter' or 'Poppins' (Google Fonts)
  - Clean sans-serif for UI elements and instructions
  - Weights: 300 (Light), 400 (Regular), 500 (Medium)

### Type Scale
- **Hero/Message**: 48px (3rem) - "I love you Ash!" message
- **Heading 1**: 32px (2rem) - Main titles
- **Heading 2**: 24px (1.5rem) - Section headers
- **Body Large**: 18px (1.125rem) - Important text
- **Body**: 16px (1rem) - Default body text
- **Body Small**: 14px (0.875rem) - Secondary information
- **Caption**: 12px (0.75rem) - Fine print, hints

### Typography Usage
- **Special Message**: Playfair Display, Bold, 48px, Rose Pink (#FF6B9D)
- **Instructions**: Inter, Regular, 16px, Charcoal (#4A4A4A)
- **UI Labels**: Inter, Medium, 14px, Charcoal (#4A4A4A)

---

## Illustration Style

### Flower Design
- **Style**: Hand-drawn, organic, slightly imperfect
- **Complexity**: Simple but charming - 5-7 petals per flower
- **Variety**: 
  - Different petal shapes (rounded, slightly pointed)
  - Multiple color variations (pink, peach, lavender, dusty rose)
  - Slight size variations (80% - 120% of base size)
  - Random rotation angles for natural feel

### Flower Components
- **Petals**: Soft, rounded shapes with slight gradient or subtle shadow
- **Center**: Small circle in Butter Yellow (#FFE5B4) or soft white
- **Stem**: Thin, long and curved line in Sage Green (#A8D5BA)
- **Leaves**: 1-2 small, simple leaf shapes on the stem

### Bouquet Design
- **Arrangement**: Flowers cluster together in a natural, organic bunch
- **Ribbon/Bow**: Optional decorative element in Rose Pink or Gold
- **Animation**: Flowers gently drift together, then settle into bouquet formation
- **Scale**: Slightly larger than individual flowers to emphasize the special moment

---

## UI Components

### Canvas/Background
- **Background**: Warm White (#FFFEF9) with subtle texture or gradient
- **Interaction Area**: Full viewport, no visible boundaries
- **Cursor**: Custom flower cursor on hover (optional enhancement)

### Click Indicator
- **Ripple Effect**: Soft, expanding circle in Rose Pink with opacity fade
- **Duration**: 300-400ms animation
- **Size**: Starts at 0, expands to ~60px diameter

### Flower Animation
- **Spawn**: 
  - Appears at click location
  - Scale animation: 0 → 1.1 → 1.0 (slight bounce)
  - Rotation: Random 0-360 degrees
  - Duration: 400-500ms
  - Easing: Ease-out with slight bounce

- **Idle**: 
  - Subtle floating animation (gentle up/down movement)
  - Slight rotation drift
  - Duration: 3-4 seconds per cycle
  - Amplitude: ~5-10px vertical movement

### Bouquet Animation
- **Combining Phase**:
  - Flowers smoothly move toward center
  - Rotation adjusts to bouquet orientation
  - Scale slightly increases
  - Duration: 1-1.5 seconds
  - Easing: Smooth ease-in-out

- **Final State**:
  - Bouquet centered on screen
  - Gentle pulsing glow effect
  - Sparkle particles around bouquet (optional)

### Message Display
- **Container**: 
  - Semi-transparent background (Blush #FFE4E1 at 90% opacity)
  - Rounded corners (16px border-radius)
  - Soft shadow for depth
  - Appears with fade-in and slight scale animation

- **Text**:
  - Playfair Display, Bold, 48px
  - Rose Pink (#FF6B9D) with subtle gradient
  - Text shadow: 0 2px 8px rgba(255, 107, 157, 0.3)
  - Centered, with letter-spacing: 2px

- **Animation**:
  - Fade in: 0.6s
  - Slight scale: 0.9 → 1.0
  - Optional: Gentle glow pulse effect

---

## Spacing & Layout

### Spacing Scale
- **XS**: 4px
- **S**: 8px
- **M**: 16px
- **L**: 24px
- **XL**: 32px
- **XXL**: 48px
- **XXXL**: 64px

### Layout Principles
- **Full Viewport**: App uses entire screen space
- **Centered Content**: Bouquet and message centered both horizontally and vertically
- **No Fixed UI**: Minimal persistent UI elements to keep focus on flowers
- **Responsive**: Adapts to different screen sizes while maintaining proportions

---

## Animation Principles

### Timing Functions
- **Gentle**: `cubic-bezier(0.4, 0.0, 0.2, 1)` - Standard ease
- **Bouncy**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Playful interactions
- **Smooth**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` - Natural movements

### Duration Guidelines
- **Micro**: 150-200ms - Hover states, quick feedback
- **Short**: 300-400ms - Click feedback, transitions
- **Medium**: 500-800ms - Flower appearance, movements
- **Long**: 1000-1500ms - Bouquet combination, major transitions

### Animation Philosophy
- **Organic**: Natural, slightly imperfect movements
- **Deliberate**: Each animation has purpose and meaning
- **Delightful**: Surprise moments that bring joy
- **Smooth**: No jarring transitions or abrupt changes

---

## Interaction Design

### Click Interaction
- **Visual Feedback**: Immediate ripple effect at click location
- **Flower Spawn**: Slight delay (100-150ms) after click for anticipation
- **Sound**: Optional gentle "pop" or "bloom" sound effect (future enhancement)

### Hover States
- **Cursor Change**: Custom flower cursor (optional)
- **Visual Hint**: Subtle glow or highlight on hoverable areas

### Progress Indication
- **Subtle Counter**: Optional small flower count indicator (top corner)
- **Visual Cues**: Flowers become slightly more vibrant as count increases
- **Anticipation**: Final few flowers might have extra sparkle

---

## Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
  - Smaller flower sizes (60-80% of desktop)
  - Adjusted font sizes
  - Touch-optimized interactions
  
- **Tablet**: 768px - 1024px
  - Medium flower sizes (85-95% of desktop)
  - Comfortable spacing
  
- **Desktop**: 1024px+
  - Full-size flowers and effects
  - Optimal viewing experience

### Adaptations
- **Touch vs Click**: Same interaction, optimized for touch on mobile
- **Performance**: Reduce particle effects on lower-end devices
- **Layout**: Maintain center focus across all sizes

---

## Accessibility Considerations

### Visual
- **Color Contrast**: Ensure text meets WCAG AA standards
- **Focus States**: Clear focus indicators for keyboard navigation
- **Reduced Motion**: Respect `prefers-reduced-motion` media query

### Interaction
- **Keyboard Support**: Allow spacebar/Enter to "click" and draw flowers
- **Screen Readers**: Provide meaningful ARIA labels and announcements
- **Alternative Text**: Descriptive text for flower elements

---

## Special Effects (Optional Enhancements)

### Particle Effects
- **Sparkles**: Gold particles around bouquet and message
- **Pollen**: Subtle floating particles in background
- **Glow**: Soft radial gradients around flowers

### Sound Design (Future)
- **Click Sound**: Gentle "pop" or "bloom" sound
- **Combination Sound**: Soft chime or musical note
- **Message Sound**: Warm, celebratory tone
- **Volume Control**: User-adjustable or muted by default

---

## Technical Considerations

### Performance
- **Canvas vs SVG**: Consider SVG for scalability and easier animation
- **Optimization**: Limit maximum flowers before combination to maintain performance
- **Lazy Loading**: Load fonts and assets efficiently

### Browser Support
- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest 2 versions)
- **Fallbacks**: Graceful degradation for older browsers
- **Feature Detection**: Check for required features before enabling

---

## Design Tokens Summary

```javascript
// Colors
const colors = {
  primary: {
    rosePink: '#FF6B9D',
    softPeach: '#FFB3BA',
    lavender: '#C8A8E9',
    cream: '#FFF8F0'
  },
  secondary: {
    sageGreen: '#A8D5BA',
    mint: '#B8E6CC',
    dustyRose: '#E8A5A5',
    butterYellow: '#FFE5B4'
  },
  neutral: {
    warmWhite: '#FFFEF9',
    softGray: '#F5F5F0',
    charcoal: '#4A4A4A',
    lightGray: '#E8E8E3'
  },
  accent: {
    gold: '#FFD700',
    coral: '#FF7F7F',
    blush: '#FFE4E1'
  }
};

// Typography
const typography = {
  fonts: {
    primary: "'Playfair Display', serif",
    secondary: "'Inter', sans-serif"
  },
  sizes: {
    hero: '3rem',
    h1: '2rem',
    h2: '1.5rem',
    bodyLarge: '1.125rem',
    body: '1rem',
    bodySmall: '0.875rem',
    caption: '0.75rem'
  }
};

// Spacing
const spacing = {
  xs: '4px',
  s: '8px',
  m: '16px',
  l: '24px',
  xl: '32px',
  xxl: '48px',
  xxxl: '64px'
};

// Animation
const animation = {
  durations: {
    micro: '150ms',
    short: '300ms',
    medium: '500ms',
    long: '1000ms'
  },
  easings: {
    gentle: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    bouncy: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  }
};
```

---

## Design Inspiration Notes

- **Aesthetic**: Inspired by vintage botanical illustrations, modern minimalism, and romantic gestures
- **Mood**: Warm, loving, celebratory, and intimate
- **Target Emotion**: Joy, surprise, affection, and delight
- **Visual Language**: Soft edges, organic shapes, warm tones, gentle movements

---

*This design system serves as the foundation for creating a beautiful, romantic, and interactive flower drawing experience.*
