/**
 * Design Tokens — Single source of truth for all design values.
 * Import from here, never hardcode colors/spacing/fonts in components.
 */

export const colors = {
  // Base
  background: "#0A0A0F",
  backgroundElevated: "#11111A",
  backgroundHover: "#181822",
  surface: "#14141E",
  surfaceHover: "#1C1C2A",
  border: "#2A2A3A",
  borderHover: "#3A3A4E",

  // Accent — Electric Cyan
  accent: "#00F5D4",
  accentHover: "#00E0C0",
  accentMuted: "#00F5D422", // 13% opacity
  accentSubtle: "#00F5D414", // 8% opacity

  // Text
  textPrimary: "#F5F5F7",
  textSecondary: "#A8A8B3",
  textMuted: "#707080",
  textInverse: "#0A0A0F",

  // Semantic
  success: "#22D39E",
  warning: "#F5A623",
  error: "#FF4757",
  info: "#00D4FF",

  // Gradients
  gradients: {
    accent: "linear-gradient(135deg, #00F5D4 0%, #00D4FF 100%)",
    accentRadial: "radial-gradient(ellipse at center, #00F5D422 0%, transparent 70%)",
    mesh: "linear-gradient(135deg, #0A0A0F 0%, #14141E 50%, #0A0A0F 100%)",
    text: "linear-gradient(135deg, #F5F5F7 0%, #A8A8B3 100%)",
    hero: "radial-gradient(ellipse 80% 50% at 50% 0%, #00F5D414 0%, transparent 60%), #0A0A0F",
  },

  // Glassmorphism
  glass: {
    background: "rgba(20, 20, 30, 0.7)",
    border: "rgba(255, 255, 255, 0.06)",
    blur: "blur(20px)",
  },
};

export const fonts = {
  display: {
    family: '"Space Grotesk", system-ui, sans-serif',
    variableFamily: '"Space Grotesk Variable", system-ui, sans-serif',
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
    },
  },
  mono: {
    family: '"JetBrains Mono", monospace',
    weights: {
      regular: 400,
      medium: 500,
    },
  },
  body: {
    family: '"DM Sans", system-ui, sans-serif',
    weights: {
      regular: 400,
      medium: 500,
      semiBold: 600,
    },
  },
};

export const spacing = {
  // Base unit: 4px
  0: "0",
  1: "0.25rem",  // 4px
  2: "0.5rem",   // 8px
  3: "0.75rem",  // 12px
  4: "1rem",     // 16px
  5: "1.25rem",  // 20px
  6: "1.5rem",   // 24px
  8: "2rem",     // 32px
  10: "2.5rem",  // 40px
  12: "3rem",    // 48px
  16: "4rem",    // 64px
  20: "5rem",    // 80px
  24: "6rem",    // 96px
  32: "8rem",    // 128px
};

export const fluidSpacing = {
  // Clamp-based fluid spacing
  xs: "clamp(0.5rem, 1vw, 1rem)",
  sm: "clamp(1rem, 2vw, 1.5rem)",
  md: "clamp(1.5rem, 3vw, 2.5rem)",
  lg: "clamp(2rem, 4vw, 4rem)",
  xl: "clamp(3rem, 5vw, 6rem)",
  xxl: "clamp(4rem, 8vw, 10rem)",
};

export const borderRadius = {
  none: "0",
  sm: "0.25rem",   // 4px
  md: "0.5rem",    // 8px
  lg: "0.75rem",   // 12px
  xl: "1rem",      // 16px
  xxl: "1.5rem",   // 24px
  full: "9999px",
};

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.3)",
  md: "0 4px 12px rgba(0, 0, 0, 0.4)",
  lg: "0 12px 32px rgba(0, 0, 0, 0.5)",
  xl: "0 24px 64px rgba(0, 0, 0, 0.6)",
  accent: "0 0 40px rgba(0, 245, 212, 0.15)",
  accentStrong: "0 0 60px rgba(0, 245, 212, 0.3)",
  inner: "inset 0 1px 2px rgba(255, 255, 255, 0.05)",
};

export const transitions = {
  fast: "120ms cubic-bezier(0.4, 0, 0.2, 1)",
  normal: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
  slower: "500ms cubic-bezier(0.4, 0, 0.2, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  elastic: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
};

