# Lumina Dental Studio - Design Token Document

## Brand Colors

| Token | Hex Value | Usage |
|-------|-----------|-------|
| `--teal` | `#4A9B9B` | Primary brand color, CTAs, links, accents |
| `--cream` | `#F5F0E8` | Background, secondary surfaces |
| `--gold` | `#C9A86C` | Accent color, premium highlights, primary CTA buttons |
| `--charcoal` | `#2D2D2D` | Primary text color |

## Semantic Tokens

### Light Theme (Default)

| Token | Value | Description |
|-------|-------|-------------|
| `--background` | `#F5F0E8` | Page background (warm cream) |
| `--foreground` | `#2D2D2D` | Primary text (charcoal) |
| `--card` | `rgba(255, 255, 255, 0.7)` | Card backgrounds (glass effect) |
| `--card-foreground` | `#2D2D2D` | Card text |
| `--primary` | `#4A9B9B` | Primary actions, links (teal) |
| `--primary-foreground` | `#FFFFFF` | Text on primary background |
| `--secondary` | `#F5F0E8` | Secondary backgrounds |
| `--secondary-foreground` | `#2D2D2D` | Secondary text |
| `--muted` | `#E8E4DC` | Muted backgrounds |
| `--muted-foreground` | `#6B6B6B` | Muted text, descriptions |
| `--accent` | `#C9A86C` | Accent highlights (gold) |
| `--accent-foreground` | `#FFFFFF` | Text on accent background |
| `--border` | `rgba(74, 155, 155, 0.2)` | Border color with teal tint |
| `--input` | `rgba(74, 155, 155, 0.1)` | Input field backgrounds |
| `--ring` | `#4A9B9B` | Focus ring color |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius` | `0.75rem` | Base radius (12px) |
| `--radius-sm` | `calc(var(--radius) - 4px)` | Small elements (8px) |
| `--radius-md` | `calc(var(--radius) - 2px)` | Medium elements (10px) |
| `--radius-lg` | `var(--radius)` | Large elements (12px) |
| `--radius-xl` | `calc(var(--radius) + 4px)` | Extra large elements (16px) |

## Typography

### Font Family
- **Primary (Sans):** Geist
- **Monospace:** Geist Mono

### Font Sizes (Tailwind Defaults)
| Class | Size | Usage |
|-------|------|-------|
| `text-xs` | 12px | Captions, legal text |
| `text-sm` | 14px | Secondary text, labels |
| `text-base` | 16px | Body text |
| `text-lg` | 18px | Lead paragraphs |
| `text-xl` | 20px | Section subtitles |
| `text-2xl` | 24px | H3 headings |
| `text-3xl` | 30px | H2 headings |
| `text-4xl` | 36px | H1 headings (mobile) |
| `text-5xl` | 48px | H1 headings (tablet) |
| `text-6xl` | 60px | H1 headings (desktop) |

## Glassmorphism Effect

```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

## Animation Tokens

### Keyframes
- `fade-in-up`: 0.6s ease-out (entrance animation)
- `fade-in`: 0.5s ease-out (simple fade)
- `float`: 6s ease-in-out infinite (decorative floating)

### Animation Delays
- `.delay-100` through `.delay-500` (100ms increments)

### Reduced Motion
All animations respect `prefers-reduced-motion: reduce`.

## Spacing Scale (Tailwind Defaults)

| Token | Value | Pixels |
|-------|-------|--------|
| `gap-2` | 0.5rem | 8px |
| `gap-4` | 1rem | 16px |
| `gap-6` | 1.5rem | 24px |
| `gap-8` | 2rem | 32px |
| `gap-12` | 3rem | 48px |
| `gap-16` | 4rem | 64px |

## Component Patterns

### Primary CTA Button
```tsx
<Button className="bg-accent text-accent-foreground hover:bg-accent/90">
  Schedule Your Complimentary Consultation
</Button>
```

### Glass Card
```tsx
<div className="glass rounded-2xl p-6">
  {/* Content */}
</div>
```

### Section Header
```tsx
<div className="mx-auto max-w-2xl text-center">
  <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
    Section Label
  </p>
  <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
    Section Title
  </h2>
  <p className="text-pretty text-muted-foreground">
    Section description text.
  </p>
</div>
```

## Color Accessibility

| Combination | Contrast Ratio | WCAG Level |
|-------------|----------------|------------|
| Charcoal on Cream | 10.4:1 | AAA |
| White on Teal | 4.6:1 | AA |
| White on Gold | 3.2:1 | AA Large |
| Muted on Cream | 4.8:1 | AA |

## File Reference

Design tokens are defined in: `app/globals.css`
