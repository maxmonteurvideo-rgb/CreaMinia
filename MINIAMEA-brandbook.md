# CreaMinia — Brand Book

> Service de création de miniatures YouTube pensées pour le clic.
> Positionnement : premium, dark, cinématique. Zéro gradient bleu, zéro "new gen" générique.

---

## 1. DIRECTION ARTISTIQUE

**Tonalité visuelle** : Cinéma noir + salle de montage premium. Le site doit respirer la confiance, pas la tendance. Pas de glassmorphism, pas de gradients pastel, pas de bento grid. On est sur du dark theatral avec des accents sang/crimson, inspiré des UI de color grading (DaVinci Resolve, Baselight) et du design éditorial haut de gamme.

**Mot-clé unique** : **Autorité silencieuse.** Le site ne crie pas, il impose.

---

## 2. PALETTE DE COULEURS

### Couleurs principales (CSS Variables)

```css
:root {
  /* === BACKGROUNDS === */
  --bg-primary: #060000;         /* Fond principal — noir quasi-pur, micro-dominante rouge */
  --bg-secondary: #0F0304;       /* Fond sections alternées */
  --bg-elevated: #1A0608;        /* Cards, éléments surélevés */
  --bg-surface: #2A0A0E;         /* Surfaces interactives (hover states, inputs) */

  /* === ACCENT — CRIMSON === */
  --accent-primary: #8B0012;     /* Rouge crimson principal — CTA, highlights */
  --accent-bright: #CC1020;      /* Rouge vif — hover, états actifs, glow */
  --accent-muted: #5C0A10;       /* Rouge sourd — bordures subtiles, séparateurs */
  --accent-glow: rgba(204, 16, 32, 0.15); /* Glow effect derrière éléments clés */

  /* === TEXTE === */
  --text-primary: #F5F0EE;       /* Texte principal — blanc cassé chaud, PAS du blanc pur */
  --text-secondary: #9A8E8A;     /* Texte secondaire — gris chaud */
  --text-muted: #5C5250;         /* Labels, captions, metadata */
  --text-accent: #CC1020;        /* Texte accentué (chiffres clés, stats) */

  /* === BORDURES & SÉPARATEURS === */
  --border-subtle: rgba(255, 255, 255, 0.06);  /* Lignes très discrètes */
  --border-accent: rgba(139, 0, 18, 0.4);      /* Bordures accent */
  --border-hover: rgba(204, 16, 32, 0.6);      /* Bordures au hover */

  /* === OVERLAY & EFFETS === */
  --overlay-dark: rgba(6, 0, 0, 0.8);
  --overlay-red: rgba(139, 0, 18, 0.08);
  --gradient-hero: radial-gradient(ellipse at 50% 0%, rgba(139, 0, 18, 0.2) 0%, transparent 70%);
  --gradient-testimonial: linear-gradient(180deg, transparent 0%, rgba(139, 0, 18, 0.12) 100%);
}
```

### Règles d'usage couleur