export const animations = {
  durations: {
    instant: "0ms",
    fast: "120ms",
    normal: "200ms",
    slow: "300ms",
    slower: "500ms",
    page: "600ms",
    hero: "1000ms",
    preloader: "1500ms",
  },
  easings: {
    default: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    elastic: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  keyframes: {
    fadeIn: `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    `,
    fadeUp: `
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `,
    fadeDown: `
      @keyframes fadeDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `,
    scaleIn: `
      @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
    `,
    slideInLeft: `
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }
    `,
    slideInRight: `
      @keyframes slideInRight {
        from { opacity: 0; transform: translateX(30px); }
        to { opacity: 1; transform: translateX(0); }
      }
    `,
    shimmer: `
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `,
    pulse: `
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
    `,
    float: `
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
    `,
    rotate: `
      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `,
    orbit: `
      @keyframes orbit {
        from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
        to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
      }
    `,
    textScramble: `
      @keyframes textScramble {
        0% { opacity: 0; transform: translateY(10px) scale(0.9); }
        50% { opacity: 1; transform: translateY(-2px) scale(1.02); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
    `,
  },
};

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  xxl: "1536px",
};

export const zIndices = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
  preloader: 9999,
  cursor: 10000,
};

export const layout = {
  maxWidth: "1280px",
  maxWidthWide: "1440px",
  headerHeight: "4.5rem",
  footerHeight: "auto",
  containerPadding: "1.5rem",
  sectionPadding: "clamp(4rem, 8vw, 8rem)",
};

export const typography = {
  // Fluid type scale using clamp()
  display: {
    xxl: "clamp(3.5rem, 8vw, 8rem)",      // Hero main
    xl: "clamp(2.5rem, 6vw, 5rem)",        // Section headers
    lg: "clamp(2rem, 4vw, 3.5rem)",        // Large headings
    md: "clamp(1.5rem, 3vw, 2.5rem)",      // Medium headings
    sm: "clamp(1.25rem, 2.5vw, 2rem)",     // Small headings
  },
  heading: {
    h1: "clamp(2.5rem, 5vw, 4rem)",
    h2: "clamp(2rem, 4vw, 3rem)",
    h3: "clamp(1.5rem, 3vw, 2.25rem)",
    h4: "clamp(1.25rem, 2.5vw, 1.75rem)",
    h5: "clamp(1.125rem, 2vw, 1.5rem)",
    h6: "clamp(1rem, 1.5vw, 1.25rem)",
  },
  body: {
    lg: "clamp(1.125rem, 1.5vw, 1.25rem)",  // 18-20px
    md: "clamp(1rem, 1.25vw, 1.125rem)",    // 16-18px
    sm: "clamp(0.875rem, 1vw, 1rem)",       // 14-16px
    xs: "clamp(0.75rem, 0.875vw, 0.875rem)", // 12-14px
  },
  mono: {
    lg: "clamp(1rem, 1.25vw, 1.125rem)",
    md: "clamp(0.875rem, 1vw, 1rem)",
    sm: "clamp(0.75rem, 0.875vw, 0.875rem)",
    xs: "clamp(0.625rem, 0.75vw, 0.75rem)",
  },
  lineHeight: {
    tight: 1.1,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
  letterSpacing: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.02em",
    wider: "0.05em",
    mono: "0.03em",
  },
};

export const grid = {
  columns: 12,
  gap: "clamp(1.5rem, 3vw, 2.5rem)",
  gapSm: "clamp(1rem, 2vw, 1.5rem)",
  container: "max-w-[1280px] mx-auto px-[clamp(1.5rem,3vw,2.5rem)]",
};

export const cursor = {
  size: "32px",
  sizeLarge: "48px",
  borderWidth: "2px",
  transition: "transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), width 0.2s cubic-bezier(0.4, 0, 0.2, 1), height 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  magneticRadius: 80,
  magneticStrength: 0.15,
};

export const preloader = {
  duration: 2000,
  steps: [
    { id: "init", label: "Initializing", duration: 200 },
    { id: "assets", label: "Loading assets", duration: 400 },
    { id: "shaders", label: "Compiling shaders", duration: 500 },
    { id: "ready", label: "Ready", duration: 300 },
  ],
  nameReveal: {
    duration: 800,
    stagger: 80,
    chars: "SUMEET DHANGARE".split(""),
  },
  progressBar: {
    duration: 1500,
    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
  },
};

export const scroll = {
  lenis: {
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical" as const,
    gestureDirection: "vertical" as const,
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  },
  parallax: {
    slow: 0.1,
    medium: 0.3,
    fast: 0.5,
  },
};

export const reducedMotion = {
  // Instant fallbacks for prefers-reduced-motion
  transitions: {
    fast: "0ms",
    normal: "0ms",
    slow: "0ms",
    slower: "0ms",
  },
  animations: {
    durations: {
      instant: "0ms",
      fast: "0ms",
      normal: "0ms",
      slow: "0ms",
      slower: "0ms",
      page: "0ms",
      hero: "0ms",
      preloader: "0ms",
    },
  },
  lenis: {
    duration: 0,
    smooth: false,
  },
};

export const effects = {
  grain: {
    opacity: 0.03,
    size: 200,
    animationDuration: "8s",
  },
  vignette: {
    opacity: 0.15,
  },
  glow: {
    sm: "0 0 20px rgba(0, 245, 212, 0.1)",
    md: "0 0 40px rgba(0, 245, 212, 0.15)",
    lg: "0 0 80px rgba(0, 245, 212, 0.2)",
  },
  noise: `
    @keyframes noise {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-5%, -10%); }
      20% { transform: translate(-15%, 5%); }
      30% { transform: translate(7%, -25%); }
      40% { transform: translate(-5%, 25%); }
      50% { transform: translate(-15%, 10%); }
      60% { transform: translate(15%, 0%); }
      70% { transform: translate(0%, 15%); }
      80% { transform: translate(3%, 35%); }
      90% { transform: translate(-10%, 10%); }
    }
  `,
};