- **JAMAIS** de blanc pur (#FFFFFF) sur le texte. Toujours `--text-primary` (#F5F0EE).
- Le rouge n'est **jamais** un fond plein. Il apparaît en glow, en bordure, en accent typographique, en gradient subtil. Jamais en aplat.
- Le contraste minimum texte/fond doit respecter WCAG AA (4.5:1 pour le body text).
- Les backgrounds n'utilisent jamais un gris neutre. Tout a une micro-dominante chaude (rouge/brun).

---

## 3. TYPOGRAPHIE

### Police principale : Neue Haas Grotesk Display Pro Bold

- **Fichier** : `NeueHaasDisplayBold.ttf`
- **Font-family CSS** : `'Neue Haas Display', 'Helvetica Neue', Helvetica, sans-serif`
- **Weight** : 700 (Bold uniquement — c'est la seule graisse disponible)
- **Usage** : Titres, headlines, CTA, stats/chiffres clés

```css
@font-face {
  font-family: 'Neue Haas Display';
  src: url('/fonts/NeueHaasDisplayBold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

### Police secondaire (body) : Inter via Google Fonts

Utiliser **Inter** en weight 400 et 500 uniquement pour le body text et les éléments UI.

**Alternative** : `'DM Sans'` (Google Fonts) — plus doux, légèrement plus humaniste.

### Échelle typographique

```css
:root {
  --font-display: 'Neue Haas Display', 'Helvetica Neue', Helvetica, sans-serif;
  --font-body: 'Inter', sans-serif;

  --text-hero: clamp(3rem, 5.5vw, 5.5rem);
  --text-h1: clamp(2.25rem, 4vw, 3.5rem);
  --text-h2: clamp(1.5rem, 2.5vw, 2.25rem);
  --text-h3: clamp(1.125rem, 1.5vw, 1.5rem);
  --text-body: clamp(0.9375rem, 1.1vw, 1.125rem);
  --text-small: clamp(0.8125rem, 0.9vw, 0.875rem);
  --text-micro: 0.75rem;
}
```

### Règles typographiques

- **Titres** : toujours `font-family: var(--font-display)`, `font-weight: 700`, `text-transform: none` (pas de uppercase sauf tags/labels).
- **Letter-spacing titres** : `-0.02em`
- **Letter-spacing labels/tags** : `0.08em` + `text-transform: uppercase` + `font-size: var(--text-micro)`
- **Line-height titres** : `1.05–1.15`
- **Line-height body** : `1.6–1.7`
- **Pas d'italique** — utiliser le rouge ou le weight pour l'emphase.

---

## 4. SPACING & LAYOUT

### Système de spacing (base 8px)

```css
:root {
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2.5rem;
  --space-2xl: 4rem;
  --space-3xl: 6rem;
  --space-section: 8rem;
}
```

### Grille

- **Container max-width** : `1200px`
- **Padding latéral** : `clamp(1.5rem, 5vw, 4rem)`
- **Grille interne** : 12 colonnes, gap `var(--space-lg)`
- **Sur mobile** : single column, padding `1.25rem`

### Règles de layout

- **Asymétrie contrôlée** : titres et thumbnails peuvent saigner vers le bord.
- **Espacement vertical généreux** : minimum `var(--space-section)` entre sections.
- **Border-radius** : `2px` maximum, ou `0`.
- **Pas de drop shadow classique** : glow rouge uniquement.

---

## 5. COMPOSANTS UI

Voir implémentation dans `src/styles/components.css` : `.cta-primary`, `.cta-secondary`, `.card`, `.testimonial`, `.stat-number`, `.stat-label`, `.badge`, carousel.

**Règle CTA** : outline par défaut, fond au hover. Pas de bouton rempli par défaut.

---

## 6. EFFETS & MOTION

- Easing : `cubic-bezier(0.25, 0, 0, 1)` — pas de linear, pas de ease générique.
- Glow : `.glow-crimson`, `.glow-crimson-strong`
- Reveal scroll : `.reveal` / `.reveal.visible` + Intersection Observer (pas de lib lourde)
- **Pas de scroll hijacking**, pas de parallax lourd.
- Stagger entre éléments : `0.08s`
- Thumbnails portfolio : scale `1.02` sur l'image au hover, pas sur la card entière.

---

## 7. IMAGES & MÉDIAS

### Thumbnails portfolio

- **Format** : 16:9 strict
- **Traitement** : aucun filtre CSS
- **Au hover** : scale léger + overlay `--overlay-dark`

### Logo / Marque

- Wordmark **CreaMinia** en Neue Haas Display Bold
- Casse : `CreaMinia` — C et M majuscules. Jamais tout en majuscule, jamais tout en minuscule.

### Favicon

- Lettres **CM** en Neue Haas Display Bold, blanc `#F5F0EE` sur fond `--accent-primary` (`#8B0012`)
- Fichier : `public/favicon.svg`

---

## 8. HERO SECTION — SPÉCIFICATIONS

### Structure (top → bottom)

1. **Wordmark** : `CreaMinia` — `--text-hero`, centré
2. **Headline** : « Des miniatures pensées pour le clic » — mot **clic** en `--text-accent`
3. **Badge** : « Livré en 48h » — `.badge`, uppercase micro
4. **CTA** : « Réserver un slot » — `.cta-primary`, outline
5. **Thumbnail carousel** : 2 rangées, scroll opposé, items dupliqués en DOM pour boucle infinie

### Layout hero

```
┌─────────────────────────────────────────────┐
│              CreaMinia                      │  ← wordmark
│     Des miniatures pensées                  │  ← headline
│           pour le clic                      │    "clic" en accent
│            ┌──────────┐                     │
│            │ Livré 48h│                     │  ← badge
│            └──────────┘                     │
│         [ RÉSERVER UN SLOT ]                │  ← CTA outline
│  ┌─────┐ ┌─────┐ ┌─────┐ ← ← ←           │  ← row 1 scroll left
│  ┌─────┐ ┌─────┐ ┌─────┐ → → →           │  ← row 2 scroll right
└─────────────────────────────────────────────┘
```

### Thumbnail carousel

- `.carousel-track` : `animation: scroll-left 30s linear infinite`
- `.carousel-track.reverse` : `scroll-right 35s`
- `.carousel-item` : `320px`, `aspect-ratio: 16/9`, `border-radius: 2px`
- Dupliquer `[...items, ...items]` dans le DOM pour éviter les trous

---

## 9. DO / DON'T

### DO ✓

- Fond quasi-noir avec micro-touches rouge en glow
- Neue Haas Display sur tous les titres
- CTA outline avec hover fill
- Espacement vertical massif
- Border-radius 0–2px
- Stats en rouge accent
- Testimonials avec gradient rouge subtil

### DON'T ✗

- Gradient bleu, violet, pastel
- Glassmorphism / blur
- Bento grid
- Border-radius > 4px
- Drop shadows grises
- Blanc pur (#fff) sur texte
- Uppercase sur titres principaux
- Plus de 2 polices
- Animations lourdes / scroll hijack
- Fond gris neutre froid

---

## 10. STRUCTURE FICHIERS

```
/public
  /fonts
    NeueHaasDisplayBold.ttf
  /images/thumbnails/
  favicon.svg

/src
  /styles
    variables.css
    global.css
    components.css
    animations.css
  /components
    Hero.tsx
    ThumbnailCarousel.tsx
  /data
    carousel-images.ts
  /app
    layout.tsx
    page.tsx
    globals.css
```

---

## 11. RESET & BASE CSS

Voir `src/styles/global.css` pour le reset complet, `body`, `h1–h3`, `::selection`, `.container`, `.section`, `.hero`.