export const components = {
  button: {
    height: {
      sm: "2.5rem",
      md: "3rem",
      lg: "3.5rem",
    },
    padding: {
      sm: "0 1rem",
      md: "0 1.5rem",
      lg: "0 2rem",
    },
    fontSize: {
      sm: "0.875rem",
      md: "1rem",
      lg: "1.125rem",
    },
    borderRadius: "0.5rem",
    transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  card: {
    padding: "1.5rem",
    borderRadius: "1rem",
    border: "1px solid rgba(255, 255, 255, 0.06)",
    transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  input: {
    height: "3rem",
    padding: "0 1rem",
    fontSize: "1rem",
    borderRadius: "0.5rem",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  badge: {
    padding: "0.25rem 0.75rem",
    fontSize: "0.75rem",
    borderRadius: "9999px",
  },
};

// Utility to generate CSS custom properties
export function generateCSSVariables(): string {
  const vars: string[] = [
    ":root {",
    // Colors
    `--color-background: ${colors.background};`,
    `--color-background-elevated: ${colors.backgroundElevated};`,
    `--color-background-hover: ${colors.backgroundHover};`,
    `--color-surface: ${colors.surface};`,
    `--color-surface-hover: ${colors.surfaceHover};`,
    `--color-border: ${colors.border};`,
    `--color-border-hover: ${colors.borderHover};`,
    `--color-accent: ${colors.accent};`,
    `--color-accent-hover: ${colors.accentHover};`,
    `--color-accent-muted: ${colors.accentMuted};`,
    `--color-accent-subtle: ${colors.accentSubtle};`,
    `--color-text-primary: ${colors.textPrimary};`,
    `--color-text-secondary: ${colors.textSecondary};`,
    `--color-text-muted: ${colors.textMuted};`,
    `--color-text-inverse: ${colors.textInverse};`,
    `--color-success: ${colors.success};`,
    `--color-warning: ${colors.warning};`,
    `--color-error: ${colors.error};`,
    `--color-info: ${colors.info};`,

    // Fonts
    `--font-display: ${fonts.display.family};`,
    `--font-display-variable: ${fonts.display.variableFamily};`,
    `--font-mono: ${fonts.mono.family};`,
    `--font-body: ${fonts.body.family};`,

    // Spacing
    ...Object.entries(spacing).map(([key, value]) => `--space-${key}: ${value};`),
    ...Object.entries(fluidSpacing).map(([key, value]) => `--fluid-${key}: ${value};`),

    // Border radius
    ...Object.entries(borderRadius).map(([key, value]) => `--radius-${key}: ${value};`),

    // Shadows
    ...Object.entries(shadows).map(([key, value]) => `--shadow-${key}: ${value};`),

    // Transitions
    ...Object.entries(transitions).map(([key, value]) => `--transition-${key}: ${value};`),

    // Animations
    ...Object.entries(animations.durations).map(([key, value]) => `--duration-${key}: ${value};`),
    ...Object.entries(animations.easings).map(([key, value]) => `--easing-${key}: ${value};`),

    // Breakpoints
    ...Object.entries(breakpoints).map(([key, value]) => `--bp-${key}: ${value};`),

    // Z-indices
    ...Object.entries(zIndices).map(([key, value]) => `--z-${key}: ${value};`),

    // Layout
    `--layout-max-width: ${layout.maxWidth};`,
    `--layout-max-width-wide: ${layout.maxWidthWide};`,
    `--layout-header-height: ${layout.headerHeight};`,
    `--layout-container-padding: ${layout.containerPadding};`,
    `--layout-section-padding: ${layout.sectionPadding};`,

    // Typography
    ...Object.entries(typography.display).map(([key, value]) => `--text-display-${key}: ${value};`),
    ...Object.entries(typography.heading).map(([key, value]) => `--text-heading-${key}: ${value};`),
    ...Object.entries(typography.body).map(([key, value]) => `--text-body-${key}: ${value};`),
    ...Object.entries(typography.mono).map(([key, value]) => `--text-mono-${key}: ${value};`),
    ...Object.entries(typography.lineHeight).map(([key, value]) => `--leading-${key}: ${value};`),
    ...Object.entries(typography.letterSpacing).map(([key, value]) => `--tracking-${key}: ${value};`),

    // Grid
    `--grid-columns: ${grid.columns};`,
    `--grid-gap: ${grid.gap};`,
    `--grid-gap-sm: ${grid.gapSm};`,

    // Cursor
    `--cursor-size: ${cursor.size};`,
    `--cursor-size-large: ${cursor.sizeLarge};`,
    `--cursor-border-width: ${cursor.borderWidth};`,
    `--cursor-transition: ${cursor.transition};`,
    `--cursor-magnetic-radius: ${cursor.magneticRadius};`,
    `--cursor-magnetic-strength: ${cursor.magneticStrength};`,

    // Preloader
    `--preloader-duration: ${preloader.duration}ms;`,
    `--preloader-name-duration: ${preloader.nameReveal.duration}ms;`,
    `--preloader-name-stagger: ${preloader.nameReveal.stagger}ms;`,

    // Scroll
    `--scroll-lenis-duration: ${scroll.lenis.duration};`,
    `--scroll-parallax-slow: ${scroll.parallax.slow};`,
    `--scroll-parallax-medium: ${scroll.parallax.medium};`,
    `--scroll-parallax-fast: ${scroll.parallax.fast};`,

    // Effects
    `--effect-grain-opacity: ${effects.grain.opacity};`,
    `--effect-grain-size: ${effects.grain.size}px;`,
    `--effect-grain-duration: ${effects.grain.animationDuration};`,
    `--effect-vignette-opacity: ${effects.vignette.opacity};`,

    // Components
    ...Object.entries(components.button.height).map(([key, value]) => `--btn-height-${key}: ${value};`),
    ...Object.entries(components.button.padding).map(([key, value]) => `--btn-padding-${key}: ${value};`),
    ...Object.entries(components.button.fontSize).map(([key, value]) => `--btn-font-size-${key}: ${value};`),
    `--btn-radius: ${components.button.borderRadius};`,
    `--btn-transition: ${components.button.transition};`,

    `--card-padding: ${components.card.padding};`,
    `--card-radius: ${components.card.borderRadius};`,
    `--card-border: ${components.card.border};`,
    `--card-transition: ${components.card.transition};`,

    `--input-height: ${components.input.height};`,
    `--input-padding: ${components.input.padding};`,
    `--input-font-size: ${components.input.fontSize};`,
    `--input-radius: ${components.input.borderRadius};`,
    `--input-border: ${components.input.border};`,
    `--input-transition: ${components.input.transition};`,

    "--matter: 1;", // For detecting CSS vars loaded
    "}",
  ];

  // Add reduced motion media query
  vars.push(
    "@media (prefers-reduced-motion: reduce) {",
    ":root {",
    ...Object.entries(reducedMotion.transitions).map(([key, value]) => `--transition-${key}: ${value};`),
    ...Object.entries(reducedMotion.animations.durations).map(([key, value]) => `--duration-${key}: ${value};`),
    `--scroll-lenis-duration: ${reducedMotion.lenis.duration};`,
    `--scroll-lenis-smooth: ${reducedMotion.lenis.smooth};`,
    "}",
    "}"
  );

  return vars.join("\n");
}

// Export pre-generated CSS for global CSS file
export const cssVariables = generateCSSVariables();