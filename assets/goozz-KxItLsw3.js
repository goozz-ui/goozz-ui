var e=`/* Goozz UI tokens. GENERATED from src/tokens/tokens.json by scripts/build-tokens.mjs. Do not edit. */

:root {
  --gz-radius-sm: 8px;
  --gz-radius-md: 12px; /* buttons, inputs */
  --gz-radius-lg: 16px; /* cards, toasts */
  --gz-radius-xl: 22px; /* dialogs */
  --gz-radius-full: 999px; /* switches, avatars, progress */
  --gz-border-thin: 2px; /* badges, small chips, in-game HUD */
  --gz-border-thick: 3px; /* buttons, inputs, cards */
  --gz-border-frame: 5px; /* dialog frame */
  --gz-depth-overlay: 10px; /* raised wall of a modal dialog */
  --gz-depth-lift: 7px; /* height of a raised block: its solid side wall */
  --gz-depth-lift-hover: 9px;
  --gz-depth-lift-sm: 5px;
  --gz-depth-press: 1px; /* what is left of the wall while pressed */
  --gz-shadow-rim: inset 0 2px 0 rgb(255 255 255 / 0.65), inset 0 6px 10px -4px rgb(255 255 255 / 0.24); /* sculpted rim light and soft top dome highlight */
  --gz-shadow-bevel: inset 0 -4px 0 rgb(0 0 0 / 0.18), inset 0 -10px 12px -8px rgb(0 0 0 / 0.14); /* sculpted lower lip curvature */
  --gz-shadow-well: inset 0 2px 3px rgb(0 0 0 / 0.18), inset 0 8px 14px -4px rgb(0 0 0 / 0.15), inset 0 -1px 0 rgb(255 255 255 / 0.28); /* carved sunken wells: inputs, tracks, slots */
  --gz-shadow-plastic: linear-gradient(166deg, rgb(255 255 255 / 0.36) 0%, rgb(255 255 255 / 0.14) 32%, rgb(255 255 255 / 0.02) 56%, rgb(0 0 0 / 0.11) 100%); /* satin soft-plastic dome overlay, layered over the face colour */
  --gz-shadow-specular: linear-gradient(90deg, rgb(255 255 255 / 0.72) 0%, rgb(255 255 255 / 0.36) 72%, transparent 100%); /* soft tapered specular glint, top left */
  --gz-space-1: 4px;
  --gz-space-2: 8px;
  --gz-space-3: 12px;
  --gz-space-4: 16px;
  --gz-space-5: 20px;
  --gz-space-6: 24px;
  --gz-space-8: 32px;
  --gz-space-10: 40px;
  --gz-space-12: 48px;
  --gz-layout-max: 1400px; /* maximum outer width of a page container */
  --gz-layout-gutter: clamp(var(--gz-space-4), 5vw, var(--gz-space-12)); /* fluid page padding before safe-area insets */
  --gz-layout-column: 16rem; /* preferred minimum width of an auto-fit grid column */
  --gz-size-touch: 44px; /* minimum touch target */
  --gz-size-control-sm: 36px;
  --gz-size-control-md: 48px;
  --gz-size-control-lg: 56px;
  --gz-font-family: "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif; /* Goozz Sans Text (SIL OFL 1.1): the default face (Plastic, Liquid Glass); Latin, Latin Extended-A and full Vietnamese. Goozz Paper under data-material=paper or pencil or data-font=paper */
  --gz-font-family-display: "Goozz Sans Display", "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif; /* large headings, 24px and up: Goozz Sans Display (Goozz Paper under the Paper material) */
  --gz-font-family-paper: "Goozz Paper", ui-rounded, system-ui, sans-serif; /* Goozz Paper (SIL OFL 1.1): the hand-drawn rounded face of the Paper material */
  --gz-font-weight-regular: 400;
  --gz-font-weight-thin: 200; /* display only, 24px and up */
  --gz-font-weight-strong: 700; /* numeric readouts and small labels that must stay legible when small */
  --gz-font-weight-heavy: 800; /* economy numbers and game labels */
  --gz-font-size-xs: 12px; /* absolute minimum */
  --gz-font-size-sm: 14px; /* minimum for body copy */
  --gz-font-size-md: 16px;
  --gz-font-size-lg: 20px;
  --gz-font-size-xl: 24px;
  --gz-font-size-2xl: 32px;
  --gz-font-size-3xl: 44px;
  --gz-font-line-height: 1.45; /* roomy line height for stacked diacritics and multilingual labels */
  --gz-font-line-height-heading: 1.3; /* card, dialog, accordion and table titles */
  --gz-font-line-height-tight: 1.2; /* single-line control labels */
  --gz-motion-enter: 220ms;
  --gz-motion-exit: 140ms;
  --gz-motion-layout: 220ms;
  --gz-motion-stagger: 40ms;
  --gz-motion-press: 80ms;
  --gz-motion-hover: 140ms;
  --gz-motion-stripes: 900ms;
  --gz-motion-sweep: 1400ms;
  --gz-motion-pending: 700ms;
  --gz-motion-pulse: 1100ms;
  --gz-motion-accent: 520ms;
  --gz-motion-idle: 2400ms;
  --gz-motion-spin: 800ms;
  --gz-motion-instant: 80ms;
  --gz-motion-fast: 140ms; /* hover, press */
  --gz-motion-base: 220ms; /* toggles, tabs, tooltips */
  --gz-motion-slow: 360ms; /* dialogs, toasts, progress */
  --gz-motion-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --gz-motion-ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1); /* toy-like overshoot; USS: ease-out-back */
  --gz-motion-ease-spring: cubic-bezier(0.5, 1.8, 0.4, 0.8); /* stronger overshoot for pops */
  --gz-feedback-hover-brightness: 1.06; /* filter brightness of a hovered block */
  --gz-feedback-hover-saturate: 1.08; /* filter saturation of a hovered plastic block */
  --gz-feedback-hover-rise: 2px; /* how far a hovered block lifts off its wall */
  --gz-feedback-press-brightness: 0.95; /* filter brightness while pressed */
  --gz-feedback-press-squash-x: 1.02; /* soft plastic squashes sideways while pressed */
  --gz-feedback-press-squash-y: 0.97;
  --gz-feedback-pending-saturate: 0.92;
  --gz-feedback-pending-drop: 2px; /* how far a pending block sinks while working */
  --gz-glass-fill-alpha: 0.2; /* clear controls: white veil over the backdrop */
  --gz-glass-fill-alpha-dark: 0.28; /* dark palettes dim with ink instead (Apple: dimming layer) */
  --gz-glass-fill-hover-alpha: 0.3;
  --gz-glass-fill-hover-alpha-dark: 0.1;
  --gz-glass-tint: 82%; /* colour kept on prominent glass: primary, success, danger */
  --gz-glass-tint-soft: 62%; /* colour kept on reward, secondary and badge glass */
  --gz-glass-tint-info: 92%; /* the info hue needs more colour to keep AA */
  --gz-glass-board: 72%; /* surface colour kept on regular glass: dialog, sheet, popover, menu, toast, card, alert, table, calendar */
  --gz-glass-deepen: 70%; /* share of the face kept before the rest is mixed toward --gz-text, so light text stays AA */
  --gz-glass-track: 45%; /* surface-sunken kept in segmented-control and tab trays */
  --gz-glass-sheen-alpha: 0.32; /* top stop of the glass sheen */
  --gz-glass-sheen-fade: 55%; /* where the sheen has faded out */
  --gz-glass-hover-brightness: 1.06;
  --gz-glass-hover-saturate: 1.1;
  --gz-glass-press-scale: 1.06; /* glass swells like a drop instead of sinking */
  --gz-glass-press-brightness: 1.12;
  --gz-glass-press-saturate: 1.2;
  --gz-glass-board-radius-extra: 6px; /* added to --gz-radius-lg on glass cards */
  --gz-paper-cta-contrast: 6; /* label on a pencilled CTA: WCAG ratio the painter solves for (AA is 4.5, specks lighten the face) */
  --gz-paper-label-floor: 5; /* 3D: no texel under a label gets worse than this ratio */
  --radius: var(--gz-radius-md);
}

[data-motion-profile="core"] {
  --gz-motion-press: 80ms;
  --gz-motion-hover: 140ms;
  --gz-motion-enter: 220ms;
  --gz-motion-exit: 140ms;
  --gz-motion-layout: 220ms;
  --gz-motion-stagger: 40ms;
  --gz-motion-instant: var(--gz-motion-press);
  --gz-motion-fast: var(--gz-motion-hover);
  --gz-motion-base: var(--gz-motion-layout);
  --gz-motion-slow: var(--gz-motion-enter);
}

:where([data-slot="game-shell"]),[data-motion-profile="game"] {
  --gz-motion-press: 100ms;
  --gz-motion-hover: 180ms;
  --gz-motion-enter: 360ms;
  --gz-motion-exit: 180ms;
  --gz-motion-layout: 300ms;
  --gz-motion-stagger: 60ms;
  --gz-motion-instant: var(--gz-motion-press);
  --gz-motion-fast: var(--gz-motion-hover);
  --gz-motion-base: var(--gz-motion-layout);
  --gz-motion-slow: var(--gz-motion-enter);
}

[data-motion-profile="spatial"] {
  --gz-motion-press: 120ms;
  --gz-motion-hover: 160ms;
  --gz-motion-enter: 280ms;
  --gz-motion-exit: 160ms;
  --gz-motion-layout: 260ms;
  --gz-motion-stagger: 40ms;
  --gz-motion-instant: var(--gz-motion-press);
  --gz-motion-fast: var(--gz-motion-hover);
  --gz-motion-base: var(--gz-motion-layout);
  --gz-motion-slow: var(--gz-motion-enter);
}

:where([data-material="business"]),[data-motion-profile="business"] {
  --gz-motion-press: 100ms;
  --gz-motion-hover: 120ms;
  --gz-motion-enter: 180ms;
  --gz-motion-exit: 120ms;
  --gz-motion-layout: 200ms;
  --gz-motion-stagger: 24ms;
  --gz-motion-instant: var(--gz-motion-press);
  --gz-motion-fast: var(--gz-motion-hover);
  --gz-motion-base: var(--gz-motion-layout);
  --gz-motion-slow: var(--gz-motion-enter);
}

/* default palette: village */
:root {
  color-scheme: light;
  --gz-page: #F3E7C9;
  --gz-page-sky: #BFE3EE;
  --gz-surface: #FBF4E2;
  --gz-surface-top: #FFFAF0;
  --gz-surface-bottom: #F5EAD0;
  --gz-surface-wall: #C9A979;
  --gz-surface-sunken: #E8D7AE;
  --gz-text: #3B2618;
  --gz-text-muted: #6B4E36;
  --gz-text-inverse: #FFF8E7;
  --gz-outline: #5A3A28;
  --gz-outline-soft: #8A5B3C;
  --gz-primary: #B04A2C;
  --gz-primary-wall: #8C3920;
  --gz-primary-text: #FFF8E7;
  --gz-secondary: #E9C77E;
  --gz-secondary-wall: #C9A35A;
  --gz-secondary-text: #3B2618;
  --gz-success: #4F7330;
  --gz-success-wall: #3A5622;
  --gz-success-text: #FFF8E7;
  --gz-success-bright: #8DB84A;
  --gz-reward: #E2A93A;
  --gz-reward-wall: #B9832A;
  --gz-reward-text: #3B2618;
  --gz-danger: #9E3A2C;
  --gz-danger-wall: #76281E;
  --gz-danger-text: #FFF8E7;
  --gz-info: #5D7486;
  --gz-info-text: #FFF8E7;
  --gz-warning: #886014;
  --gz-accent: #BFE3EE;
  --gz-accent-text: #3B2618;
  --gz-tint-success: #EEF5DD;
  --gz-tint-info: #E3EBF0;
  --gz-tint-danger: #F7E1D8;
  --gz-tint-warning: #F6E5C0;
  --gz-ring: #B04A2C;
  --gz-overlay: rgb(59 38 24 / 0.55);
  --gz-contact: rgb(59 38 24 / 0.38);
  --gz-tooltip: #5A3A28;
  --gz-tooltip-text: #F3E7C9;
  --gz-icon-primary: #F3C6A6;
  --gz-icon-secondary: #F2D68E;
  --gz-icon-accent: #F2BDB8;
  --gz-icon-soft: #BFE3EE;
}

/* follow the system dark setting unless a palette or a named/light theme pack is set */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]):not([data-palette]),
  :root[data-theme="goozz"]:not([data-palette]) {
    color-scheme: dark;
    --gz-page: #1B1828;
    --gz-page-sky: #272247;
    --gz-surface: #2C2740;
    --gz-surface-top: #363050;
    --gz-surface-bottom: #262236;
    --gz-surface-wall: #151222;
    --gz-surface-sunken: #1F1B2E;
    --gz-text: #F3E7C9;
    --gz-text-muted: #C5B79A;
    --gz-text-inverse: #1B1828;
    --gz-outline: #0C0A14;
    --gz-outline-soft: #4A4266;
    --gz-primary: #E9A23B;
    --gz-primary-wall: #A86C1E;
    --gz-primary-text: #24160A;
    --gz-secondary: #4A4266;
    --gz-secondary-wall: #2F2946;
    --gz-secondary-text: #F3E7C9;
    --gz-success: #79B85A;
    --gz-success-wall: #4D7E36;
    --gz-success-text: #14200C;
    --gz-success-bright: #9BD27A;
    --gz-reward: #F2C25A;
    --gz-reward-wall: #B48A2E;
    --gz-reward-text: #24160A;
    --gz-danger: #E07A62;
    --gz-danger-wall: #A14A36;
    --gz-danger-text: #24100A;
    --gz-info: #8FA6C9;
    --gz-info-text: #141A26;
    --gz-warning: #F2C25A;
    --gz-accent: #3D5470;
    --gz-accent-text: #F3E7C9;
    --gz-tint-success: #2F3B2E;
    --gz-tint-info: #2B3142;
    --gz-tint-danger: #3E2A2E;
    --gz-tint-warning: #3D3424;
    --gz-ring: #F2C25A;
    --gz-overlay: rgb(8 6 14 / 0.7);
    --gz-contact: rgb(0 0 0 / 0.5);
    --gz-tooltip: #F3E7C9;
    --gz-tooltip-text: #1B1828;
    --gz-icon-primary: #6F5634;
    --gz-icon-secondary: #64583A;
    --gz-icon-accent: #6E4540;
    --gz-icon-soft: #3D5470;
  }
}
:root[data-theme="dark"]:not([data-palette]) {
  color-scheme: dark;
  --gz-page: #1B1828;
  --gz-page-sky: #272247;
  --gz-surface: #2C2740;
  --gz-surface-top: #363050;
  --gz-surface-bottom: #262236;
  --gz-surface-wall: #151222;
  --gz-surface-sunken: #1F1B2E;
  --gz-text: #F3E7C9;
  --gz-text-muted: #C5B79A;
  --gz-text-inverse: #1B1828;
  --gz-outline: #0C0A14;
  --gz-outline-soft: #4A4266;
  --gz-primary: #E9A23B;
  --gz-primary-wall: #A86C1E;
  --gz-primary-text: #24160A;
  --gz-secondary: #4A4266;
  --gz-secondary-wall: #2F2946;
  --gz-secondary-text: #F3E7C9;
  --gz-success: #79B85A;
  --gz-success-wall: #4D7E36;
  --gz-success-text: #14200C;
  --gz-success-bright: #9BD27A;
  --gz-reward: #F2C25A;
  --gz-reward-wall: #B48A2E;
  --gz-reward-text: #24160A;
  --gz-danger: #E07A62;
  --gz-danger-wall: #A14A36;
  --gz-danger-text: #24100A;
  --gz-info: #8FA6C9;
  --gz-info-text: #141A26;
  --gz-warning: #F2C25A;
  --gz-accent: #3D5470;
  --gz-accent-text: #F3E7C9;
  --gz-tint-success: #2F3B2E;
  --gz-tint-info: #2B3142;
  --gz-tint-danger: #3E2A2E;
  --gz-tint-warning: #3D3424;
  --gz-ring: #F2C25A;
  --gz-overlay: rgb(8 6 14 / 0.7);
  --gz-contact: rgb(0 0 0 / 0.5);
  --gz-tooltip: #F3E7C9;
  --gz-tooltip-text: #1B1828;
  --gz-icon-primary: #6F5634;
  --gz-icon-secondary: #64583A;
  --gz-icon-accent: #6E4540;
  --gz-icon-soft: #3D5470;
}

[data-palette="village"] {
  color-scheme: light;
  --gz-page: #F3E7C9;
  --gz-page-sky: #BFE3EE;
  --gz-surface: #FBF4E2;
  --gz-surface-top: #FFFAF0;
  --gz-surface-bottom: #F5EAD0;
  --gz-surface-wall: #C9A979;
  --gz-surface-sunken: #E8D7AE;
  --gz-text: #3B2618;
  --gz-text-muted: #6B4E36;
  --gz-text-inverse: #FFF8E7;
  --gz-outline: #5A3A28;
  --gz-outline-soft: #8A5B3C;
  --gz-primary: #B04A2C;
  --gz-primary-wall: #8C3920;
  --gz-primary-text: #FFF8E7;
  --gz-secondary: #E9C77E;
  --gz-secondary-wall: #C9A35A;
  --gz-secondary-text: #3B2618;
  --gz-success: #4F7330;
  --gz-success-wall: #3A5622;
  --gz-success-text: #FFF8E7;
  --gz-success-bright: #8DB84A;
  --gz-reward: #E2A93A;
  --gz-reward-wall: #B9832A;
  --gz-reward-text: #3B2618;
  --gz-danger: #9E3A2C;
  --gz-danger-wall: #76281E;
  --gz-danger-text: #FFF8E7;
  --gz-info: #5D7486;
  --gz-info-text: #FFF8E7;
  --gz-warning: #886014;
  --gz-accent: #BFE3EE;
  --gz-accent-text: #3B2618;
  --gz-tint-success: #EEF5DD;
  --gz-tint-info: #E3EBF0;
  --gz-tint-danger: #F7E1D8;
  --gz-tint-warning: #F6E5C0;
  --gz-ring: #B04A2C;
  --gz-overlay: rgb(59 38 24 / 0.55);
  --gz-contact: rgb(59 38 24 / 0.38);
  --gz-tooltip: #5A3A28;
  --gz-tooltip-text: #F3E7C9;
  --gz-icon-primary: #F3C6A6;
  --gz-icon-secondary: #F2D68E;
  --gz-icon-accent: #F2BDB8;
  --gz-icon-soft: #BFE3EE;
}

[data-palette="meadow"] {
  color-scheme: light;
  --gz-page: #E9F0D2;
  --gz-page-sky: #CFE8D8;
  --gz-surface: #F8FBEC;
  --gz-surface-top: #FDFFF5;
  --gz-surface-bottom: #EDF3D8;
  --gz-surface-wall: #A9B97A;
  --gz-surface-sunken: #D9E4B8;
  --gz-text: #26301A;
  --gz-text-muted: #4D5A36;
  --gz-text-inverse: #FBFFF0;
  --gz-outline: #3B4724;
  --gz-outline-soft: #6B7A45;
  --gz-primary: #3F6E2A;
  --gz-primary-wall: #2D521D;
  --gz-primary-text: #FBFFF0;
  --gz-secondary: #D6E59A;
  --gz-secondary-wall: #AFC26A;
  --gz-secondary-text: #26301A;
  --gz-success: #2F6B4F;
  --gz-success-wall: #1F4D38;
  --gz-success-text: #F2FFF7;
  --gz-success-bright: #6FBF8E;
  --gz-reward: #E8C547;
  --gz-reward-wall: #BC9B2C;
  --gz-reward-text: #26301A;
  --gz-danger: #A0412E;
  --gz-danger-wall: #782D20;
  --gz-danger-text: #FFF6EE;
  --gz-info: #4F6E7E;
  --gz-info-text: #F4FBFF;
  --gz-warning: #836A10;
  --gz-accent: #CFE8D8;
  --gz-accent-text: #26301A;
  --gz-tint-success: #E2F2E6;
  --gz-tint-info: #E1EBEF;
  --gz-tint-danger: #F6E1D9;
  --gz-tint-warning: #F5F0CB;
  --gz-ring: #3F6E2A;
  --gz-overlay: rgb(38 48 26 / 0.55);
  --gz-contact: rgb(38 48 26 / 0.36);
  --gz-tooltip: #3B4724;
  --gz-tooltip-text: #E9F0D2;
  --gz-icon-primary: #CFE3B4;
  --gz-icon-secondary: #E6EDB2;
  --gz-icon-accent: #F2C7B6;
  --gz-icon-soft: #CFE8D8;
}

[data-palette="lotus"] {
  color-scheme: light;
  --gz-page: #F8E4E4;
  --gz-page-sky: #F3D3DA;
  --gz-surface: #FFF6F3;
  --gz-surface-top: #FFFBF9;
  --gz-surface-bottom: #F9E8E3;
  --gz-surface-wall: #D9A6A9;
  --gz-surface-sunken: #F0D2CF;
  --gz-text: #3D1F28;
  --gz-text-muted: #6E4352;
  --gz-text-inverse: #FFF5F7;
  --gz-outline: #5B2E3C;
  --gz-outline-soft: #8E5A68;
  --gz-primary: #B2456A;
  --gz-primary-wall: #8A3150;
  --gz-primary-text: #FFF5F7;
  --gz-secondary: #F4C3CF;
  --gz-secondary-wall: #D69AAA;
  --gz-secondary-text: #3D1F28;
  --gz-success: #4E7A43;
  --gz-success-wall: #385A30;
  --gz-success-text: #F7FFF2;
  --gz-success-bright: #8CC27A;
  --gz-reward: #EFB94B;
  --gz-reward-wall: #C28E2E;
  --gz-reward-text: #3D1F28;
  --gz-danger: #9A2F2F;
  --gz-danger-wall: #722020;
  --gz-danger-text: #FFF5F2;
  --gz-info: #5E6C8A;
  --gz-info-text: #F6F8FF;
  --gz-warning: #8E630D;
  --gz-accent: #CFE6D2;
  --gz-accent-text: #3D1F28;
  --gz-tint-success: #EAF4E4;
  --gz-tint-info: #E7EAF3;
  --gz-tint-danger: #F8DEDB;
  --gz-tint-warning: #FCEAD1;
  --gz-ring: #B2456A;
  --gz-overlay: rgb(61 31 40 / 0.55);
  --gz-contact: rgb(61 31 40 / 0.36);
  --gz-tooltip: #5B2E3C;
  --gz-tooltip-text: #F8E4E4;
  --gz-icon-primary: #F2C2CF;
  --gz-icon-secondary: #F5D79A;
  --gz-icon-accent: #F3B7C3;
  --gz-icon-soft: #CFE6D2;
}

[data-palette="river"] {
  color-scheme: light;
  --gz-page: #E2EEF2;
  --gz-page-sky: #BFE0EE;
  --gz-surface: #F7FBFC;
  --gz-surface-top: #FFFFFF;
  --gz-surface-bottom: #E9F2F5;
  --gz-surface-wall: #9CB8C4;
  --gz-surface-sunken: #D3E3EA;
  --gz-text: #1C2C36;
  --gz-text-muted: #435866;
  --gz-text-inverse: #F5FBFF;
  --gz-outline: #2B4150;
  --gz-outline-soft: #5A7586;
  --gz-primary: #2D6A92;
  --gz-primary-wall: #1F4E6D;
  --gz-primary-text: #F5FBFF;
  --gz-secondary: #EAD9AE;
  --gz-secondary-wall: #C6B07C;
  --gz-secondary-text: #1C2C36;
  --gz-success: #2F6B55;
  --gz-success-wall: #204D3D;
  --gz-success-text: #F2FFFA;
  --gz-success-bright: #6CC2A0;
  --gz-reward: #E9B54A;
  --gz-reward-wall: #BD8B2E;
  --gz-reward-text: #1C2C36;
  --gz-danger: #A33D33;
  --gz-danger-wall: #7A2A23;
  --gz-danger-text: #FFF6F4;
  --gz-info: #5A6F86;
  --gz-info-text: #F5F9FF;
  --gz-warning: #8D6411;
  --gz-accent: #C6E6D9;
  --gz-accent-text: #1C2C36;
  --gz-tint-success: #E1F2EA;
  --gz-tint-info: #E2EAF2;
  --gz-tint-danger: #F6E0DC;
  --gz-tint-warning: #F4EDD8;
  --gz-ring: #2D6A92;
  --gz-overlay: rgb(28 44 54 / 0.55);
  --gz-contact: rgb(28 44 54 / 0.34);
  --gz-tooltip: #2B4150;
  --gz-tooltip-text: #E2EEF2;
  --gz-icon-primary: #BCD7EA;
  --gz-icon-secondary: #EEDCB0;
  --gz-icon-accent: #F2C8C0;
  --gz-icon-soft: #C6E6D9;
}

[data-palette="lantern"] {
  color-scheme: dark;
  --gz-page: #1B1828;
  --gz-page-sky: #272247;
  --gz-surface: #2C2740;
  --gz-surface-top: #363050;
  --gz-surface-bottom: #262236;
  --gz-surface-wall: #151222;
  --gz-surface-sunken: #1F1B2E;
  --gz-text: #F3E7C9;
  --gz-text-muted: #C5B79A;
  --gz-text-inverse: #1B1828;
  --gz-outline: #0C0A14;
  --gz-outline-soft: #4A4266;
  --gz-primary: #E9A23B;
  --gz-primary-wall: #A86C1E;
  --gz-primary-text: #24160A;
  --gz-secondary: #4A4266;
  --gz-secondary-wall: #2F2946;
  --gz-secondary-text: #F3E7C9;
  --gz-success: #79B85A;
  --gz-success-wall: #4D7E36;
  --gz-success-text: #14200C;
  --gz-success-bright: #9BD27A;
  --gz-reward: #F2C25A;
  --gz-reward-wall: #B48A2E;
  --gz-reward-text: #24160A;
  --gz-danger: #E07A62;
  --gz-danger-wall: #A14A36;
  --gz-danger-text: #24100A;
  --gz-info: #8FA6C9;
  --gz-info-text: #141A26;
  --gz-warning: #F2C25A;
  --gz-accent: #3D5470;
  --gz-accent-text: #F3E7C9;
  --gz-tint-success: #2F3B2E;
  --gz-tint-info: #2B3142;
  --gz-tint-danger: #3E2A2E;
  --gz-tint-warning: #3D3424;
  --gz-ring: #F2C25A;
  --gz-overlay: rgb(8 6 14 / 0.7);
  --gz-contact: rgb(0 0 0 / 0.5);
  --gz-tooltip: #F3E7C9;
  --gz-tooltip-text: #1B1828;
  --gz-icon-primary: #6F5634;
  --gz-icon-secondary: #64583A;
  --gz-icon-accent: #6E4540;
  --gz-icon-soft: #3D5470;
}

[data-palette="white"] {
  color-scheme: light;
  --gz-page: #FFFFFF;
  --gz-page-sky: #FFFFFF;
  --gz-surface: #FFFFFF;
  --gz-surface-top: #FFFFFF;
  --gz-surface-bottom: #F5F5F5;
  --gz-surface-wall: #C2C2C2;
  --gz-surface-sunken: #EDEDED;
  --gz-text: #0A0A0A;
  --gz-text-muted: #565656;
  --gz-text-inverse: #FFFFFF;
  --gz-outline: #1F1F1F;
  --gz-outline-soft: #6E6E6E;
  --gz-primary: #2B2B2B;
  --gz-primary-wall: #000000;
  --gz-primary-text: #FFFFFF;
  --gz-secondary: #E6E6E6;
  --gz-secondary-wall: #B3B3B3;
  --gz-secondary-text: #0A0A0A;
  --gz-success: #1F7A45;
  --gz-success-wall: #125430;
  --gz-success-text: #FFFFFF;
  --gz-success-bright: #4CB978;
  --gz-reward: #F0B93A;
  --gz-reward-wall: #BC8A1C;
  --gz-reward-text: #0A0A0A;
  --gz-danger: #B3261E;
  --gz-danger-wall: #7F1812;
  --gz-danger-text: #FFFFFF;
  --gz-info: #4A6A8A;
  --gz-info-text: #FFFFFF;
  --gz-warning: #8A5F00;
  --gz-accent: #D6D6D6;
  --gz-accent-text: #0A0A0A;
  --gz-tint-success: #E8F5EC;
  --gz-tint-info: #EBF0F5;
  --gz-tint-danger: #FBE9E7;
  --gz-tint-warning: #FFF3D1;
  --gz-ring: #0A0A0A;
  --gz-overlay: rgb(0 0 0 / 0.5);
  --gz-contact: rgb(0 0 0 / 0.3);
  --gz-tooltip: #1F1F1F;
  --gz-tooltip-text: #FFFFFF;
  --gz-icon-primary: #D6D6D6;
  --gz-icon-secondary: #EBEBEB;
  --gz-icon-accent: #BDBDBD;
  --gz-icon-soft: #F2F2F2;
}

[data-palette="black"] {
  color-scheme: dark;
  --gz-page: #000000;
  --gz-page-sky: #000000;
  --gz-surface: #141414;
  --gz-surface-top: #1F1F1F;
  --gz-surface-bottom: #0F0F0F;
  --gz-surface-wall: #2E2E2E;
  --gz-surface-sunken: #0A0A0A;
  --gz-text: #F5F5F5;
  --gz-text-muted: #ABABAB;
  --gz-text-inverse: #0A0A0A;
  --gz-outline: #474747;
  --gz-outline-soft: #6B6B6B;
  --gz-primary: #F2F2F2;
  --gz-primary-wall: #A3A3A3;
  --gz-primary-text: #0A0A0A;
  --gz-secondary: #333333;
  --gz-secondary-wall: #1C1C1C;
  --gz-secondary-text: #F5F5F5;
  --gz-success: #5FBF80;
  --gz-success-wall: #357A4D;
  --gz-success-text: #0A0A0A;
  --gz-success-bright: #83D69F;
  --gz-reward: #F5C451;
  --gz-reward-wall: #A87F22;
  --gz-reward-text: #0A0A0A;
  --gz-danger: #F07F72;
  --gz-danger-wall: #A34438;
  --gz-danger-text: #0A0A0A;
  --gz-info: #93AECB;
  --gz-info-text: #0A0A0A;
  --gz-warning: #F5C451;
  --gz-accent: #454545;
  --gz-accent-text: #F5F5F5;
  --gz-tint-success: #14261A;
  --gz-tint-info: #182029;
  --gz-tint-danger: #2E1714;
  --gz-tint-warning: #2B2210;
  --gz-ring: #F5F5F5;
  --gz-overlay: rgb(0 0 0 / 0.72);
  --gz-contact: rgb(0 0 0 / 0.6);
  --gz-tooltip: #F5F5F5;
  --gz-tooltip-text: #0A0A0A;
  --gz-icon-primary: #5C5C5C;
  --gz-icon-secondary: #404040;
  --gz-icon-accent: #707070;
  --gz-icon-soft: #333333;
}

[data-material="plastic"]:not([data-theme]), [data-material="plastic"][data-theme="goozz"] {
  --gz-shadow-plastic: linear-gradient(166deg, rgb(255 255 255 / 0.36) 0%, rgb(255 255 255 / 0.14) 32%, rgb(255 255 255 / 0.02) 56%, rgb(0 0 0 / 0.11) 100%);
  --gz-shadow-rim: inset 0 2px 0 rgb(255 255 255 / 0.65), inset 0 6px 10px -4px rgb(255 255 255 / 0.24);
  --gz-shadow-bevel: inset 0 -4px 0 rgb(0 0 0 / 0.18), inset 0 -10px 12px -8px rgb(0 0 0 / 0.14);
  --gz-shadow-specular: linear-gradient(90deg, rgb(255 255 255 / 0.72) 0%, rgb(255 255 255 / 0.36) 72%, transparent 100%);
}

/* typeface per material (after :root, so it wins there; a data-font choice comes later and wins over it) */
[data-material="paper"], [data-material="pencil"] {
  --gz-font-family: var(--gz-font-family-paper);
  --gz-font-family-display: var(--gz-font-family-paper);
}
:where(:is([data-material="paper"], [data-material="pencil"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"])) {
  --gz-font-family: "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
  --gz-font-family-display: "Goozz Sans Display", "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
}
/* data-font: a typeface chosen over the material's */
[data-font="sans"], [data-font="sans"] [data-material]:not([data-font]) {
  --gz-font-family: "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
  --gz-font-family-display: "Goozz Sans Display", "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
}
[data-font="paper"], [data-font="paper"] [data-material]:not([data-font]) {
  --gz-font-family: var(--gz-font-family-paper);
  --gz-font-family-display: var(--gz-font-family-paper);
}
[data-font="sans"] [data-font="paper"], [data-font="sans"] [data-font="paper"] [data-material]:not([data-font]) {
  --gz-font-family: var(--gz-font-family-paper);
  --gz-font-family-display: var(--gz-font-family-paper);
}
[data-font="paper"] [data-font="sans"], [data-font="paper"] [data-font="sans"] [data-material]:not([data-font]) {
  --gz-font-family: "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
  --gz-font-family-display: "Goozz Sans Display", "Goozz Sans Text", ui-sans-serif, system-ui, sans-serif;
}
@layer base {
  :where([data-material], [data-font]) { font-family: var(--gz-font-family); }
}

:root, [data-palette], [data-theme] {
  --background: var(--gz-page);
  --foreground: var(--gz-text);
  --card: var(--gz-surface);
  --card-foreground: var(--gz-text);
  --popover: var(--gz-surface);
  --popover-foreground: var(--gz-text);
  --primary: var(--gz-primary);
  --primary-foreground: var(--gz-primary-text);
  --secondary: var(--gz-secondary);
  --secondary-foreground: var(--gz-secondary-text);
  --muted: var(--gz-surface-sunken);
  --muted-foreground: var(--gz-text-muted);
  --accent: var(--gz-accent);
  --accent-foreground: var(--gz-accent-text);
  --destructive: var(--gz-danger);
  --border: var(--gz-outline);
  --input: var(--gz-outline);
  --ring: var(--gz-ring);
}

/* ==========================================================================
   Goozz UI — component skins and motion.
   Plain class names (gz-button, gz-button--primary, …) on purpose: each block
   maps one-to-one to a Unity USS class, and the file works with or without
   Tailwind. Every colour is a palette role (--gz-primary, --gz-surface, …).

   The Goozz 3D block = plastic face (gradient over the face colour) + rim light
   + darker lower lip + solid side wall (hard shadow, wall colour) wrapped by
   the outline + soft contact shadow. Pressing sinks the block into its wall.
   [data-force="hover|active|focus"] pins a state for documentation.
   ========================================================================== */

@layer components {
  .gz-container {
    box-sizing: border-box;
    width: 100%;
    max-width: var(--gz-layout-max);
    margin-inline: auto;
    padding-left: max(var(--gz-layout-gutter), env(safe-area-inset-left, 0px));
    padding-right: max(var(--gz-layout-gutter), env(safe-area-inset-right, 0px));
  }
  :where(.gz-container, [data-slot="goozz-provider"]) { container: gz-layout / inline-size; }
  :where(.gz-stack, .gz-inline, .gz-grid) {
    --gz-gap: var(--gz-space-4);
    --gz-gap-md: var(--gz-gap);
    --gz-gap-lg: var(--gz-gap-md);
    min-width: 0;
    gap: var(--gz-gap);
  }
  .gz-stack { display: flex; flex-direction: column; }
  .gz-inline { display: flex; flex-wrap: wrap; align-items: center; --gz-gap: var(--gz-space-2); }
  .gz-grid {
    --gz-cols: repeat(auto-fit, minmax(min(100%, var(--gz-layout-column)), 1fr));
    --gz-cols-md: var(--gz-cols);
    --gz-cols-lg: var(--gz-cols-md);
    display: grid;
    grid-template-columns: var(--gz-cols);
  }
  @container gz-layout (min-width: 40rem) {
    :where(.gz-stack, .gz-inline, .gz-grid) { gap: var(--gz-gap-md); }
    .gz-grid { grid-template-columns: var(--gz-cols-md); }
  }
  @container gz-layout (min-width: 64rem) {
    :where(.gz-stack, .gz-inline, .gz-grid) { gap: var(--gz-gap-lg); }
    .gz-grid { grid-template-columns: var(--gz-cols-lg); }
  }
  [data-slot="goozz-provider"][data-density="compact"] {
    --gz-space-4: 12px; --gz-space-5: 16px; --gz-space-6: 20px;
    --gz-size-control-md: 44px;
  }
  [data-slot="goozz-provider"][data-motion="reduced"] *, [data-slot="goozz-provider"][data-motion="reduced"] *::before, [data-slot="goozz-provider"][data-motion="reduced"] *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important;
  }
  @media (pointer: coarse) {
    :root :is(.gz-button,.gz-input,.gz-select) { min-height: var(--gz-size-touch); }
  }
  :where(.gz-stack, .gz-inline, .gz-grid) > * { min-width: 0; }


  /* Scrollbars: thin and out of the way, as on macOS. Chrome, Edge and Firefox use the standard properties;
     Safari, which lacks scrollbar-color, gets the WebKit pseudo-elements. The thumb shows while the pointer is over
     the scroller or focus is inside it. :where() keeps this at zero specificity, so any app rule wins. */
  @supports (scrollbar-color: auto) {
    :where(*) { scrollbar-width: thin; scrollbar-color: transparent transparent; }
    :where(*:hover, *:focus-within) { scrollbar-color: color-mix(in srgb, var(--gz-text) 32%, transparent) transparent; }
  }
  @supports not (scrollbar-color: auto) {
    :where(*)::-webkit-scrollbar { width: 8px; height: 8px; background: transparent; }
    :where(*)::-webkit-scrollbar-thumb { border: 2px solid transparent; border-radius: 8px; background: transparent; background-clip: padding-box; }
    :where(*:hover, *:focus-within)::-webkit-scrollbar-thumb { background-color: color-mix(in srgb, var(--gz-text) 32%, transparent); }
    :where(*)::-webkit-scrollbar-corner { background: transparent; }
  }

  /* ---------- Baseline: lets the kit work without Tailwind's preflight.
     Zero-specificity :where() so any app style wins. ---------- */
  :where([class*="gz-"]), :where([class*="gz-"])::before, :where([class*="gz-"])::after { box-sizing: border-box; }
  :where(.gz-card__title, .gz-dialog__title, .gz-accordion__trigger, .gz-alert__title, .gz-table__head) { font-weight: var(--gz-font-weight-regular); }
  :where(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-toast, .gz-tooltip, .gz-dt) { font-family: var(--gz-font-family); line-height: var(--gz-font-line-height); }
  :where(.gz-badge) { align-self: center; }

  /* ---------- Button ---------- */
  .gz-button {
    --face: var(--gz-surface);
    --wall: var(--gz-surface-wall);
    --fg: var(--gz-text);
    --glow: transparent;
    --lift: var(--gz-depth-lift);
    --foot: calc(var(--lift) + 2 * var(--gz-border-thick));
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gz-space-2);
    min-height: var(--gz-size-control-md);
    min-width: var(--gz-size-touch);
    margin-bottom: calc(var(--gz-depth-lift) + 4px); /* keeps the wall and contact shadow inside the layout */
    padding: 0 var(--gz-space-5);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--face);
    color: var(--fg);
    font: inherit;
    font-size: var(--gz-font-size-md);
    line-height: var(--gz-font-line-height-tight);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    box-shadow:
      var(--gz-shadow-rim), var(--gz-shadow-bevel),
      0 var(--lift) 0 var(--wall),
      0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--lift) + 9px) 18px -6px var(--gz-contact),
      0 calc(var(--lift) + 4px) 10px -4px color-mix(in srgb, var(--glow) 28%, transparent);
    translate: 0 0;
    scale: 1;
    transition:
      translate var(--gz-motion-fast) var(--gz-motion-ease-bounce),
      scale var(--gz-motion-fast) var(--gz-motion-ease-bounce),
      box-shadow var(--gz-motion-fast) var(--gz-motion-ease-out),
      filter var(--gz-motion-fast) ease-out;
  }
  .gz-button::before { /* specular glint: sculpted satin plastic, tapered smoothly */
    content: "";
    position: absolute;
    z-index: -1;
    top: 4px;
    left: 10px;
    width: min(38%, 38px);
    height: 4px;
    border-radius: 99px;
    background: var(--gz-shadow-specular);
    pointer-events: none;
  }
  .gz-button svg { width: 1.15em; height: 1.15em; flex-shrink: 0; }
  /* The wall of a raised piece holds the pointer like its face, so a piece that rises on hover does not slip out from under a
     pointer at its foot and flicker. --foot is how far the wall, its outline included, reaches below the face. */
  :is(.gz-button:not(.gz-button--ghost), .gz-toggle, .gz-select, .gz-radio-card, .gz-card--interactive)::after {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0 0 calc(-1 * var(--foot));
  }
  .gz-button[data-force="hover"] {
    --lift: var(--gz-depth-lift-hover);
    translate: 0 calc(var(--gz-feedback-hover-rise) * -1);
    filter: brightness(var(--gz-feedback-hover-brightness)) saturate(var(--gz-feedback-hover-saturate));
    box-shadow:
      var(--gz-shadow-rim), var(--gz-shadow-bevel),
      0 var(--lift) 0 var(--wall),
      0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--lift) + 12px) 22px -6px var(--gz-contact),
      0 calc(var(--lift) + 10px) 24px -8px color-mix(in srgb, var(--glow) 52%, transparent);
  }
  @media (hover: hover) {
    .gz-button:hover:not(:disabled) {
      --lift: var(--gz-depth-lift-hover);
      translate: 0 calc(var(--gz-feedback-hover-rise) * -1);
      filter: brightness(var(--gz-feedback-hover-brightness)) saturate(var(--gz-feedback-hover-saturate));
      box-shadow:
        var(--gz-shadow-rim), var(--gz-shadow-bevel),
        0 var(--lift) 0 var(--wall),
        0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline),
        0 calc(var(--lift) + 12px) 22px -6px var(--gz-contact),
        0 calc(var(--lift) + 10px) 24px -8px color-mix(in srgb, var(--glow) 52%, transparent);
    }
  }
  .gz-button:active:not(:disabled),
  .gz-button[data-force="active"] {
    --lift: var(--gz-depth-press);
    translate: 0 calc(var(--gz-depth-lift) - var(--gz-depth-press));
    scale: var(--gz-feedback-press-squash-x) var(--gz-feedback-press-squash-y); /* a little squash, like pressing soft plastic */
    filter: brightness(var(--gz-feedback-press-brightness));
    transition-duration: var(--gz-motion-instant);
    box-shadow:
      var(--gz-shadow-well),
      0 1px 0 var(--wall),
      0 0 0 var(--gz-border-thick) var(--gz-outline),
      0 3px 4px -2px var(--gz-contact);
  }
  .gz-button[data-force="focus"] { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  /* disabled: the same shape, switched off. It sinks toward the surface it sits on: the face is mostly the sunken surface with a
     trace of its variant, the text is muted, the glow and the wall's contrast are gone. Quieter than any enabled neighbour on a
     light or a dark palette (dimming the variant face alone left a bright reward face on Lantern louder than an enabled outline). */
  .gz-button:disabled:not([data-pending="true"]),
  .gz-button[aria-disabled="true"]:not([data-pending="true"]) {
    --glow: transparent;
    --lift: var(--gz-depth-lift-sm);
    border-color: color-mix(in srgb, var(--gz-outline) 40%, var(--gz-surface-sunken));
    background: color-mix(in srgb, var(--face) 16%, var(--gz-surface-sunken));
    color: var(--gz-text-muted);
    filter: saturate(0.5);
    text-shadow: none;
    cursor: not-allowed;
    box-shadow: 0 var(--lift) 0 color-mix(in srgb, var(--gz-outline) 30%, var(--gz-surface-sunken));
  }
  .gz-button:disabled:not([data-pending="true"])::before { display: none; }
  .gz-button[data-pending="true"] {
    --lift: calc(var(--gz-depth-lift) - var(--gz-feedback-pending-drop));
    translate: 0 var(--gz-feedback-pending-drop);
    cursor: progress;
    filter: saturate(var(--gz-feedback-pending-saturate));
  }
  /* The ring stands where the label was, and the label keeps its room and its name for a screen reader. */
  .gz-button[data-pending="true"]:has(> .gz-spinner) { overflow: clip; color: transparent; text-shadow: none; }
  .gz-button[data-pending="true"] > .gz-spinner { position: absolute; inset: 0; margin: auto; color: var(--fg); }
  .gz-button[data-pending="true"] > .gz-spinner ~ * { opacity: 0; }
  .gz-button[data-error="true"] {
    border-color: var(--gz-danger);
    box-shadow:
      var(--gz-shadow-rim), var(--gz-shadow-bevel),
      0 var(--lift) 0 var(--gz-danger-wall),
      0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-danger),
      0 0 0 3px color-mix(in srgb, var(--gz-danger) 28%, transparent);
    animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1;
  }

  .gz-button--primary { --face: var(--gz-primary); --wall: var(--gz-primary-wall); --fg: var(--gz-primary-text); --glow: var(--gz-primary); text-shadow: 0 1px 0 var(--gz-primary-wall); }
  .gz-button--secondary { --face: var(--gz-secondary); --wall: var(--gz-secondary-wall); --fg: var(--gz-secondary-text); }
  .gz-button--success { --face: var(--gz-success); --wall: var(--gz-success-wall); --fg: var(--gz-success-text); --glow: var(--gz-success-bright); text-shadow: 0 1px 0 var(--gz-success-wall); }
  .gz-button--reward { --face: var(--gz-reward); --wall: var(--gz-reward-wall); --fg: var(--gz-reward-text); --glow: var(--gz-reward); }
  .gz-button--destructive { --face: var(--gz-danger); --wall: var(--gz-danger-wall); --fg: var(--gz-danger-text); --glow: var(--gz-danger); text-shadow: 0 1px 0 var(--gz-danger-wall); }
  .gz-button--outline { --face: var(--gz-surface); --wall: var(--gz-surface-wall); }
  .gz-button--ghost { /* a painted label until touched */
    --face: transparent;
    border-color: transparent;
    background: transparent;
    box-shadow: none;
    margin-bottom: 0;
  }
  .gz-button--ghost::before { display: none; }
  .gz-button--ghost[data-force="hover"] { background: color-mix(in srgb, var(--gz-secondary) 45%, transparent); translate: 0 0; box-shadow: none; }
  @media (hover: hover) { .gz-button--ghost:hover:not(:disabled) { background: color-mix(in srgb, var(--gz-secondary) 45%, transparent); translate: 0 0; box-shadow: none; } }
  .gz-button--ghost:active:not(:disabled),
  .gz-button--ghost[data-force="active"] { background: color-mix(in srgb, var(--gz-secondary) 75%, transparent); translate: 0 1px; scale: 1; box-shadow: var(--gz-shadow-well); }
  .gz-button--ghost:disabled,
  .gz-button.gz-button--ghost[aria-disabled="true"],
  .gz-button.gz-button--ghost:disabled:not([data-pending="true"]) { background: transparent; border-color: transparent; box-shadow: none; filter: none; }

  .gz-button--sm { --lift: var(--gz-depth-lift-sm); min-height: var(--gz-size-control-sm); margin-bottom: calc(var(--gz-depth-lift-sm) + 3px); padding: 0 var(--gz-space-3); font-size: var(--gz-font-size-sm); border-radius: var(--gz-radius-sm); }
  @media (hover: hover) { .gz-button--sm:hover:not(:disabled) { --lift: calc(var(--gz-depth-lift-sm) + 2px); } }
  .gz-button--sm::before { top: 3px; left: 6px; height: 3px; }
  .gz-button--lg { min-height: var(--gz-size-control-lg); padding: 0 var(--gz-space-6); font-size: var(--gz-font-size-lg); border-radius: var(--gz-radius-lg); }
  .gz-button--icon { width: var(--gz-size-control-md); padding: 0; }
  .gz-button--icon::before { width: 30%; left: 7px; }
  .gz-button--icon.gz-button--sm { width: var(--gz-size-touch); min-height: var(--gz-size-touch); }

  /* ---------- Spinner ---------- */
  .gz-spinner { display: inline-block; flex-shrink: 0; width: 1.1em; height: 1.1em; border: 3px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: gz-spin var(--gz-motion-spin) linear infinite; }

  /* ---------- Input / Textarea ---------- */
  .gz-input {
    display: block;
    width: 100%;
    min-height: var(--gz-size-control-md);
    padding: var(--gz-space-2) var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: linear-gradient(180deg, var(--gz-surface-sunken) 0, var(--gz-surface) 14px);
    color: var(--gz-text);
    font: inherit;
    font-size: var(--gz-font-size-md);
    line-height: var(--gz-font-line-height);
    box-shadow: var(--gz-shadow-well), 0 2px 0 color-mix(in srgb, var(--gz-surface-top) 70%, transparent);
    transition: box-shadow var(--gz-motion-fast) var(--gz-motion-ease-out), background var(--gz-motion-fast) ease-out;
  }
  .gz-input::placeholder { color: color-mix(in srgb, var(--gz-text-muted) 82%, var(--gz-surface)); }
  @media (hover: hover) { .gz-input:hover:not(:disabled) { background: linear-gradient(180deg, var(--gz-surface-sunken) 0, var(--gz-surface-top) 14px); } }
  /* focus: no outer ring; the well brightens and its rim takes the text colour */
  .gz-input:focus,
  .gz-input:focus-visible,
  .gz-input[data-force="focus"] {
    outline: none;
    border-color: var(--gz-text);
    background: var(--gz-surface-top);
    box-shadow: var(--gz-shadow-well);
    caret-color: var(--gz-text);
  }
  .gz-input::selection { background: color-mix(in srgb, var(--gz-reward) 45%, transparent); }
  .gz-input[aria-invalid="true"] {
    border-color: var(--gz-danger);
    box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--gz-danger) 25%, transparent);
    animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1;
  }
  .gz-input:disabled {
    background: var(--gz-surface-sunken);
    color: var(--gz-text-muted);
    border-style: dashed;
    border-color: color-mix(in srgb, var(--gz-outline) 50%, var(--gz-surface-sunken));
    cursor: not-allowed;
  }
  textarea.gz-input { min-height: 96px; resize: vertical; }
  /* a search field's clear button: the browser's own is a blue cross; this one takes the kit's muted ink */
  .gz-input[type="search"]::-webkit-search-cancel-button {
    -webkit-appearance: none; appearance: none; width: 16px; height: 16px; margin-left: var(--gz-space-2); cursor: pointer;
    background: var(--gz-text-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round'%3E%3Cpath d='M3.5 3.5l9 9M12.5 3.5l-9 9'/%3E%3C/svg%3E") center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round'%3E%3Cpath d='M3.5 3.5l9 9M12.5 3.5l-9 9'/%3E%3C/svg%3E") center / contain no-repeat;
  }
  @media (hover: hover) { .gz-input[type="search"]::-webkit-search-cancel-button:hover { background: var(--gz-text); } }

  .gz-label { display: inline-flex; align-items: center; gap: var(--gz-space-2); color: var(--gz-text); font-size: var(--gz-font-size-sm); }
  .gz-hint { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-hint--error { color: var(--gz-danger-ink); }

  /* ---------- Field: a label, a control, its hint and its message ---------- */
  .gz-field { display: grid; align-content: start; gap: var(--gz-space-2); min-width: 0; }
  .gz-field__hint, .gz-field__error { margin: 0; }
  .gz-field__required { margin-inline-start: calc(var(--gz-space-1) * -1); color: var(--gz-danger-ink); }
  .gz-field__error { animation: gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out); }

  /* ---------- Number field: the well between two keys ---------- */
  .gz-number { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: var(--gz-space-2); }
  .gz-number .gz-input { min-width: 4ch; padding-inline: var(--gz-space-2); text-align: center; font-variant-numeric: tabular-nums; }

  /* ---------- Input group: one well for an icon, the text, a unit and a button ---------- */
  .gz-input.gz-input-group { display: flex; align-items: center; gap: var(--gz-space-2); padding-block: 0; cursor: text; } /* both classes: a material sets its own padding on .gz-input */
  .gz-input-group__control { flex: 1; align-self: stretch; width: 100%; min-width: 0; padding: 0; border: 0; outline: none; background: none; color: inherit; font: inherit; }
  .gz-input-group__control::placeholder { color: color-mix(in srgb, var(--gz-text-muted) 82%, var(--gz-surface)); }
  .gz-input-group__control::-webkit-search-cancel-button { display: none; }
  .gz-input-group__addon { display: inline-flex; align-items: center; flex-shrink: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); white-space: nowrap; }
  .gz-input-group__addon svg { width: 18px; height: 18px; }
  .gz-input-group > .gz-button { flex-shrink: 0; align-self: stretch; min-height: 0; margin-block: 0; margin-inline-end: calc(var(--gz-space-2) * -1); }
  .gz-input-group > .gz-button--icon.gz-button--sm { width: 36px; min-width: 36px; }
  .gz-input-group:has(.gz-input-group__control:focus) { border-color: var(--gz-text); background: var(--gz-surface-top); box-shadow: var(--gz-shadow-well); }
  .gz-input-group:has(.gz-input-group__control[aria-invalid="true"]) { border-color: var(--gz-danger); }
  .gz-input-group:has(.gz-input-group__control:disabled) { opacity: 0.6; border-style: dashed; cursor: not-allowed; }
  .gz-input-group__control:disabled { cursor: not-allowed; }

  /* ---------- Tag input: words as chips in the well ---------- */
  .gz-input.gz-tags { flex-wrap: wrap; row-gap: 6px; padding-block: 6px; }
  .gz-tags .gz-input-group__control { flex-basis: 6ch; min-height: 30px; }
  .gz-tags__tag { min-width: 0; max-width: 100%; min-height: 30px; padding-inline-end: var(--gz-space-2); }
  .gz-tags__tag:has(.gz-tags__remove) { padding-inline-end: 0; }
  .gz-tags__text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .gz-tags__remove { display: grid; place-items: center; flex-shrink: 0; width: 26px; height: 26px; padding: 0; border: 0; border-radius: var(--gz-radius-sm); background: none; color: var(--gz-text-muted); cursor: pointer; }
  .gz-tags__remove svg { width: 13px; height: 13px; }
  @media (hover: hover) { .gz-tags__remove:hover { color: var(--gz-danger-ink); } }
  .gz-tags__remove:active { scale: 0.86; }
  .gz-tags__remove:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -2px; }
  .gz-tags__tag[data-fresh] { animation: gz-pop var(--gz-motion-base) var(--gz-motion-ease-out); }

  /* ---------- File upload: a dashed well, and a row for each file ---------- */
  .gz-input.gz-dropzone {
    position: relative; display: grid; justify-items: center; gap: var(--gz-space-1); padding: var(--gz-space-6) var(--gz-space-4);
    border-color: var(--gz-text-muted); border-style: dashed; text-align: center; cursor: pointer;
  }
  .gz-dropzone > svg { width: 28px; height: 28px; margin-bottom: var(--gz-space-1); color: var(--gz-text-muted); transition: translate var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-dropzone[data-over], .gz-dropzone:has(:focus-visible) { border-color: var(--gz-text); background: var(--gz-surface-top); }
  .gz-input.gz-dropzone[data-over] { border-style: solid; }
  .gz-dropzone[data-over] > svg { translate: 0 -4px; color: var(--gz-text); }
  @media (hover: hover) { .gz-dropzone:hover:not(:has(:disabled)) > svg { translate: 0 -2px; } }
  .gz-dropzone:active:not(:has(:disabled)) > svg { translate: 0 2px; }
  .gz-dropzone:has([aria-invalid="true"]) { border-color: var(--gz-danger); }
  .gz-dropzone:has(:disabled) { opacity: 0.6; cursor: not-allowed; }
  .gz-files { display: grid; gap: var(--gz-space-1); margin: 0; padding: 0; list-style: none; }
  .gz-files__item { display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center; column-gap: var(--gz-space-3); row-gap: 2px; min-height: 56px; animation: gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out); }
  .gz-files__item > svg { grid-row: span 2; width: 22px; height: 22px; color: var(--gz-text-muted); }
  .gz-files__thumb { grid-row: span 2; width: 32px; height: 32px; border-radius: var(--gz-radius-sm); object-fit: cover; }
  .gz-files:has(.gz-files__thumb) .gz-files__item > svg { margin-inline: 5px; } /* names stay in one column */
  .gz-files__name { align-self: end; overflow: hidden; font-size: var(--gz-font-size-sm); text-overflow: ellipsis; white-space: nowrap; }
  .gz-files__item:not(:has(.gz-files__note)) .gz-files__name { grid-row: span 2; align-self: center; }
  .gz-files__note { grid-column: 2; grid-row: 2; align-self: start; }
  .gz-files__note.gz-progress { margin-top: var(--gz-space-1); }
  .gz-files__item > .gz-button { grid-column: 4; grid-row: 1 / span 2; margin: 0; }
  .gz-files__done { grid-column: 3; grid-row: 1 / span 2; display: grid; color: var(--gz-success); }
  .gz-files__done svg { width: 20px; height: 20px; }

  /* ---------- Rating: stars that light up to the pointer ---------- */
  .gz-rating { display: inline-flex; --star: 32px; }
  .gz-rating__star { position: relative; display: grid; place-items: center; flex-shrink: 0; width: var(--star); height: var(--star); padding: 0; border: 0; background: none; color: var(--gz-text-muted); }
  .gz-rating__star svg { width: var(--star); height: var(--star); }
  .gz-rating__star path { fill: var(--gz-surface-sunken); stroke-width: 1.6px; }
  .gz-rating__lit { position: absolute; inset: 0; display: grid; place-items: center; color: var(--gz-outline); }
  .gz-rating__lit path { fill: var(--gz-reward); }
  button.gz-rating__star { width: calc(var(--star) + 8px); height: var(--gz-size-touch); cursor: pointer; transition: scale var(--gz-motion-fast) var(--gz-motion-ease-bounce); }
  button.gz-rating__star:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -4px; border-radius: var(--gz-radius-sm); }
  @media (hover: hover) {
    button.gz-rating__star:is(:hover, :has(~ .gz-rating__star:hover)):not(:disabled) > svg path { fill: color-mix(in srgb, var(--gz-reward) 55%, var(--gz-surface-sunken)); }
  }
  button.gz-rating__star:active:not(:disabled) { scale: 0.88; }
  button.gz-rating__star:disabled { opacity: 0.55; cursor: not-allowed; }
  .gz-rating__star[data-landed] { animation: gz-squish var(--gz-motion-base) var(--gz-motion-ease-out) calc(var(--gz-index, 0) * var(--gz-motion-stagger)) backwards; }

  /* ---------- Copy button: the copy icon turns into a check ---------- */
  .gz-copy { display: inline-grid; place-items: center; }
  .gz-copy > svg { grid-area: 1 / 1; transition: opacity var(--gz-motion-base) var(--gz-motion-ease-out), scale var(--gz-motion-base) var(--gz-motion-ease-out), filter var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-button:not([data-copied]) .gz-copy > svg:last-child, .gz-button[data-copied] .gz-copy > svg:first-child { opacity: 0; scale: 0.4; filter: blur(3px); }

  /* ---------- Date picker: the select's block, with the calendar as its board ---------- */
  .gz-select.gz-datepicker[data-state] svg { rotate: none; }
  .gz-datepicker__board { z-index: 50; outline: none; transform-origin: var(--radix-popover-content-transform-origin); animation: gz-pop var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-datepicker__board[data-state="closed"] { animation: gz-fade-out var(--gz-motion-fast) ease-in forwards; }

  /* ---------- Stepper: numbered discs on a line; a narrow place stands them under each other ---------- */
  .gz-stepper { container: gz-stepper / inline-size; width: 100%; }
  .gz-stepper__list { display: grid; margin: 0; padding: 0; list-style: none; isolation: isolate; }
  .gz-stepper__step { position: relative; padding-bottom: var(--gz-space-5); }
  .gz-stepper__step:last-child { padding-bottom: 0; }
  .gz-stepper__step:not(:last-child)::after { /* the line on to the next step */
    content: ""; position: absolute; z-index: -1; inset: 34px auto 0 16px; width: 3px; background: var(--gz-outline-soft); transition: background-color var(--gz-motion-base) ease-out;
  }
  .gz-stepper__step[data-state="done"]::after { background: var(--gz-success); }
  .gz-stepper__row { display: flex; gap: var(--gz-space-3); width: 100%; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; }
  button.gz-stepper__row { cursor: pointer; border-radius: var(--gz-radius-sm); }
  button.gz-stepper__row:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  @media (hover: hover) { button.gz-stepper__row:hover .gz-stepper__title { text-decoration: underline; text-underline-offset: 4px; } }
  button.gz-stepper__row:active .gz-stepper__marker { scale: 0.9; }
  .gz-stepper__marker {
    display: grid; place-items: center; flex-shrink: 0; width: 34px; height: 34px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 50%;
    background: var(--gz-surface); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums;
    transition: background-color var(--gz-motion-base) ease-out, color var(--gz-motion-base) ease-out, scale var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  .gz-stepper__marker svg { width: 16px; height: 16px; }
  .gz-stepper__step[data-state="current"] .gz-stepper__marker { background: var(--gz-primary); color: var(--gz-primary-text); }
  .gz-stepper__step[data-state="done"] .gz-stepper__marker { background: var(--gz-success); color: var(--gz-success-text); }
  .gz-stepper__text { display: grid; align-content: start; gap: 2px; min-width: 0; padding-top: 6px; }
  .gz-stepper__title { font-size: var(--gz-font-size-md); line-height: var(--gz-font-line-height-tight); }
  .gz-stepper__step[data-state="next"] .gz-stepper__title { color: var(--gz-text-muted); }
  @container gz-stepper (min-width: 32rem) {
    .gz-stepper__list { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
    .gz-stepper__step { padding: 0 var(--gz-space-2); }
    .gz-stepper__step:not(:last-child)::after { inset: 16px auto auto 50%; width: 100%; height: 3px; }
    .gz-stepper__row { flex-direction: column; align-items: center; text-align: center; gap: var(--gz-space-1); }
  }

  /* ---------- Checkbox ---------- */
  .gz-checkbox {
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-sm);
    background: var(--gz-surface);
    color: var(--gz-success-text);
    box-shadow: var(--gz-shadow-well);
    cursor: pointer;
    transition: background var(--gz-motion-fast) ease-out, scale var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  .gz-checkbox:active:not(:disabled) { scale: 0.9; }
  .gz-checkbox[data-state="checked"] {
    background: var(--gz-shadow-plastic), var(--gz-success);
    box-shadow: var(--gz-shadow-rim), inset 0 -3px 0 rgb(0 0 0 / 0.2), 0 3px 0 var(--gz-success-wall), 0 3px 0 2px var(--gz-outline);
  }
  .gz-checkbox[data-state="checked"]:where([data-acted]) { animation: gz-jelly var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-checkbox svg { width: 18px; height: 18px; }
  .gz-checkbox:where([data-acted]) svg { animation: gz-stamp var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-checkbox:disabled { opacity: 0.55; cursor: not-allowed; }
  .gz-checkbox[data-pending="true"] { opacity: 1; cursor: progress; filter: saturate(0.85); }
  .gz-checkbox[data-error="true"] { border-color: var(--gz-danger); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gz-danger) 26%, transparent); animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1; }

  /* ---------- Card ---------- */
  .gz-card {
    display: flex;
    flex-direction: column;
    gap: var(--gz-space-4);
    padding: var(--gz-space-5);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 38%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 88%, #fff),
      inset 0 8px 14px -8px rgb(255 255 255 / 0.24),
      inset 0 -6px 0 rgb(0 0 0 / 0.06),
      0 var(--gz-depth-lift) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--gz-depth-lift) + 12px) 24px -8px var(--gz-contact),
      0 4px 10px -4px color-mix(in srgb, var(--gz-contact) 55%, transparent);
    transition: translate var(--gz-motion-base) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-card--interactive { --foot: calc(var(--gz-depth-lift) + 2 * var(--gz-border-thick)); position: relative; isolation: isolate; cursor: pointer; }
  @media (hover: hover) {
    .gz-card--interactive:hover {
      --foot: calc(var(--gz-depth-lift) + 4px + 2 * var(--gz-border-thick));
      translate: 0 -4px;
      box-shadow:
        inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 92%, #fff),
        inset 0 8px 14px -8px rgb(255 255 255 / 0.28),
        inset 0 -6px 0 rgb(0 0 0 / 0.06),
        0 calc(var(--gz-depth-lift) + 2px) 0 var(--gz-surface-wall),
        0 calc(var(--gz-depth-lift) + 2px) 0 var(--gz-border-thick) var(--gz-outline),
        0 calc(var(--gz-depth-lift) + 18px) 30px -8px var(--gz-contact),
        0 6px 14px -4px color-mix(in srgb, var(--gz-contact) 60%, transparent);
    }
  }
  .gz-card--interactive:is([aria-checked="true"], [aria-pressed="true"], [aria-selected="true"]) { outline: 3px solid var(--gz-ring); outline-offset: 4px; }
  .gz-card--interactive:active { translate: 0 3px; transition-duration: var(--gz-motion-instant); }
  .gz-card__title { margin: 0; font-size: var(--gz-font-size-lg); line-height: var(--gz-font-line-height-heading); }
  .gz-card__description { margin: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }

  /* ---------- Badge ---------- */
  .gz-badge {
    --face: var(--gz-reward);
    --fg: var(--gz-reward-text);
    display: inline-flex;
    align-items: center;
    gap: var(--gz-space-1);
    padding: 2px var(--gz-space-3);
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-sm);
    background: var(--gz-shadow-plastic), var(--face);
    color: var(--fg);
    font-size: var(--gz-font-size-sm);
    line-height: 1.4;
    white-space: nowrap;
    box-shadow: inset 0 2px 0 rgb(255 255 255 / 0.4), inset 0 -2px 0 rgb(0 0 0 / 0.14), 0 3px 0 var(--gz-outline), 0 7px 8px -4px var(--gz-contact);
  }
  .gz-badge img, .gz-badge svg { width: 1.1em; height: 1.1em; }
  .gz-badge--reward { --face: var(--gz-reward); --fg: var(--gz-reward-text); }
  .gz-badge--primary { --face: var(--gz-primary); --fg: var(--gz-primary-text); }
  .gz-badge--secondary { --face: var(--gz-secondary); --fg: var(--gz-secondary-text); }
  .gz-badge--success { --face: var(--gz-success); --fg: var(--gz-success-text); }
  .gz-badge--info { --face: var(--gz-info); --fg: var(--gz-info-text); }
  .gz-badge--accent { --face: var(--gz-accent); --fg: var(--gz-accent-text); }
  .gz-badge--destructive { --face: var(--gz-danger); --fg: var(--gz-danger-text); }
  .gz-badge--outline { --face: var(--gz-surface); --fg: var(--gz-text); background: var(--face); box-shadow: none; }
  .gz-badge--bounce { animation: gz-bob 1.6s ease-in-out infinite; }

  /* ---------- Display text ---------- */
  .gz-display {
    /* A light face on every palette: the surface on a light one, the text colour (cream) on a dark one. */
    --face: light-dark(var(--gz-surface), var(--gz-text));
    --edge: var(--gz-outline);
    display: inline-block;
    font-family: var(--gz-font-family);
    font-weight: 900;
    line-height: 0.95;
    letter-spacing: 0.01em;
    color: var(--face);
    /* Longhands, so the outline is in em and grows with any font size. */
    -webkit-text-stroke-width: max(3px, 0.075em);
    -webkit-text-stroke-color: var(--edge);
    paint-order: stroke fill;
    text-shadow: 0 0.07em 0 var(--edge);
    white-space: nowrap;
  }
  .gz-display--md { font-size: 2.25rem; }
  .gz-display--lg { font-size: 3.5rem; }
  .gz-display--xl { font-size: 5rem; }
  .gz-display--hero { font-size: clamp(4rem, 12vw, 10rem); }
  .gz-display--reward { --face: var(--gz-reward); }
  .gz-display--primary { --face: var(--gz-primary); --edge: var(--gz-primary-wall); }
  .gz-display--success { --face: var(--gz-success-bright); --edge: var(--gz-success-wall); }
  .gz-display--info { --face: var(--gz-accent); --edge: var(--gz-outline); }

  /* ---------- Goozz Frame: drawn one frame at a time ---------- */
  /* The kit's transitions and keyframe animations run on the wall clock; inside a frame everything moves from its time. */
  .gz-frame { position: relative; }
  [data-gz-motion="frame"] *,
  [data-gz-motion="frame"] *::before,
  [data-gz-motion="frame"] *::after { transition: none !important; animation: none !important; }

  /* ---------- Game moments ---------- */
  /* Moments are drawn from a clock (see useMoment); they fill the nearest positioned parent. Sizes inside them use
     --gz-moment-u, one hundredth of the moment's own width times the scale prop. */
  .gz-speed-lines { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; color: color-mix(in srgb, var(--gz-surface-top) 55%, transparent); }
  .gz-speed-lines polygon, .gz-speed-lines rect { fill: currentColor; }
  .gz-flash { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen; background: color-mix(in srgb, var(--gz-surface-top) 55%, white); }
  .gz-flash[data-tone="reward"] { background: color-mix(in srgb, var(--gz-reward) 45%, white); }

  /* Character portrait: a static SVG face. Skin, hair and topper colours are overridable per portrait. */
  .gz-portrait {
    --portrait-skin: color-mix(in oklab, var(--gz-reward) 40%, white);
    --portrait-hair: color-mix(in oklab, var(--gz-outline) 80%, var(--gz-primary-wall));
    --portrait-topper: var(--gz-primary);
    --portrait-band: var(--gz-primary-wall);
    --portrait-leaf: var(--gz-success-bright);
    --portrait-cheek: color-mix(in oklab, var(--gz-danger) 40%, var(--portrait-skin));
    display: inline-block; flex: none; aspect-ratio: 1; line-height: 0;
  }
  .gz-portrait svg { display: block; overflow: visible; }
  .gz-portrait svg * { stroke-linejoin: round; stroke-linecap: round; }
  .gz-portrait__skin { fill: var(--portrait-skin); stroke: var(--gz-outline); }
  .gz-portrait__hair { fill: var(--portrait-hair); stroke: var(--gz-outline); }
  .gz-portrait__topper { fill: var(--portrait-topper); stroke: var(--gz-outline); }
  .gz-portrait__band { fill: var(--portrait-band); stroke: var(--gz-outline); }
  .gz-portrait__leaf { fill: var(--portrait-leaf); stroke: var(--gz-outline); }
  .gz-portrait__stem { stroke: var(--gz-success-wall); fill: none; }
  .gz-portrait__ink { fill: var(--gz-outline); stroke: none; }
  .gz-portrait__line { fill: none; stroke: var(--gz-outline); }
  .gz-portrait__glint { fill: white; stroke: none; }
  .gz-portrait__mouth { fill: var(--gz-primary-wall); stroke: var(--gz-outline); }
  .gz-portrait__cheek { fill: var(--portrait-cheek); stroke: none; }
  .gz-portrait__drop { fill: color-mix(in oklab, var(--gz-info) 35%, white); stroke: var(--gz-outline); }
  .gz-portrait--framed {
    padding: 6%; border-radius: 50%; box-sizing: border-box;
    background: var(--gz-surface);
    border: calc(var(--gz-border-thick) * 1.5) solid var(--gz-outline);
    box-shadow: 0 calc(var(--gz-depth-lift) * 1.5) 0 var(--gz-primary-wall);
  }

  /* Cut-in: a diagonal band with a wall, a portrait ring and a big title. Sizes come from --gz-moment-u, which is
     declared on the band (a child) so that cqw resolves against this container. The slide uses \`translate\`. */
  .gz-cutin { position: absolute; inset: 0; overflow: hidden; pointer-events: none; container-type: inline-size; }
  .gz-cutin[data-tone="secondary"] .gz-cutin__bg { background: var(--gz-secondary); }
  .gz-cutin[data-tone="secondary"] .gz-cutin__band::after { background: var(--gz-secondary-wall); }
  .gz-cutin[data-tone="success"] .gz-cutin__bg { background: var(--gz-success); }
  .gz-cutin[data-tone="success"] .gz-cutin__band::after { background: var(--gz-success-wall); }
  .gz-cutin[data-tone="info"] .gz-cutin__bg { background: var(--gz-info); }
  .gz-cutin[data-tone="info"] .gz-cutin__band::after { background: var(--gz-outline); }
  .gz-cutin[data-tone="reward"] .gz-cutin__bg { background: var(--gz-reward); }
  .gz-cutin[data-tone="reward"] .gz-cutin__band::after { background: var(--gz-reward-wall); }
  .gz-cutin[data-tone="danger"] .gz-cutin__bg { background: var(--gz-danger); }
  .gz-cutin[data-tone="danger"] .gz-cutin__band::after { background: var(--gz-danger-wall); }
  .gz-cutin__band { --gz-moment-u: calc(1cqw * var(--gz-moment-scale, 1)); position: absolute; left: -10cqw; width: 120cqw; height: calc(var(--gz-moment-u) * 26); margin-top: calc(var(--gz-moment-u) * -13); transform: skewY(-6deg); }
  .gz-cutin[data-side="right"] .gz-cutin__band { transform: skewY(6deg); }
  .gz-cutin__bg { position: absolute; inset: 0; overflow: hidden; background: var(--gz-primary); border-block: calc(var(--gz-moment-u) * 1.1) solid var(--gz-outline); }
  .gz-cutin__band::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: calc(var(--gz-moment-u) * 1.4); background: var(--gz-primary-wall); }
  .gz-cutin .gz-speed-lines { color: color-mix(in srgb, var(--gz-surface-top) 35%, transparent); }
  .gz-cutin__content { position: absolute; inset: 0; display: flex; align-items: center; gap: calc(var(--gz-moment-u) * 3); padding-inline: calc(10cqw + var(--gz-moment-u) * 4); transform: skewY(6deg); }
  .gz-cutin[data-side="right"] .gz-cutin__content { flex-direction: row-reverse; text-align: right; transform: skewY(-6deg); }
  .gz-cutin[data-side="right"] .gz-cutin__badges { justify-content: flex-end; }
  .gz-cutin__portrait { flex: none; width: calc(var(--gz-moment-u) * 19); aspect-ratio: 1; }
  .gz-cutin__text { display: flex; flex-direction: column; gap: calc(var(--gz-moment-u) * 1.2); min-width: 0; }
  .gz-cutin__badges { display: flex; flex-wrap: nowrap; gap: calc(var(--gz-moment-u) * 1); font-size: calc(var(--gz-moment-u) * 2.6); }
  .gz-cutin__badges .gz-badge { font-size: inherit; }
  .gz-cutin__title { font-size: calc(var(--gz-moment-u) * 9); }

  /* Parallax scene: layers that a camera pans, zooms, rolls and tilts by depth. The camera is set by inline translate, rotate and
     scale on each layer (not transform), so a layer keeps its own transform free. The stage is perspective for the 2.5D tilt. */
  .gz-parallax {
    --gz-parallax-blur: 0.3cqw; /* one step of a layer's blur */
    position: relative; overflow: hidden; isolation: isolate; container-type: inline-size;
    width: 100%; aspect-ratio: 16 / 9; background: var(--gz-page-sky);
    border-radius: var(--gz-radius-lg);
  }
  .gz-parallax__stage { position: absolute; inset: 0; perspective: 160cqw; }
  .gz-parallax__tilt { position: absolute; inset: 0; transform-style: preserve-3d; }
  .gz-parallax__layer { position: absolute; inset: 0; transform-origin: 50% 50%; pointer-events: none; }
  .gz-parallax__layer > * { pointer-events: auto; }
  .gz-parallax__layer[data-blur] { filter: blur(calc(var(--gz-parallax-blur) * var(--gz-parallax-blur-steps, 1))); }
  .gz-parallax__layer > svg { display: block; width: 100%; height: 100%; overflow: visible; }

  /* Paper tear: the outgoing scene is clipped along a ragged edge (inline clip-path) that travels across the incoming one.
     The edge is drawn in a 100 by 100 box stretched over the scene; its strokes keep their pixel width. */
  .gz-paper-tear { position: relative; overflow: hidden; isolation: isolate; width: 100%; aspect-ratio: 16 / 9; }
  .gz-paper-tear__scene { position: absolute; inset: 0; }
  .gz-paper-tear__out { z-index: 1; }
  .gz-paper-tear__edge { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; overflow: visible; }
  .gz-paper-tear__edge path { fill: none; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .gz-paper-tear__shadow { stroke: color-mix(in srgb, var(--gz-outline) 28%, transparent); stroke-width: calc(var(--gz-space-2) * 2.25); }
  .gz-paper-tear__rim { stroke: var(--gz-surface-top); stroke-width: calc(var(--gz-space-2) * 1.75); }
  .gz-paper-tear__fibre { stroke: color-mix(in srgb, var(--gz-text) 38%, var(--gz-surface-top)); stroke-width: var(--gz-border-thin); stroke-dasharray: 3 5; }

  /* Combo counter: a raised badge; the pop scales the inner span, and the badge grows with the parent's font size. */
  .gz-combo { display: inline-flex; }
  .gz-combo__pop { display: inline-block; transform-origin: center; }
  .gz-combo__badge { font-size: 1.1em; padding: 0.15em 0.8em; font-weight: 900; }

  /* Scoreboard: a compact card face (the box-shadow stack of .gz-card) with two scores that bump on change. */
  .gz-scoreboard {
    display: inline-flex;
    padding: var(--gz-space-2) var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 38%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    font-weight: 900;
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 88%, #fff),
      inset 0 8px 14px -8px rgb(255 255 255 / 0.24),
      inset 0 -6px 0 rgb(0 0 0 / 0.06),
      0 var(--gz-depth-lift) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--gz-depth-lift) + 12px) 24px -8px var(--gz-contact),
      0 4px 10px -4px color-mix(in srgb, var(--gz-contact) 55%, transparent);
  }
  .gz-scoreboard__row { display: flex; align-items: center; gap: var(--gz-space-3); white-space: nowrap; }
  .gz-scoreboard__name { font-size: 1.1em; text-transform: uppercase; color: var(--gz-primary); }
  .gz-scoreboard__name[data-tone="info"] { color: var(--gz-info); }
  .gz-scoreboard__name[data-tone="success"] { color: var(--gz-success); }
  .gz-scoreboard__name[data-tone="reward"] { color: var(--gz-reward-text); }
  .gz-scoreboard__score { display: inline-flex; align-items: baseline; gap: 0.15em; font-size: 1.5em; min-width: 3.2em; justify-content: center; font-variant-numeric: tabular-nums; }
  .gz-scoreboard__score > span { display: inline-block; }

  /* Skill charge: a full-panel special move. The gradient and speed lines use palette roles only. --gz-moment-u is
     declared on the stage (a child) so that cqw resolves against .gz-charge, the container. */
  .gz-charge { position: absolute; inset: 0; overflow: hidden; pointer-events: none; container-type: inline-size; }
  .gz-charge__bg { position: absolute; inset: 0; background: radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--gz-reward) 45%, white) 0%, var(--gz-reward) 38%, var(--gz-primary) 100%); }
  .gz-charge .gz-speed-lines { color: color-mix(in srgb, var(--gz-surface-top) 55%, transparent); }
  .gz-charge__stage { --gz-moment-u: calc(1cqw * var(--gz-moment-scale, 1)); position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--gz-moment-u) * 2.5); }
  .gz-charge__portrait { width: calc(var(--gz-moment-u) * 24); aspect-ratio: 1; }
  .gz-charge__name { display: flex; flex-direction: column; align-items: center; gap: calc(var(--gz-moment-u) * 0.3); text-align: center; }
  .gz-charge__line { font-size: calc(var(--gz-moment-u) * 7.5); }
  .gz-charge__power { display: flex; align-items: center; gap: calc(var(--gz-moment-u) * 2); width: calc(var(--gz-moment-u) * 70); font-size: calc(var(--gz-moment-u) * 2.4); }
  .gz-charge__power .gz-badge { font-size: inherit; }
  .gz-charge__power .gz-progress { flex: 1; }
  .gz-charge__percent { min-width: 3.4em; justify-content: center; font-variant-numeric: tabular-nums; }

  /* Confetti: paper bits drawn from the clock. The root is the container; --gz-moment-u is declared on the field (a
     child) so that cqw resolves against the root. Each bit has an outline in the outline colour. */
  .gz-confetti { --gz-confetti-u: calc(1cqw * max(var(--gz-moment-scale, 1), 1)); position: absolute; inset: 0; overflow: hidden; pointer-events: none; container-type: inline-size; }
  .gz-confetti__field { position: absolute; inset: 0; }
  .gz-confetti__bit { position: absolute; border: min(1px, calc(var(--gz-confetti-u) * 0.15)) solid var(--gz-outline); border-radius: calc(var(--gz-confetti-u) * 0.25); }

  /* Victory banner: letters that rise, pop and bob, with a confetti burst behind and a slot for a card under them. The
     letter's font-size is set on the letter too, so the rise in \`em\` is measured from the letter's own size. */
  .gz-banner { position: absolute; inset: 0; overflow: hidden; pointer-events: none; container-type: inline-size; }
  .gz-banner__inner { --gz-moment-u: calc(1cqw * var(--gz-moment-scale, 1)); position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--gz-moment-u) * 3); }
  .gz-banner__letters { display: flex; justify-content: center; gap: calc(var(--gz-moment-u) * 0.5); }
  .gz-banner__letter { display: inline-block; font-size: calc(var(--gz-moment-u) * 19); }
  .gz-banner__space { display: inline-block; width: calc(var(--gz-moment-u) * 6); }
  .gz-banner__text { font-size: calc(var(--gz-moment-u) * 19); }
  .gz-banner__slot { pointer-events: auto; transform-origin: top center; }

  /* ---------- Progress ---------- */
  .gz-progress {
    position: relative;
    width: 100%;
    height: 22px;
    overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
  }
  .gz-progress__fill {
    --fill: var(--gz-reward);
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background:
      linear-gradient(180deg, rgb(255 255 255 / 0.55) 0 22%, rgb(255 255 255 / 0.12) 40%, transparent 60%, rgb(0 0 0 / 0.16) 100%),
      repeating-linear-gradient(-45deg, transparent 0 8px, rgb(255 255 255 / 0.18) 8px 16px) 0 0 / 22.63px 22.63px,
      var(--fill);
    box-shadow: 2px 0 0 var(--gz-outline);
    transition: transform var(--gz-motion-slow) var(--gz-motion-ease-bounce);
    animation: gz-stripes var(--gz-motion-stripes) linear infinite;
  }
  .gz-progress--success .gz-progress__fill { --fill: var(--gz-success-bright); }
  .gz-progress--primary .gz-progress__fill { --fill: var(--gz-primary); }
  .gz-progress--danger .gz-progress__fill { --fill: var(--gz-danger); }
  .gz-progress--sm { height: 14px; border-width: var(--gz-border-thin); }
  .gz-progress[data-complete="true"] .gz-progress__fill { animation: gz-stripes var(--gz-motion-stripes) linear infinite, gz-glint var(--gz-motion-sweep) ease-in-out infinite; }
  .gz-progress[data-pending="true"] .gz-progress__fill {
    width: 45%;
    animation: gz-stripes var(--gz-motion-pending) linear infinite, gz-indeterminate var(--gz-motion-sweep) var(--gz-motion-ease-out) infinite;
  }
  .gz-progress[data-error="true"] {
    border-color: var(--gz-danger);
    box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--gz-danger) 24%, transparent);
  }

  /* ---------- Switch ---------- */
  .gz-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    width: 64px;
    height: 36px;
    padding: 0 3px;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
    cursor: pointer;
    transition: background var(--gz-motion-base) ease-out;
  }
  .gz-switch[data-state="checked"] { background: linear-gradient(180deg, color-mix(in srgb, var(--gz-success-bright) 70%, #000) 0, var(--gz-success-bright) 45%); }
  .gz-switch:disabled:not([data-pending="true"]) { opacity: 0.55; border-style: dashed; background-clip: padding-box; cursor: not-allowed; }
  .gz-switch[data-pending="true"] { cursor: progress; filter: saturate(0.85); }
  .gz-switch[data-pending="true"] .gz-switch__thumb { animation: gz-pulse-soft var(--gz-motion-pulse) ease-in-out infinite; }
  .gz-switch[data-error="true"] {
    border-color: var(--gz-danger);
    box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--gz-danger) 26%, transparent);
    animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1;
  }
  .gz-switch__thumb {
    display: block;
    width: 24px;
    height: 24px;
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: radial-gradient(circle at 35% 28%, #fff 0 18%, var(--gz-surface) 42%, var(--gz-surface-sunken) 100%);
    box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.12), 0 3px 0 var(--gz-outline), 0 6px 6px -2px var(--gz-contact);
    translate: 0 -2px;
    transition: translate var(--gz-motion-base) var(--gz-motion-ease-bounce), scale var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  .gz-switch:active:not(:disabled) .gz-switch__thumb { scale: 1.14 0.9; }
  .gz-switch[data-state="checked"] .gz-switch__thumb { translate: 28px -2px; }
  /* data-acted: a hand has moved it. A control that is already on when the page or a dialog opens rests. */
  .gz-switch[data-state="checked"]:where([data-acted]) .gz-switch__thumb { animation: gz-squish var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-switch[data-state="unchecked"]:where([data-acted]) .gz-switch__thumb { animation: gz-squish-2 var(--gz-motion-base) var(--gz-motion-ease-out); }

  /* ---------- Slider ---------- */
  .gz-slider { position: relative; display: flex; align-items: center; width: 100%; height: 44px; touch-action: none; user-select: none; }
  .gz-slider[data-disabled]:not([data-pending="true"]) { opacity: 0.55; }
  .gz-slider[data-pending="true"] { cursor: progress; }
  .gz-slider[data-pending="true"] .gz-slider__thumb { cursor: progress; animation: gz-pulse-soft var(--gz-motion-pulse) ease-in-out infinite; }
  .gz-slider[data-error="true"] .gz-slider__track {
    border-color: var(--gz-danger);
    box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--gz-danger) 25%, transparent);
  }
  .gz-slider[data-error="true"] .gz-slider__range { background: var(--gz-danger); }
  .gz-slider__track {
    position: relative;
    flex-grow: 1;
    height: 16px;
    overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
  }
  .gz-slider__range { position: absolute; height: 100%; background: linear-gradient(180deg, rgb(255 255 255 / 0.5) 0 25%, transparent 55%, rgb(0 0 0 / 0.15) 100%), var(--gz-reward); }
  .gz-slider__thumb {
    display: block;
    width: 32px;
    height: 32px;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: radial-gradient(circle at 35% 28%, #fff 0 18%, var(--gz-surface) 42%, var(--gz-surface-sunken) 100%);
    box-shadow: inset 0 -4px 0 rgb(0 0 0 / 0.12), 0 4px 0 var(--gz-outline), 0 8px 8px -3px var(--gz-contact);
    cursor: grab;
    transition: scale var(--gz-motion-fast) var(--gz-motion-ease-bounce), translate var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-slider__thumb:hover { scale: 1.1; } }
  .gz-slider__thumb:active { cursor: grabbing; scale: 1.12 0.92; translate: 0 2px; }

  /* ---------- Tabs (raised indicator slides between triggers) ---------- */
  .gz-tabs__list {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    gap: var(--gz-space-1);
    max-width: 100%;
    padding: 7px var(--gz-space-1) 9px;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .gz-tabs__indicator {
    position: absolute;
    z-index: -1;
    top: 4px;
    left: 0;
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--gz-surface);
    box-shadow: var(--gz-shadow-rim), inset 0 -3px 0 rgb(0 0 0 / 0.08), 0 4px 0 var(--gz-outline), 0 8px 8px -4px var(--gz-contact);
    transition: translate var(--gz-motion-slow) var(--gz-motion-ease-bounce), width var(--gz-motion-slow) var(--gz-motion-ease-bounce), height var(--gz-motion-slow) var(--gz-motion-ease-bounce);
    pointer-events: none;
  }
  .gz-tabs__trigger {
    display: inline-flex;
    align-items: center;
    gap: var(--gz-space-2);
    min-height: var(--gz-size-touch);
    padding: 0 var(--gz-space-4);
    border: var(--gz-border-thin) solid transparent;
    border-radius: var(--gz-radius-md);
    background: transparent;
    color: var(--gz-text-muted);
    font: inherit;
    font-size: var(--gz-font-size-sm);
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--gz-motion-fast), translate var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  .gz-tabs__trigger img, .gz-tabs__trigger svg { width: 26px; height: 26px; object-fit: contain; }
  @media (hover: hover) { .gz-tabs__trigger:hover { color: var(--gz-text); } }
  .gz-tabs__trigger[data-state="active"] { color: var(--gz-text); translate: 0 -3px; }
  .gz-tabs__list:not([data-measured]) .gz-tabs__trigger[data-state="active"] { /* fallback until the indicator is measured */
    border-color: var(--gz-outline);
    background: var(--gz-surface);
    box-shadow: 0 4px 0 var(--gz-outline);
  }
  .gz-tabs__trigger:active:not(:disabled) { translate: 0 1px; }
  .gz-tabs__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
  .gz-tabs__content { padding-top: var(--gz-space-4); }
  .gz-tabs__content[data-state="active"] { animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out); }

  /* ---------- Avatar ---------- */
  .gz-avatar {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-accent);
    box-shadow: 0 4px 0 var(--gz-outline), 0 10px 8px -5px var(--gz-contact);
    transition: rotate var(--gz-motion-base) var(--gz-motion-ease-bounce), translate var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-avatar:hover { rotate: -6deg; translate: 0 -2px; } }
  .gz-avatar--sm { width: 36px; height: 36px; border-width: var(--gz-border-thin); }
  .gz-avatar--lg { width: 72px; height: 72px; }
  .gz-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .gz-avatar__fallback {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 35% 25%, color-mix(in srgb, var(--gz-secondary) 55%, #fff) 0 15%, var(--gz-secondary) 55%, var(--gz-secondary-wall) 100%);
    color: var(--gz-secondary-text);
    font-size: var(--gz-font-size-md);
  }
  .gz-avatar--sm .gz-avatar__fallback { font-size: var(--gz-font-size-sm); }
  .gz-avatar--lg .gz-avatar__fallback { font-size: var(--gz-font-size-xl); }

  /* ---------- Tooltip: a little wooden tag that swings in ---------- */
  .gz-tooltip {
    z-index: 50;
    max-width: 260px;
    padding: var(--gz-space-2) var(--gz-space-3);
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-sm);
    background: linear-gradient(180deg, color-mix(in srgb, var(--gz-tooltip) 82%, #fff) 0, var(--gz-tooltip) 60%);
    color: var(--gz-tooltip-text);
    font-size: var(--gz-font-size-sm);
    line-height: 1.4;
    box-shadow: inset 0 2px 0 rgb(255 255 255 / 0.18), 0 4px 0 var(--gz-outline), 0 10px 10px -6px var(--gz-contact);
    transform-origin: var(--radix-tooltip-content-transform-origin, top center);
    animation: gz-swing var(--gz-motion-slow) var(--gz-motion-ease-out);
  }
  .gz-tooltip[data-state="closed"] { animation: gz-fade-out var(--gz-motion-fast) ease-in forwards; }
  .gz-tooltip[data-state="instant-open"] { animation: none; } /* moving on to the next trigger: the tag is already out */
  .gz-tooltip__arrow { fill: var(--gz-tooltip); }

  /* ---------- Dialog: a framed board that bounces in ---------- */
  .gz-overlay {
    position: fixed;
    inset: 0;
    z-index: 50;
    background: var(--gz-overlay);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
    animation: gz-fade-in var(--gz-motion-base) ease-out;
  }
  @media (prefers-reduced-transparency: reduce) {
    .gz-overlay { -webkit-backdrop-filter: none; backdrop-filter: none; }
  }
  .gz-overlay[data-state="closed"] { animation: gz-fade-out var(--gz-motion-base) ease-in forwards; }
  /* One layer (50) for all that floats: what opens last lies on top, a menu over the dialog it is in. */
  .gz-dialog {
    position: fixed;
    z-index: 50;
    left: 50%;
    top: 50%;
    display: grid;
    gap: var(--gz-space-4);
    width: calc(100% - 32px);
    max-width: 440px;
    max-height: calc(100dvh - 48px);
    overflow-y: auto;
    padding: var(--gz-space-6) var(--gz-space-5) var(--gz-space-5);
    border: var(--gz-border-frame) solid var(--gz-outline);
    border-radius: var(--gz-radius-xl);
    background: linear-gradient(180deg, var(--gz-surface-top) 0, var(--gz-page) 52%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 0 0 4px var(--gz-outline-soft),
      inset 0 8px 0 4px rgb(255 255 255 / 0.3),
      inset 0 -8px 0 4px rgb(0 0 0 / 0.14),
      0 var(--gz-depth-overlay) 0 var(--gz-outline),
      0 28px 42px -10px var(--gz-contact),
      0 8px 16px -6px color-mix(in srgb, var(--gz-contact) 60%, transparent);
    translate: -50% -50%;
    animation: gz-bounce-in var(--gz-motion-slow) var(--gz-motion-ease-out);
  }
  .gz-dialog[data-state="closed"] { animation: gz-drop-out var(--gz-motion-base) ease-in forwards; }
  .gz-dialog--static { position: relative; z-index: 0; left: auto; top: auto; width: 100%; translate: none; animation: none; }
  .gz-dialog__title { margin: 0; font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-xl); line-height: var(--gz-font-line-height-heading); }
  .gz-dialog__description { margin: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-dialog__close { position: absolute; top: 10px; right: 10px; }

  /* ---------- Toast (sonner, unstyled) ---------- */
  .gz-toast {
    display: flex;
    align-items: center;
    gap: var(--gz-space-3);
    width: min(360px, calc(100vw - 32px));
    padding: var(--gz-space-3) var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: var(--gz-shadow-plastic), var(--tone, var(--gz-surface));
    color: var(--gz-text);
    font-family: var(--gz-font-family);
    font-size: var(--gz-font-size-sm);
    box-shadow: var(--gz-shadow-rim), inset 0 -4px 0 rgb(0 0 0 / 0.07), 0 6px 0 var(--gz-outline), 0 16px 16px -8px var(--gz-contact);
  }
  /* not gz-pop: sonner measures a toast's height as it mounts, and a scaled-down toast was measured short (stacked toasts then
     opened up at 60% of their height on hover). The entrance squashes the width only. */
  [data-sonner-toast][data-mounted="true"].gz-toast { animation: gz-toast-in var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-toast [data-title], .gz-toast__title { font-size: var(--gz-font-size-md); }
  .gz-toast [data-description], .gz-toast__description { color: var(--gz-text-muted); }
  .gz-toast [data-icon], .gz-toast__icon { width: 32px; height: 32px; margin: 0; flex-shrink: 0; }
  .gz-toast [data-icon] > *, .gz-toast__icon > * { width: 100%; height: 100%; }
  .gz-toast--success { --tone: var(--gz-tint-success); }
  .gz-toast--warning, .gz-toast--info { --tone: var(--gz-tint-info); }
  .gz-toast--error { --tone: var(--gz-tint-danger); }

  /* ---------- Separator: a carved groove ---------- */
  .gz-separator { flex-shrink: 0; border: 0; background: var(--gz-outline-soft); box-shadow: 0 1px 0 color-mix(in srgb, var(--gz-surface-top) 80%, transparent); }
  .gz-separator[data-orientation="horizontal"] { width: 100%; height: 2px; }
  .gz-separator[data-orientation="vertical"] { width: 2px; height: 100%; box-shadow: 1px 0 0 color-mix(in srgb, var(--gz-surface-top) 80%, transparent); }

  /* ---------- Table: a board with a sunken header strip ---------- */
  .gz-table-wrap {
    position: relative;
    width: 100%;
    overflow-x: auto;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: var(--gz-surface);
    /* A shade at the side that has more columns: the two local covers scroll with the table and hide it at either end. */
    background-image:
      linear-gradient(90deg, var(--gz-surface) 30%, transparent), linear-gradient(-90deg, var(--gz-surface) 30%, transparent),
      linear-gradient(90deg, var(--gz-contact), transparent), linear-gradient(-90deg, var(--gz-contact), transparent);
    background-position: 0 0, 100% 0, 0 0, 100% 0;
    background-size: 40px 100%, 40px 100%, 14px 100%, 14px 100%;
    background-repeat: no-repeat;
    background-attachment: local, local, scroll, scroll;
    box-shadow: 0 var(--gz-depth-lift-sm) 0 var(--gz-surface-wall), 0 var(--gz-depth-lift-sm) 0 var(--gz-border-thick) var(--gz-outline), 0 calc(var(--gz-depth-lift-sm) + 8px) 14px -6px var(--gz-contact);
    margin-bottom: calc(var(--gz-depth-lift-sm) + 4px);
  }
  .gz-table { width: 100%; border-collapse: collapse; font-size: var(--gz-font-size-sm); caption-side: bottom; }
  .gz-table__caption { padding: var(--gz-space-3); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-table__header { background: var(--gz-surface); }
  .gz-table__head { height: 44px; padding: 0 var(--gz-space-3); border-bottom: 2px solid var(--gz-outline); background: var(--gz-surface); color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); font-weight: inherit; text-align: left; white-space: nowrap; }
  .gz-table__head.is-num .gz-table__sort { margin-left: 0; margin-right: -6px; }
  .gz-table__cell { padding: var(--gz-space-3); vertical-align: middle; }
  /* A row header (<th scope="row">) in the body reads as a cell of its row, not as the column header strip. */
  .gz-table__body .gz-table__head { height: auto; padding: var(--gz-space-3); border-bottom: 0; background: transparent; color: var(--gz-text); font-size: var(--gz-font-size-sm); white-space: normal; }
  @media (max-width: 520px) { .gz-table :is(.gz-table__head, .gz-table__cell) { padding-inline: 6px; } }
  .gz-table__row { border-bottom: 2px solid color-mix(in srgb, var(--gz-surface-sunken) 80%, transparent); transition: background var(--gz-motion-fast) ease-out; }
  .gz-table__body .gz-table__row:last-child { border-bottom: 0; }
  @media (hover: hover) { .gz-table__body .gz-table__row:hover { background: color-mix(in srgb, var(--gz-secondary) 22%, transparent); } }
  .gz-table__row[data-state="selected"] { background: color-mix(in srgb, var(--gz-reward) 26%, transparent); }
  .gz-table__footer { background: var(--gz-surface-sunken); box-shadow: inset 0 2px 0 var(--gz-outline); }
  .gz-table .is-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .gz-table__sort { position: relative; display: inline-flex; align-items: center; gap: 4px; padding: 4px 6px; margin-left: -6px; border: 0; border-radius: var(--gz-radius-sm); background: transparent; color: inherit; font: inherit; cursor: pointer; }
  :is(.gz-table__sort, .gz-table--data .gz-checkbox)::after { content: ""; position: absolute; inset: -10px; } /* a finger gets 44px */
  @media (hover: hover) { .gz-table__sort:hover { background: var(--gz-surface); color: var(--gz-text); } }
  .gz-table__sort svg { width: 14px; height: 14px; transition: rotate var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-table__sort[data-dir="desc"] svg { rotate: 180deg; }
  .gz-table__sort[data-dir="none"] svg { display: none; } /* arrow on the active column only */

  /* ---------- Data table (frozen edges, sticky header, toolbar, facets, pager) ---------- */
  .gz-dt { display: grid; gap: var(--gz-space-3); width: 100%; min-width: 0; }
  .gz-dt__toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); }
  .gz-dt__search { position: relative; flex: 1 1 180px; max-width: 320px; }
  .gz-dt__search svg { position: absolute; z-index: 1; left: 12px; top: 50%; width: 18px; height: 18px; translate: 0 -50%; color: var(--gz-text-muted); pointer-events: none; } /* z-index: the field after it paints a face (glass blur, paper drawing) that would otherwise cover the icon */
  .gz-dt__search .gz-input { min-height: 40px; padding-left: 38px; font-size: var(--gz-font-size-sm); }
  .gz-dt__facet {
    display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 12px;
    border: var(--gz-border-thin) dashed var(--gz-outline-soft); border-radius: var(--gz-radius-md);
    background: var(--gz-surface); color: var(--gz-text); font: inherit; font-size: var(--gz-font-size-sm); white-space: nowrap; cursor: pointer;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-dt__facet:hover { translate: 0 -1px; border-color: var(--gz-outline); } }
  .gz-dt__facet[data-active] { border-style: solid; border-color: var(--gz-outline); box-shadow: 0 3px 0 var(--gz-outline); }
  .gz-dt__facet svg { width: 16px; height: 16px; color: var(--gz-text-muted); }
  .gz-dt__facet-values { display: inline-flex; gap: 4px; padding-left: 6px; border-left: 2px solid var(--gz-surface-sunken); }
  .gz-dt__chip { padding: 0 6px; border-radius: 6px; background: var(--gz-secondary); color: var(--gz-secondary-text); font-size: var(--gz-font-size-xs); line-height: 20px; }
  .gz-dt__total { margin-left: auto; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .gz-dt__action.gz-button { margin-bottom: 4px; }
  .gz-dt__pop { width: 260px; padding: var(--gz-space-2); }
  .gz-dt__pop-search { min-height: 38px; margin-bottom: var(--gz-space-2); font-size: var(--gz-font-size-sm); }
  .gz-dt__pop-list { display: grid; max-height: 260px; overflow-y: auto; }
  .gz-dt__pop-item { display: flex; align-items: center; gap: var(--gz-space-2); min-height: 40px; padding: 0 var(--gz-space-2); border-radius: var(--gz-radius-sm); font-size: var(--gz-font-size-sm); cursor: pointer; }
  @media (hover: hover) { .gz-dt__pop-item:hover { background: color-mix(in srgb, var(--gz-secondary) 35%, transparent); } }
  .gz-dt__pop-item .gz-checkbox { width: 24px; height: 24px; }
  .gz-dt__count { color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-dt__pop-foot { margin-top: var(--gz-space-2); padding-top: var(--gz-space-2); border-top: 2px solid var(--gz-surface-sunken); }

  .gz-dt__widths { font-size: var(--gz-font-size-sm); }
  .gz-dt__widths summary { cursor: pointer; line-height: 44px; font-weight: 600; color: var(--gz-text-muted); }
  .gz-dt__widths-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: var(--gz-space-2) var(--gz-space-4); padding: var(--gz-space-1) 0 var(--gz-space-3); }
  .gz-dt__width-item { display: grid; grid-template-columns: 1fr auto; gap: 2px var(--gz-space-2); align-items: center; }
  .gz-dt__width-item input[type="range"] { grid-column: 1 / -1; width: 100%; min-height: 44px; accent-color: var(--gz-primary); cursor: pointer; }
  .gz-dt__width-val { color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-dt__board {
    min-width: 0; overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface);
    box-shadow: 0 var(--gz-depth-lift-sm) 0 var(--gz-surface-wall), 0 var(--gz-depth-lift-sm) 0 var(--gz-border-thick) var(--gz-outline), 0 calc(var(--gz-depth-lift-sm) + 8px) 14px -6px var(--gz-contact);
    margin-bottom: calc(var(--gz-depth-lift-sm) + 4px);
  }
  .gz-dt__scroll { overflow: auto; overscroll-behavior-x: contain; }
  .gz-dt__select-bar {
    display: flex; align-items: center; gap: var(--gz-space-3); min-height: 48px; padding: 2px var(--gz-space-2) 0 var(--gz-space-4);
    border-bottom: 2px solid var(--gz-outline); background: color-mix(in srgb, var(--gz-reward) 30%, var(--gz-surface)); font-size: var(--gz-font-size-sm);
    animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-table--data .gz-table__head { position: sticky; top: 0; z-index: 2; }
  .gz-table--data .gz-table__cell { height: 52px; padding-block: 6px; white-space: nowrap; background: var(--gz-surface); }
  .gz-table--data .gz-table__row { border-bottom: 0; }
  .gz-table--data .gz-table__cell { border-bottom: 2px solid color-mix(in srgb, var(--gz-surface-sunken) 80%, transparent); }
  .gz-table--data .gz-table__body .gz-table__row:last-child .gz-table__cell { border-bottom: 0; }
  @media (hover: hover) { .gz-table--data .gz-table__body .gz-table__row:hover { background: none; } }
  @media (hover: hover) { .gz-table--data .gz-table__body .gz-table__row:hover .gz-table__cell { background: color-mix(in srgb, var(--gz-secondary) 22%, var(--gz-surface)); } }
  .gz-table--data .gz-table__row[data-state="selected"] .gz-table__cell { background: color-mix(in srgb, var(--gz-reward) 24%, var(--gz-surface)); }
  .gz-table--data .gz-table__row.is-clickable { cursor: pointer; }
  .gz-table--data .gz-table__row.is-clickable:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -3px; }
  .gz-table--data .is-pinned { z-index: 1; }
  .gz-table--data .gz-table__head.is-pinned { z-index: 3; }
  .gz-table--data .is-pinned-edge-start { box-shadow: inset -2px 0 0 var(--gz-surface-sunken), 6px 0 8px -6px var(--gz-contact); }
  .gz-table--data .is-pinned-edge-end { box-shadow: inset 2px 0 0 var(--gz-surface-sunken), -6px 0 8px -6px var(--gz-contact); }
  .gz-table--data .gz-checkbox { position: relative; width: 24px; height: 24px; vertical-align: middle; }
  .gz-table--data .gz-checkbox svg { width: 15px; height: 15px; }
  .gz-dt__row-actions { display: flex; justify-content: flex-end; gap: 2px; }
  .gz-dt__row-actions .gz-button { margin-bottom: 0; }

  .gz-dt__state { display: flex; align-items: center; justify-content: center; gap: var(--gz-space-3); min-height: 160px; margin: var(--gz-space-2); padding: var(--gz-space-4); border: var(--gz-border-thin) dashed var(--gz-outline-soft); border-radius: var(--gz-radius-md); color: var(--gz-text-muted); white-space: normal; text-align: center; }
  .gz-dt__state--error { border-color: var(--gz-danger); color: var(--gz-text); text-align: left; }
  .gz-dt__state--error > svg { width: 24px; height: 24px; color: var(--gz-danger); flex-shrink: 0; }

  .gz-dt__pager { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-3); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-dt__pager-controls { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-3); }
  .gz-dt__size { display: inline-flex; align-items: center; gap: var(--gz-space-3); white-space: nowrap; }
  .gz-dt__size-trigger.gz-select { width: 78px; min-height: 38px; margin-bottom: 4px; font-size: var(--gz-font-size-sm); }
  .gz-dt__range { font-variant-numeric: tabular-nums; }

  /* ---------- Breadcrumb ---------- */
  .gz-breadcrumb { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0; padding: 0; list-style: none; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-breadcrumb__item { display: inline-flex; align-items: center; }
  .gz-breadcrumb__link { color: var(--gz-text-muted); text-decoration: none; border-radius: 6px; padding: 2px 4px; margin: -2px -4px; cursor: pointer; background: none; border: 0; font: inherit; }
  @media (hover: hover) { .gz-breadcrumb__link:hover { color: var(--gz-text); background: var(--gz-surface-sunken); } }
  .gz-breadcrumb__page { color: var(--gz-text); }
  .gz-breadcrumb__sep svg { width: 14px; height: 14px; }

  /* ---------- Floating boards: popover, select and menu content ---------- */
  .gz-popover, .gz-menu {
    z-index: 50;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top), var(--gz-surface) 50%, var(--gz-surface-bottom));
    color: var(--gz-text);
    box-shadow: var(--gz-shadow-rim), 0 6px 0 var(--gz-outline), 0 18px 18px -8px var(--gz-contact);
    transform-origin: var(--radix-popover-content-transform-origin, var(--radix-dropdown-menu-content-transform-origin, var(--radix-select-content-transform-origin, var(--radix-context-menu-content-transform-origin, var(--radix-hover-card-content-transform-origin, top)))));
    animation: gz-pop var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-popover[data-state="closed"], .gz-menu[data-state="closed"] { animation: gz-fade-out var(--gz-motion-fast) ease-in forwards; }
  .gz-popover { width: 300px; max-width: calc(100vw - 24px); padding: var(--gz-space-4); }
  .gz-popover__arrow { fill: var(--gz-outline); }
  .gz-menu { min-width: 200px; max-height: var(--radix-select-content-available-height, var(--radix-dropdown-menu-content-available-height, 60vh)); overflow-x: hidden; overflow-y: auto; padding: var(--gz-space-1); }
  .gz-menu__item {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--gz-space-2);
    min-height: 40px;
    padding: var(--gz-space-1) var(--gz-space-3) var(--gz-space-1) 34px;
    border: var(--gz-border-thin) solid transparent;
    border-radius: var(--gz-radius-md);
    color: var(--gz-text);
    font-size: var(--gz-font-size-sm);
    outline: none;
    cursor: pointer;
    user-select: none;
    transition: background-color var(--gz-motion-fast) ease-out;
  }
  .gz-menu__item[data-highlighted] {
    background: color-mix(in srgb, var(--gz-text) 10%, transparent);
  }
  .gz-menu__item[data-disabled] { opacity: 0.5; cursor: not-allowed; }
  .gz-menu__item--danger { color: var(--gz-danger-ink); }
  .gz-menu__item--danger[data-highlighted] { background: color-mix(in srgb, var(--gz-danger) 12%, transparent); }
  .gz-menu__indicator { position: absolute; left: 9px; display: inline-grid; place-items: center; width: 18px; height: 18px; }
  .gz-menu__indicator svg { width: 16px; height: 16px; animation: gz-stamp var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-menu__label { padding: var(--gz-space-2) var(--gz-space-3) var(--gz-space-1) 34px; color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }
  .gz-menu__separator { height: 2px; margin: var(--gz-space-1) var(--gz-space-2); background: var(--gz-surface-sunken); }
  .gz-menu__search-wrap { position: sticky; top: calc(-1 * var(--gz-space-1)); z-index: 1; margin: calc(-1 * var(--gz-space-1)) calc(-1 * var(--gz-space-1)) var(--gz-space-1); padding: var(--gz-space-2); background: inherit; border-bottom: 2px solid var(--gz-surface-sunken); }
  .gz-menu__search { display: flex; align-items: center; gap: var(--gz-space-2); height: 40px; padding: 0 var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); color: var(--gz-text-muted); }
  .gz-menu__search:focus-within { border-color: var(--gz-text); color: var(--gz-text); }
  .gz-menu__search svg { width: 16px; height: 16px; flex-shrink: 0; }
  .gz-menu__search-input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--gz-text); font: inherit; font-size: var(--gz-font-size-sm); }
  .gz-menu__search-input::-webkit-search-cancel-button { display: none; }
  .gz-menu__search-input::placeholder { color: var(--gz-text-muted); }
  .gz-menu__empty { padding: var(--gz-space-3) var(--gz-space-2) var(--gz-space-1); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); text-align: center; }
  .gz-menu__shortcut { margin-left: auto; color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }
  .gz-menu__item[data-highlighted] .gz-menu__shortcut { color: inherit; }

  /* ---------- Select trigger: a raised block with a chevron ---------- */
  .gz-select {
    --foot: 8px;
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gz-space-2);
    width: 100%;
    min-height: var(--gz-size-control-md);
    margin-bottom: 5px;
    padding: 0 var(--gz-space-3) 0 var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--gz-surface);
    color: var(--gz-text);
    font: inherit;
    font-size: var(--gz-font-size-md);
    text-align: left;
    cursor: pointer;
    box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-surface-wall), 0 3px 0 var(--gz-border-thick) var(--gz-outline);
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-select:hover { --foot: 9px; translate: 0 -1px; } }
  .gz-select[data-state="open"] { translate: 0 3px; box-shadow: var(--gz-shadow-well), 0 1px 0 var(--gz-surface-wall), 0 0 0 var(--gz-border-thick) var(--gz-outline); }
  .gz-select[data-placeholder] { color: var(--gz-text-muted); }
  .gz-select > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* One-line truncated text clips at its padding box, and stacked Vietnamese marks on capitals (Ấ Ẫ Ử) rise above a tight line:
     the clip box grows by 0.2em each way, the layout does not (the margin takes it back). Zero specificity: a rule's own padding wins. */
  :where(.gz-select > span, .gz-tcard__name, .gz-tcard__set, .gz-craft__recipe-sub, .gz-craft__job-name, .gz-orders__customer, .gz-orders__item-name, .gz-ranks__sub, .gz-ranks__row .gz-ranks__name) { padding-block: 0.2em; margin-block: -0.2em; }
  .gz-select svg { width: 18px; height: 18px; flex-shrink: 0; rotate: 90deg; transition: rotate var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-select[data-state="open"] svg { rotate: -90deg; }
  .gz-select:disabled { opacity: 0.55; border-style: dashed; cursor: not-allowed; }
  .gz-menu--select { width: var(--radix-select-trigger-width); min-width: max(var(--radix-select-trigger-width), 180px); }

  /* ---------- Combobox: a well you type in, with the select's chevron and board ---------- */
  .gz-combobox { position: relative; }
  .gz-combobox .gz-input { padding-right: var(--gz-size-touch); text-overflow: ellipsis; }
  .gz-combobox__toggle {
    position: absolute; inset-block: 0; right: 0; display: grid; place-items: center; width: var(--gz-size-touch); padding: 0;
    border: 0; background: none; color: var(--gz-text); cursor: pointer;
  }
  .gz-combobox__toggle svg { width: 18px; height: 18px; rotate: 90deg; transition: rotate var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-combobox[data-state="open"] .gz-combobox__toggle svg { rotate: -90deg; }
  .gz-combobox__toggle:active:not(:disabled) svg { scale: 0.86; }
  .gz-combobox__toggle:disabled { color: var(--gz-text-muted); cursor: not-allowed; }
  /* at the pointer there may be little room to the edge: the words wrap, the menu does not leave the screen */
  .gz-menu--context { min-width: 160px; max-width: max(160px, var(--radix-context-menu-content-available-width)); max-height: var(--radix-context-menu-content-available-height); }
  .gz-menu--combobox { width: max(var(--radix-popover-trigger-width), 180px); max-height: min(var(--radix-popover-content-available-height), 320px); overscroll-behavior: contain; }

  /* ---------- Radio group: marbles in sunken cups ---------- */
  .gz-radio {
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    padding: 0;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: 50%;
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
    cursor: pointer;
    transition: scale var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  .gz-radio:active:not(:disabled) { scale: 0.9; }
  .gz-radio:disabled { opacity: 0.55; cursor: not-allowed; }
  .gz-radio[data-pending="true"] { opacity: 1; cursor: progress; filter: saturate(0.85); }
  .gz-radio[data-error="true"] { border-color: var(--gz-danger); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gz-danger) 26%, transparent); animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1; }
  .gz-radio__dot {
    display: block;
    width: 16px;
    height: 16px;
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--gz-success-bright) 40%, #fff) 0 20%, var(--gz-success-bright) 60%, var(--gz-success) 100%);
    box-shadow: 0 2px 0 var(--gz-outline);
    translate: 0 -1px;
  }
  :where(.gz-radio[data-acted]) .gz-radio__dot { animation: gz-jelly var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-radio-card { --drop: 3px; --foot: calc(var(--drop) + var(--gz-border-thick)); position: relative; isolation: isolate; display: flex; align-items: center; gap: var(--gz-space-3); padding: var(--gz-space-3) var(--gz-space-4); border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-md); background: var(--gz-surface); cursor: pointer; box-shadow: 0 var(--drop) 0 var(--gz-outline); transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out; }
  @media (hover: hover) { .gz-radio-card:hover { --drop: 5px; translate: 0 -2px; } }
  .gz-radio-card:active { --drop: 1px; translate: 0 2px; transition-duration: var(--gz-motion-instant); }
  .gz-radio-card:has([data-state="checked"]) { background: color-mix(in srgb, var(--gz-success-bright) 18%, var(--gz-surface)); }

  /* ---------- Toggle group: a tray of keys, pressed keys stay down ---------- */
  .gz-toggle-group { display: inline-flex; flex-wrap: wrap; gap: var(--gz-space-1); padding: var(--gz-space-1) var(--gz-space-1) calc(var(--gz-space-1) + 4px); border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-toggle {
    --drop: 4px;
    --foot: calc(var(--drop) + var(--gz-border-thin));
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gz-space-2);
    min-width: var(--gz-size-touch);
    min-height: 40px;
    padding: 0 var(--gz-space-3);
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--gz-surface);
    color: var(--gz-text);
    font: inherit;
    font-size: var(--gz-font-size-sm);
    cursor: pointer;
    box-shadow: var(--gz-shadow-rim), 0 var(--drop) 0 var(--gz-outline);
    translate: 0 -2px;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out, background var(--gz-motion-fast) ease-out;
  }
  @media (hover: hover) { .gz-toggle:hover { --drop: 5px; translate: 0 -3px; } }
  .gz-toggle:active:not(:disabled) { --drop: 1px; translate: 0 1px; transition-duration: var(--gz-motion-instant); }
  .gz-toggle[data-state="on"] { background: var(--gz-shadow-plastic), var(--gz-reward); color: var(--gz-reward-text); box-shadow: var(--gz-shadow-well), 0 1px 0 var(--gz-outline); translate: 0 1px; }
  .gz-toggle:disabled { opacity: 0.5; cursor: not-allowed; }
  .gz-toggle[data-pending="true"] { opacity: 1; cursor: progress; filter: saturate(0.85); }
  .gz-toggle[data-error="true"] { border-color: var(--gz-danger); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gz-danger) 26%, transparent); animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1; }
  .gz-toggle svg, .gz-toggle img { width: 20px; height: 20px; object-fit: contain; }

  /* ---------- Accordion: stacked boards, the open one unfolds ---------- */
  .gz-accordion { display: grid; gap: var(--gz-space-3); }
  .gz-accordion__item { border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface); box-shadow: 0 4px 0 var(--gz-surface-wall), 0 4px 0 var(--gz-border-thick) var(--gz-outline); overflow: hidden; margin-bottom: 4px; }
  .gz-accordion__trigger { display: flex; align-items: center; justify-content: space-between; gap: var(--gz-space-3); width: 100%; min-height: 52px; padding: var(--gz-space-3) var(--gz-space-4); border: 0; background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); font: inherit; font-size: var(--gz-font-size-md); text-align: left; cursor: pointer; }
  @media (hover: hover) { .gz-accordion__trigger:hover { background: var(--gz-shadow-plastic), color-mix(in srgb, var(--gz-secondary) 30%, var(--gz-surface)); } }
  .gz-accordion__trigger:active { filter: brightness(var(--gz-feedback-press-brightness)); }
  .gz-accordion__trigger svg { width: 18px; height: 18px; flex-shrink: 0; rotate: 90deg; transition: rotate var(--gz-motion-slow) var(--gz-motion-ease-bounce); }
  .gz-accordion__trigger[data-state="open"] { box-shadow: inset 0 -2px 0 var(--gz-surface-sunken); }
  .gz-accordion__trigger[data-state="open"] svg { rotate: -90deg; }
  .gz-accordion__content { overflow: hidden; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-accordion__content[data-state="open"] { animation: gz-unfold var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-accordion__content[data-state="closed"] { animation: gz-fold var(--gz-motion-base) ease-in; }
  .gz-accordion__inner { padding: var(--gz-space-3) var(--gz-space-4) var(--gz-space-4); }

  /* ---------- Sheet: a board that slides in from an edge ---------- */
  .gz-sheet {
    position: fixed;
    z-index: 50;
    display: flex;
    flex-direction: column;
    gap: var(--gz-space-4);
    padding: var(--gz-space-6) var(--gz-space-5) var(--gz-space-5);
    border: var(--gz-border-frame) solid var(--gz-outline);
    background: linear-gradient(180deg, var(--gz-surface-top) 0, var(--gz-page) 40%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow: inset 0 0 0 4px var(--gz-outline-soft), 0 0 30px -6px var(--gz-contact);
    overflow-y: auto;
  }
  .gz-sheet--right { top: 8px; right: 8px; bottom: 8px; width: min(400px, calc(100vw - 16px)); border-radius: var(--gz-radius-xl); animation: gz-slide-r var(--gz-motion-slow) var(--gz-motion-ease-bounce); padding-top: max(var(--gz-space-6), env(safe-area-inset-top)); }
  .gz-sheet--left { top: 8px; left: 8px; bottom: 8px; width: min(400px, calc(100vw - 16px)); border-radius: var(--gz-radius-xl); animation: gz-slide-l var(--gz-motion-slow) var(--gz-motion-ease-bounce); }
  .gz-sheet--top { top: 8px; left: 8px; right: 8px; max-height: 80dvh; border-radius: var(--gz-radius-xl); animation: gz-slide-t var(--gz-motion-slow) var(--gz-motion-ease-bounce); }
  .gz-sheet--bottom { left: 8px; right: 8px; bottom: 0; max-height: 85dvh; border-bottom: 0; border-radius: var(--gz-radius-xl) var(--gz-radius-xl) 0 0; padding-bottom: max(var(--gz-space-5), env(safe-area-inset-bottom)); animation: gz-slide-b var(--gz-motion-slow) var(--gz-motion-ease-bounce); }
  .gz-sheet--bottom::before { content: ""; align-self: center; width: 56px; height: 8px; margin-top: -10px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-sunken); flex-shrink: 0; }
  .gz-sheet__handle { position: absolute; inset: 0 0 auto; height: 32px; padding: 0; border: 0; background: none; cursor: grab; touch-action: none; }
  .gz-sheet__handle:active { cursor: grabbing; }
  .gz-sheet--bottom { transition: translate var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-sheet[data-dragging] { transition: none; user-select: none; }
  .gz-sheet--right[data-state="closed"] { animation: gz-slide-r-out var(--gz-motion-base) ease-in forwards; }
  .gz-sheet--left[data-state="closed"] { animation: gz-slide-l-out var(--gz-motion-base) ease-in forwards; }
  .gz-sheet--top[data-state="closed"] { animation: gz-slide-t-out var(--gz-motion-base) ease-in forwards; }
  .gz-sheet--bottom[data-state="closed"] { animation: gz-slide-b-out var(--gz-motion-base) ease-in forwards; }
  .gz-sheet__close { position: absolute; top: 10px; right: 10px; }

  /* ---------- Alert: an inline notice board ---------- */
  .gz-alert { --tone: var(--gz-surface); --icon: var(--gz-text); display: grid; grid-template-columns: auto 1fr; gap: 2px var(--gz-space-3); align-items: start; padding: var(--gz-space-3) var(--gz-space-4); border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--tone); color: var(--gz-text); box-shadow: 0 4px 0 var(--gz-outline); margin-bottom: 4px; }
  .gz-alert > svg, .gz-alert > img { grid-row: span 2; width: 28px; height: 28px; color: var(--icon); }
  .gz-alert__title { font-size: var(--gz-font-size-md); line-height: 1.35; }
  .gz-alert__description { grid-column: 2; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-alert--success { --tone: var(--gz-tint-success); --icon: var(--gz-success); }
  .gz-alert--info { --tone: var(--gz-tint-info); --icon: var(--gz-info); }
  .gz-alert--warning { --tone: var(--gz-tint-warning); --icon: var(--gz-warning); }
  .gz-alert--destructive { --tone: var(--gz-tint-danger); --icon: var(--gz-danger); }

  /* ---------- Skeleton: sunken clay with a moving sheen ---------- */
  /* ---------- Calendar: a board of date tiles ---------- */
  .gz-calendar {
    display: inline-grid;
    gap: var(--gz-space-3);
    width: max-content;
    max-width: 100%;
    padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 40%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    font-family: var(--gz-font-family);
    box-shadow: inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 80%, transparent), 0 var(--gz-depth-lift) 0 var(--gz-surface-wall), 0 var(--gz-depth-lift) 0 var(--gz-border-thick) var(--gz-outline);
    margin-bottom: calc(var(--gz-depth-lift) + 4px);
  }
  .gz-calendar__head { display: flex; align-items: center; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-calendar__title { font-size: var(--gz-font-size-md); }
  .gz-calendar__title::first-letter { text-transform: uppercase; }
  .gz-calendar__nav {
    display: grid; place-items: center; width: 36px; height: 36px; padding: 0;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-sm);
    background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); cursor: pointer;
    box-shadow: var(--gz-shadow-rim), 0 3px 0 var(--gz-outline);
    margin-bottom: 3px;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  .gz-calendar__nav svg { width: 16px; height: 16px; }
  @media (hover: hover) { .gz-calendar__nav:hover { translate: 0 -1px; box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline); } }
  .gz-calendar__nav:active { translate: 0 3px; box-shadow: var(--gz-shadow-well), 0 0 0 var(--gz-outline); }
  .gz-calendar__grid { display: grid; gap: 4px; }
  .gz-calendar__row { display: grid; grid-template-columns: repeat(7, 40px); }
  .gz-calendar__weekday { display: grid; place-items: center; height: 28px; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); text-transform: capitalize; }
  .gz-calendar__cell { position: relative; display: grid; place-items: center; height: 44px; }
  .gz-calendar__cell[data-in-range], .gz-calendar__cell[data-range-start], .gz-calendar__cell[data-range-end] { background: color-mix(in srgb, var(--gz-reward) 28%, transparent); }
  .gz-calendar__cell[data-range-start] { border-radius: 12px 0 0 12px; }
  .gz-calendar__cell[data-range-end] { border-radius: 0 12px 12px 0; }
  .gz-calendar__day {
    position: relative; display: grid; place-items: center; width: 36px; height: 36px; padding: 0;
    border: var(--gz-border-thin) solid transparent; border-radius: 10px;
    background: transparent; color: var(--gz-text); font: inherit; font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), scale var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  @media (hover: hover) { .gz-calendar__day:hover:not(:disabled) { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface-top); box-shadow: var(--gz-shadow-rim), 0 3px 0 var(--gz-outline); translate: 0 -2px; } }
  .gz-calendar__day:active:not(:disabled) { translate: 0 1px; scale: 1.04 0.94; box-shadow: var(--gz-shadow-well); transition-duration: var(--gz-motion-instant); }
  .gz-calendar__day:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-calendar__day[data-today] { border-color: var(--gz-outline); box-shadow: inset 0 0 0 2px var(--gz-surface-top); }
  .gz-calendar__day[data-outside] { color: color-mix(in srgb, var(--gz-text-muted) 70%, transparent); }
  .gz-calendar__day[data-selected] {
    border: var(--gz-border-thin) solid var(--gz-outline);
    background: var(--gz-shadow-plastic), var(--gz-reward); color: var(--gz-reward-text);
    box-shadow: var(--gz-shadow-rim), var(--gz-shadow-bevel), 0 3px 0 var(--gz-reward-wall), 0 3px 0 var(--gz-border-thin) var(--gz-outline);
    translate: 0 -2px;
  }
  :where(.gz-calendar[data-acted]) .gz-calendar__day[data-selected] { animation: gz-jelly 420ms var(--gz-motion-ease-out); }
  .gz-calendar__day[data-marked]::after { content: ""; position: absolute; bottom: 3px; left: 50%; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--gz-success); box-shadow: 0 0 0 1.5px var(--gz-surface); }
  .gz-calendar__day[data-selected][data-marked]::after { box-shadow: 0 0 0 1.5px var(--gz-reward); }
  .gz-calendar__day:disabled { color: color-mix(in srgb, var(--gz-text-muted) 55%, transparent); text-decoration: line-through; cursor: not-allowed; }
  @media (max-width: 380px) { .gz-calendar { padding: var(--gz-space-3); } .gz-calendar__row { grid-template-columns: repeat(7, 36px); } .gz-calendar__day { width: 34px; height: 34px; } }

  /* ---------- Game: rarity, item slots, stat bars ---------- */
  :where(:root, [data-palette], [data-theme]) {
    --gz-rarity-common: color-mix(in srgb, var(--gz-text-muted) 55%, var(--gz-surface));
    /* danger as text: pulled toward the text colour so it stays AA in light and dark palettes */
    --gz-danger-ink: color-mix(in srgb, var(--gz-danger) 78%, var(--gz-text));
    --gz-rarity-uncommon: var(--gz-success);
    --gz-rarity-rare: var(--gz-info);
    --gz-rarity-epic: #8e5bd0;
    --gz-rarity-legendary: var(--gz-reward);
  }
  .gz-sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
  .gz-rarity {
    display: inline-flex; align-items: center; height: 22px; padding: 0 8px;
    border: var(--gz-border-thin) solid color-mix(in srgb, var(--rarity, var(--gz-outline)) 75%, var(--gz-outline));
    border-radius: var(--gz-radius-full);
    background: color-mix(in srgb, var(--rarity, var(--gz-surface)) 24%, var(--gz-surface));
    color: var(--gz-text); font-size: var(--gz-font-size-xs); line-height: 1; white-space: nowrap;
  }
  .gz-slot {
    --slot: 64px;
    --edge: var(--rarity, var(--gz-outline-soft));
    position: relative; display: grid; place-items: center; flex-shrink: 0;
    width: var(--slot); height: var(--slot); padding: 0;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--edge) 80%, var(--gz-outline));
    border-radius: var(--gz-radius-md);
    background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--rarity, transparent) 22%, transparent), transparent 70%), var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
    color: var(--gz-text); font: inherit; cursor: pointer; user-select: none; -webkit-user-select: none;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), scale var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  .gz-slot[data-rarity="epic"], .gz-slot[data-rarity="legendary"] { box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--rarity) 30%, transparent), 0 0 14px color-mix(in srgb, var(--rarity) 45%, transparent); }
  @media (hover: hover) { .gz-slot:not([data-empty]):not([data-locked]):hover { translate: 0 -2px; scale: 1.04; } }
  .gz-slot:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-slot[data-selected] { border-color: var(--gz-reward); box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--gz-reward) 55%, transparent); translate: 0 -2px; }
  .gz-slot[data-grabbed] { opacity: 0.45; scale: 0.94; border-style: dashed; }
  .gz-slot[data-drop-target] { border-color: var(--gz-primary); border-style: dashed; box-shadow: var(--gz-shadow-well), 0 0 0 4px color-mix(in srgb, var(--gz-primary) 35%, transparent); scale: 1.06; }
  .gz-slot[data-empty] { cursor: default; }
  .gz-slot[data-locked] { cursor: not-allowed; border-style: dashed; background: repeating-linear-gradient(-45deg, transparent 0 6px, color-mix(in srgb, var(--gz-outline) 8%, transparent) 6px 12px), var(--gz-surface-sunken); color: color-mix(in srgb, var(--gz-text-muted) 70%, transparent); }
  .gz-slot__icon { display: grid; place-items: center; width: 72%; height: 72%; pointer-events: none; }
  .gz-slot__icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-slot__lock { width: 38%; height: 38%; }
  .gz-slot__placeholder { display: grid; place-items: center; width: 54%; height: 54%; opacity: 0.3; pointer-events: none; }
  .gz-slot__placeholder > * { width: 100%; height: 100%; }
  .gz-slot__qty { position: absolute; right: 4px; bottom: 2px; color: #fff; font-size: 14px; font-variant-numeric: tabular-nums; line-height: 1; paint-order: stroke; -webkit-text-stroke: 3px #2a1c12; pointer-events: none; }
  .gz-slot__corner { position: absolute; left: 3px; top: 3px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 6px; background: var(--gz-outline); color: #fff; font-size: 11px; line-height: 16px; text-align: center; pointer-events: none; }
  .gz-slot__meter { position: absolute; left: 5px; right: 5px; bottom: 4px; height: 4px; border-radius: 99px; background: color-mix(in srgb, var(--gz-outline) 25%, transparent); pointer-events: none; }
  .gz-slot__meter::after { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--meter); border-radius: inherit; background: var(--gz-success); }
  .gz-slot:has(.gz-slot__meter) .gz-slot__qty { bottom: 9px; }

  .gz-statbar { display: grid; gap: 4px; min-width: 0; }
  .gz-statbar__head { display: flex; align-items: center; gap: 6px; font-size: var(--gz-font-size-sm); }
  .gz-statbar__icon { display: grid; width: 18px; height: 18px; }
  .gz-statbar__icon > * { width: 100%; height: 100%; }
  .gz-statbar__label { color: var(--gz-text); }
  .gz-statbar__value { margin-left: auto; color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-statbar__track { position: relative; height: 14px; overflow: hidden; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-statbar__fill { height: 100%; border-radius: inherit; background: linear-gradient(180deg, rgb(255 255 255 / 0.5) 0 25%, transparent 55%), var(--fill, var(--gz-success)); transition: width var(--gz-motion-slow) var(--gz-motion-ease-bounce); }

  /* ---------- Shared game board (inventory, character sheet, gallery) ---------- */
  .gz-inventory, .gz-character, .gz-gallery {
    display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--gz-space-3); min-width: 0; padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 40%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text); font-family: var(--gz-font-family);
    box-shadow: inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 80%, transparent), 0 var(--gz-depth-lift) 0 var(--gz-surface-wall), 0 var(--gz-depth-lift) 0 var(--gz-border-thick) var(--gz-outline), 0 calc(var(--gz-depth-lift) + 10px) 16px -6px var(--gz-contact);
    margin-bottom: calc(var(--gz-depth-lift) + 4px);
  }
  .gz-inventory__head, .gz-gallery__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2) var(--gz-space-3); }
  .gz-inventory__title, .gz-gallery__title { font-size: var(--gz-font-size-lg); }
  .gz-inventory__cap { padding: 2px 10px; border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }
  .gz-inventory__end { margin-left: auto; display: flex; gap: var(--gz-space-2); }
  .gz-inventory__tools { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); }
  .gz-inventory__tabs { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-inventory__tab, .gz-inventory__sort {
    display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 0 12px;
    border: var(--gz-border-thin) solid transparent; border-radius: var(--gz-radius-sm); background: transparent;
    color: var(--gz-text-muted); font: inherit; font-size: var(--gz-font-size-sm); cursor: pointer;
  }
  @media (hover: hover) { .gz-inventory__tab:hover { color: var(--gz-text); } }
  .gz-inventory__tab[aria-selected="true"] { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-inventory__tab-icon { display: grid; width: 18px; height: 18px; }
  .gz-inventory__tab-icon > * { width: 100%; height: 100%; }
  .gz-inventory__sort { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); box-shadow: 0 3px 0 var(--gz-outline); }
  .gz-inventory__sort:active { translate: 0 2px; box-shadow: 0 1px 0 var(--gz-outline); }
  .gz-inventory__search { flex: 1 1 160px; max-width: 260px; min-height: 40px; }
  .gz-inventory__grid { display: grid; grid-template-columns: repeat(var(--cols, auto-fill), var(--slot)); gap: 8px; justify-content: start; }
  /* a fixed column count shrinks the slots on narrow screens instead of overflowing */
  .gz-inventory__grid[data-cols] { grid-template-columns: repeat(var(--cols), minmax(0, var(--slot))); }
  .gz-inventory__grid[data-cols] > .gz-slot, .gz-inventory__grid[data-cols] > * > .gz-slot { width: 100%; height: auto; aspect-ratio: 1; }
  .gz-inventory__grid[data-dragging] { cursor: grabbing; }
  .gz-inventory__empty { grid-column: 1 / -1; padding: var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }
  .gz-inventory__ghost { position: fixed; z-index: 60; pointer-events: none; translate: -50% -50%; rotate: -6deg; scale: 1.12; box-shadow: var(--gz-shadow-well), 0 12px 18px -6px var(--gz-contact); }

  /* ---------- Item info ---------- */
  .gz-iteminfo {
    display: grid; align-content: start; gap: var(--gz-space-3); min-width: 0; padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, color-mix(in srgb, var(--rarity, var(--gz-surface-top)) 18%, var(--gz-surface-top)) 0, var(--gz-surface) 46px);
    color: var(--gz-text); font-family: var(--gz-font-family); font-size: var(--gz-font-size-sm);
    box-shadow: inset 0 4px 0 color-mix(in srgb, var(--rarity, var(--gz-outline-soft)) 70%, transparent), 0 4px 0 var(--gz-outline);
    margin-bottom: 4px;
  }
  .gz-iteminfo[data-variant="card"] { max-width: 340px; }
  .gz-iteminfo[data-variant="compact"] { gap: var(--gz-space-2); width: 260px; padding: var(--gz-space-3); }
  .gz-iteminfo__head { display: flex; align-items: center; gap: var(--gz-space-3); }
  .gz-iteminfo__icon { display: grid; place-items: center; flex-shrink: 0; width: 56px; height: 56px; border: var(--gz-border-thin) solid color-mix(in srgb, var(--rarity, var(--gz-outline-soft)) 80%, var(--gz-outline)); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-iteminfo[data-variant="compact"] .gz-iteminfo__icon { width: 44px; height: 44px; }
  .gz-iteminfo__icon > * { width: 76%; height: 76%; object-fit: contain; }
  .gz-iteminfo__titles { display: grid; gap: 4px; min-width: 0; }
  .gz-iteminfo__name { font-size: var(--gz-font-size-md); line-height: 1.25; }
  .gz-iteminfo__qty { color: var(--gz-text-muted); }
  .gz-iteminfo__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }
  .gz-iteminfo__desc { color: var(--gz-text-muted); line-height: 1.45; }
  .gz-iteminfo__stats { display: grid; gap: 4px; margin: 0; padding: var(--gz-space-2) var(--gz-space-3); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); }
  .gz-iteminfo__stat { display: flex; justify-content: space-between; gap: var(--gz-space-3); }
  .gz-iteminfo__stat dt { color: var(--gz-text-muted); }
  .gz-iteminfo__stat dd { margin: 0; font-variant-numeric: tabular-nums; }
  .gz-iteminfo__delta { margin-left: 6px; color: var(--gz-danger-ink); }
  .gz-iteminfo__delta[data-good] { color: color-mix(in srgb, var(--gz-success) 35%, var(--gz-text)); }
  .gz-iteminfo__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-iteminfo__value { color: var(--gz-text); font-variant-numeric: tabular-nums; }
  .gz-iteminfo__actions { display: flex; flex-wrap: wrap; gap: var(--gz-space-2); margin-left: auto; }
  .gz-tooltip.gz-iteminfo-tip { max-width: none; padding: 0; border: 0; background: none; box-shadow: none; color: inherit; }

  /* ---------- Character sheet ---------- */
  .gz-character { max-width: 460px; }
  .gz-character[data-variant="compact"] { max-width: 300px; padding: var(--gz-space-3); gap: var(--gz-space-2); }
  .gz-character__top { display: flex; align-items: center; gap: var(--gz-space-4); }
  .gz-character__portrait {
    position: relative; display: grid; place-items: center; flex-shrink: 0; width: 96px; height: 96px;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity, var(--gz-outline)) 70%, var(--gz-outline)); border-radius: var(--gz-radius-lg);
    background: radial-gradient(circle at 50% 35%, var(--gz-surface-top), var(--gz-page-sky, var(--gz-surface-sunken)));
    box-shadow: 0 4px 0 var(--gz-outline);
  }
  .gz-character[data-variant="compact"] .gz-character__portrait { width: 64px; height: 64px; }
  .gz-character__portrait > :not(.gz-character__level) { width: 84%; height: 84%; object-fit: contain; border-radius: inherit; }
  .gz-character__level { position: absolute; right: -10px; bottom: -10px; display: grid; place-items: center; min-width: 32px; height: 32px; padding: 0 6px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-shadow-plastic), var(--gz-reward); color: var(--gz-reward-text); font-size: var(--gz-font-size-sm); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-character__id { display: grid; gap: 6px; flex: 1; min-width: 0; }
  .gz-character__name { margin: 0; font-size: var(--gz-font-size-xl, 22px); font-weight: var(--gz-font-weight-regular); line-height: 1.15; }
  .gz-character__title { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-character__bars { display: grid; gap: var(--gz-space-2); }
  .gz-character__status { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
  .gz-character__desc { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); line-height: 1.45; }
  .gz-character__attrs { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 6px; margin: 0; }
  .gz-character__attr { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 10px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); font-size: var(--gz-font-size-sm); }
  .gz-character__attr dt { display: inline-flex; align-items: center; gap: 6px; color: var(--gz-text-muted); }
  .gz-character__attr dt > svg { width: 16px; height: 16px; }
  .gz-character__attr dd { margin: 0; font-variant-numeric: tabular-nums; }
  .gz-character__bonus { margin-left: 4px; color: var(--gz-danger-ink); font-size: var(--gz-font-size-xs); }
  .gz-character__bonus[data-good] { color: color-mix(in srgb, var(--gz-success) 35%, var(--gz-text)); }
  .gz-character__equip { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--slot) + 8px), 1fr)); gap: var(--gz-space-2); }
  .gz-character__equip-slot { display: grid; justify-items: center; gap: 4px; }
  .gz-character__equip-label { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }
  .gz-character__actions { display: flex; flex-wrap: wrap; gap: var(--gz-space-2); }

  /* ---------- Gallery ---------- */
  .gz-gallery__progress { display: grid; gap: 4px; flex: 1 1 180px; max-width: 280px; margin-left: auto; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-gallery__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--card), 1fr)); grid-auto-rows: 1fr; gap: var(--gz-space-3); }
  .gz-gallery__cell { display: grid; min-width: 0; }
  .gz-gallery__card {
    position: relative; display: grid; grid-template-rows: auto auto 1fr; justify-items: center; align-content: start; gap: 4px; width: 100%; height: var(--card-h, 100%); padding: var(--gz-space-3) var(--gz-space-2) var(--gz-space-2); overflow: hidden;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity, var(--gz-outline)) 65%, var(--gz-outline)); border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, color-mix(in srgb, var(--rarity, var(--gz-surface-top)) 16%, var(--gz-surface-top)), var(--gz-surface) 70%);
    color: var(--gz-text); font: inherit; text-align: center; cursor: pointer;
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline);
    margin-bottom: 4px;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-gallery__card:hover:not([aria-disabled]) { translate: 0 -3px; } }
  .gz-gallery__card:active:not([aria-disabled]) { translate: 0 2px; box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 2px 0 var(--gz-outline); }
  .gz-gallery__card:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-gallery__card[data-locked] { border-style: dashed; background: var(--gz-surface-sunken); cursor: default; box-shadow: var(--gz-shadow-well); }
  .gz-gallery__art { display: grid; place-items: center; width: var(--art, 74%); aspect-ratio: 1; }
  .gz-gallery__art > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-gallery__card[data-locked] .gz-gallery__art > * { filter: brightness(0); opacity: 0.28; }
  .gz-gallery__name { font-size: var(--gz-font-size-sm); line-height: 1.25; }
  .gz-gallery__caption { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }
  .gz-gallery__badge { position: absolute; right: 6px; top: 6px; padding: 1px 7px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-reward); color: var(--gz-reward-text); font-size: 11px; }
  .gz-gallery__viewer { justify-items: center; text-align: center; max-width: 420px; }
  .gz-gallery__stage { display: grid; place-items: center; width: 220px; max-width: 70vw; aspect-ratio: 1; border-radius: var(--gz-radius-xl); background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--rarity, var(--gz-reward)) 40%, transparent), transparent 68%); }
  .gz-gallery__stage > * { width: 78%; height: 78%; object-fit: contain; animation: gz-pop var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-gallery__stage[data-locked] > * { filter: brightness(0); opacity: 0.3; }
  .gz-gallery__vname { margin: 0; font-size: var(--gz-font-size-xl, 22px); font-weight: var(--gz-font-weight-regular); }
  .gz-gallery__vmeta { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-gallery__vdesc { margin: 0; color: var(--gz-text-muted); }
  .gz-gallery__vnav { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--gz-space-2); width: 100%; }
  .gz-gallery__count { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }

  /* ---------- Collectible card (ItemCard), hand and grid ---------- */
  .gz-tcard {
    --card-w: 240px;
    --element: var(--gz-reward);
    --frame: color-mix(in srgb, var(--element) 55%, var(--gz-surface-top));
    position: relative; flex-shrink: 0; width: min(var(--card-w), 100%); aspect-ratio: 5 / 7;
    container-type: inline-size; perspective: 900px; outline: none;
    color: var(--gz-text); font-family: var(--gz-font-family); text-align: left;
    -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  .gz-tcard[role="button"] { cursor: pointer; }
  @media (hover: hover) { .gz-tcard[role="button"]:hover:not([data-disabled]) { translate: 0 -4px; } }
  .gz-tcard:focus-visible .gz-tcard__face { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-tcard[data-selected] { translate: 0 -8px; }
  .gz-tcard[data-selected] .gz-tcard__front { box-shadow: inset 0 0 0 1.2cqw var(--rarity, transparent), 0 0 0 1.6cqw var(--gz-reward), 0 3cqw 0 var(--gz-outline), 0 8cqw 10cqw -4cqw var(--gz-contact); }
  .gz-tcard[data-disabled] { opacity: 0.55; filter: grayscale(0.6); cursor: not-allowed; }
  .gz-tcard__inner {
    position: relative; width: 100%; height: 100%; transform-style: preserve-3d;
    transform: rotateX(var(--rx, 0deg)) rotateY(calc(var(--ry, 0deg) + var(--flip, 0deg)));
    transition: transform 520ms var(--gz-motion-ease-bounce);
  }
  .gz-tcard[data-active] .gz-tcard__inner { transition: transform 90ms linear; }
  .gz-tcard[data-flipped] { --flip: 180deg; }
  .gz-tcard__face { position: absolute; inset: 0; overflow: hidden; border-radius: 6cqw; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
  /* Hide the face we are not looking at halfway through the flip. backface-visibility alone is not reliable in every engine. */
  .gz-tcard__face { transition: visibility 0s linear 260ms; }
  .gz-tcard__back, .gz-tcard[data-flipped] .gz-tcard__front { visibility: hidden; }
  .gz-tcard[data-flipped] .gz-tcard__back { visibility: visible; }
  .gz-tcard__front {
    display: grid; grid-template-rows: auto auto auto 1fr auto; gap: 2cqw; padding: 3.4cqw;
    border: 1.6cqw solid var(--gz-outline);
    background:
      radial-gradient(120% 60% at 20% 0%, rgb(255 255 255 / 0.55), transparent 60%),
      linear-gradient(160deg, var(--frame), color-mix(in srgb, var(--element) 75%, var(--gz-outline)) 140%);
    box-shadow: inset 0 0 0 1.2cqw color-mix(in srgb, var(--rarity, transparent) 85%, transparent), 0 3cqw 0 var(--gz-outline), 0 8cqw 10cqw -4cqw var(--gz-contact);
  }
  .gz-tcard__head { display: flex; align-items: center; gap: 2cqw; min-width: 0; padding: 1.4cqw 2.8cqw; border: 0.9cqw solid var(--gz-outline); border-radius: 3.4cqw; background: linear-gradient(180deg, var(--gz-surface-top), var(--gz-surface)); box-shadow: 0 1cqw 0 color-mix(in srgb, var(--gz-outline) 70%, transparent); }
  .gz-tcard__name { flex: 1; min-width: 0; overflow: hidden; font-size: 6.8cqw; line-height: 1.15; text-overflow: ellipsis; white-space: nowrap; }
  .gz-tcard__stat { display: inline-flex; align-items: baseline; gap: 1cqw; font-size: 7cqw; font-variant-numeric: tabular-nums; line-height: 1; }
  .gz-tcard__stat small { color: var(--gz-text-muted); font-size: 3.8cqw; }
  .gz-tcard__art {
    position: relative; display: grid; place-items: center; aspect-ratio: 4 / 3;
    border: 1.2cqw solid var(--gz-outline); border-radius: 3.6cqw;
    background: radial-gradient(circle at 50% 42%, rgb(255 255 255 / 0.85), color-mix(in srgb, var(--element) 30%, var(--gz-surface-top)) 70%);
    box-shadow: inset 0 -1.6cqw 0 color-mix(in srgb, var(--element) 25%, transparent);
  }
  .gz-tcard__art > :not(.gz-tcard__badge) { width: 70%; height: 82%; object-fit: contain; }
  .gz-tcard__art > img { width: 100%; height: 100%; object-fit: cover; border-radius: 2.4cqw; }
  .gz-tcard__badge { position: absolute; right: 2cqw; top: 2cqw; padding: 0.6cqw 2.4cqw; border: 0.8cqw solid var(--gz-outline); border-radius: 99px; background: var(--gz-reward); color: var(--gz-reward-text); font-size: 3.8cqw; }
  .gz-tcard__type { display: flex; align-items: center; justify-content: space-between; gap: 2cqw; padding: 0.8cqw 2.6cqw; border-radius: 99px; background: color-mix(in srgb, var(--gz-surface-top) 82%, transparent); font-size: 4cqw; color: var(--gz-text); }
  .gz-tcard__element { display: inline-flex; align-items: center; gap: 1cqw; padding: 0.2cqw 2cqw; border: 0.6cqw solid var(--gz-outline); border-radius: 99px; background: color-mix(in srgb, var(--element) 30%, var(--gz-surface-top)); font-size: 3.6cqw; }
  .gz-tcard__element > svg { width: 4cqw; height: 4cqw; }
  .gz-tcard__body { display: grid; align-content: start; gap: 2cqw; min-height: 0; overflow: hidden; padding: 2.6cqw 3cqw; border: 0.9cqw solid var(--gz-outline); border-radius: 3.4cqw; background: var(--gz-surface); font-size: 4.2cqw; line-height: 1.32; }
  /* Flavour text needs the room: the picture gives way so the words are never cut. */
  .gz-tcard__front:has(.gz-tcard__flavor) { grid-template-rows: auto minmax(0, auto) auto minmax(min-content, 1fr) auto; }
  .gz-tcard__front:has(.gz-tcard__flavor) > .gz-tcard__art { align-self: stretch; box-sizing: border-box; width: 100%; min-height: 0; }
  .gz-tcard__body--empty { background: color-mix(in srgb, var(--gz-surface) 70%, transparent); }
  .gz-tcard__ability { display: grid; gap: 0.6cqw; }
  .gz-tcard__ability + .gz-tcard__ability { padding-top: 1.6cqw; border-top: 0.6cqw dashed color-mix(in srgb, var(--gz-outline) 30%, transparent); }
  .gz-tcard__ability-head { display: flex; align-items: center; gap: 1.6cqw; }
  .gz-tcard__cost { display: inline-grid; place-items: center; min-width: 6cqw; height: 6cqw; padding: 0 1.4cqw; border: 0.7cqw solid var(--gz-outline); border-radius: 99px; background: color-mix(in srgb, var(--element) 35%, var(--gz-surface-top)); font-size: 3.8cqw; }
  .gz-tcard__cost > svg { width: 4.2cqw; height: 4.2cqw; }
  .gz-tcard__ability-name { flex: 1; min-width: 0; font-size: 5cqw; }
  .gz-tcard__ability-value { font-size: 6.2cqw; font-variant-numeric: tabular-nums; line-height: 1; }
  .gz-tcard__ability-text { color: var(--gz-text-muted); }
  .gz-tcard__flavor { padding-top: 1.4cqw; border-top: 0.6cqw dashed color-mix(in srgb, var(--gz-outline) 30%, transparent); color: var(--gz-text-muted); font-size: 3.7cqw; font-style: italic; }
  .gz-tcard__foot { display: flex; align-items: center; gap: 2cqw; padding: 0 1.4cqw; color: color-mix(in srgb, var(--gz-text) 85%, var(--element)); font-size: 3.3cqw; line-height: 1.2; }
  .gz-tcard__set { margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .gz-tcard__gem { width: 3.4cqw; height: 3.4cqw; border: 0.6cqw solid var(--gz-outline); background: var(--rarity, var(--gz-surface)); rotate: 45deg; }
  /* foil and glare */
  .gz-tcard__foil, .gz-tcard__glare { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; }
  .gz-tcard[data-foil="holo"] .gz-tcard__foil {
    background: linear-gradient(115deg, transparent 18%, rgb(255 90 200 / 0.55) 32%, rgb(90 220 255 / 0.55) 44%, rgb(255 236 90 / 0.55) 56%, rgb(140 255 160 / 0.5) 66%, transparent 80%) var(--mx, 30%) var(--my, 30%) / 260% 260%;
    mix-blend-mode: color-dodge; opacity: 0.35; animation: gz-foil 6s ease-in-out infinite alternate;
  }
  .gz-tcard[data-foil="shimmer"] .gz-tcard__foil { background: linear-gradient(105deg, transparent 38%, rgb(255 255 255 / 0.7) 50%, transparent 62%) var(--mx, 0%) 0 / 300% 100%; mix-blend-mode: soft-light; opacity: 0.6; animation: gz-foil 5s ease-in-out infinite alternate; }
  .gz-tcard[data-active] .gz-tcard__foil { animation: none; opacity: 0.8; }
  .gz-tcard__glare { background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 0.5), transparent 46%); opacity: 0; transition: opacity var(--gz-motion-base) ease-out; mix-blend-mode: overlay; }
  .gz-tcard[data-active] .gz-tcard__glare { opacity: 1; }
  @keyframes gz-foil { from { background-position: 0% 0%; } to { background-position: 100% 100%; } }
  /* back */
  .gz-tcard__back { transform: rotateY(180deg); border: 1.6cqw solid var(--gz-outline); background: var(--gz-primary); box-shadow: 0 3cqw 0 var(--gz-outline); }
  .gz-tcard__back-art { position: absolute; inset: 3cqw; display: grid; place-items: center; border: 1cqw solid color-mix(in srgb, var(--gz-primary-text) 55%, transparent); border-radius: 4cqw; background: radial-gradient(circle, color-mix(in srgb, var(--gz-primary-text) 22%, transparent) 1.2cqw, transparent 1.4cqw) 0 0 / 8cqw 8cqw, linear-gradient(160deg, color-mix(in srgb, var(--gz-primary) 80%, #fff), var(--gz-primary-wall)); }
  .gz-tcard__back-mark { width: 34cqw; aspect-ratio: 1; border: 1.6cqw solid var(--gz-outline); border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff 0 12%, var(--gz-reward) 40%, color-mix(in srgb, var(--gz-reward) 70%, var(--gz-outline)) 100%); box-shadow: 0 2cqw 0 var(--gz-outline); }
  /* not collected */
  .gz-tcard[data-unowned] .gz-tcard__front { background: var(--gz-surface-sunken); border-style: dashed; box-shadow: none; }
  .gz-tcard[data-unowned] .gz-tcard__art > * { filter: brightness(0); opacity: 0.3; }
  .gz-tcard[data-unowned] .gz-tcard__head, .gz-tcard[data-unowned] .gz-tcard__type { color: var(--gz-text-muted); }

  .gz-hand { container-type: inline-size; display: flex; justify-content: center; width: 100%; padding: 12% 0 3%; }
  .gz-hand__slot {
    --hand-card: min(var(--card-w), calc(86cqw / (1 + (var(--n, 5) - 1) * (1 - var(--overlap)))));
    flex-shrink: 0; width: var(--hand-card); margin-left: calc(var(--hand-card) * var(--overlap) * -1);
    rotate: var(--a); translate: 0 var(--lift); transform-origin: 50% 130%;
    transition: translate var(--gz-motion-base) var(--gz-motion-ease-bounce), rotate var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  .gz-hand__slot:first-child { margin-left: 0; }
  .gz-hand__slot > .gz-tcard { --card-w: var(--hand-card); width: 100%; }
  .gz-hand__slot:focus-within, .gz-hand__slot[data-selected] { z-index: 99 !important; translate: 0 calc(var(--lift) - 18%); rotate: calc(var(--a) * 0.4); }
  @media (hover: hover) { .gz-hand__slot:hover { z-index: 99 !important; translate: 0 calc(var(--lift) - 18%); rotate: calc(var(--a) * 0.4); } }
  .gz-cardgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(var(--card-w), 100%), 1fr)); justify-items: center; gap: var(--gz-space-4) var(--gz-space-3); padding-bottom: 12px; }
  .gz-cardgrid__cell { display: grid; justify-items: center; width: 100%; min-width: 0; }

  /* ---------- GameMap and MiniMap ---------- */
  /* A survey sheet: paper, brown ink and a red route. It is a printed thing, so it keeps its colours in every palette. */
  .gz-map, .gz-minimap {
    --gz-map-paper: #e6d7b3;
    --gz-map-halo: #f3e8cd;
    --gz-map-ink: #33241a;
    --gz-map-route: #b3261e;
    --gz-map-fog: #d3c198;
  }
  /* a picture, legible on its own: forced colours apply to the panels only */
  .gz-map__viewport, .gz-map__bar, .gz-minimap__view, .gz-minimap__region, .gz-minimap__north, .gz-minimap__arrow { forced-color-adjust: none; }
  .gz-map {
    position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; overflow: hidden; width: 100%; min-height: 160px;
    border: 3px solid var(--gz-map-ink); border-radius: var(--gz-radius-lg);
    background: var(--gz-map-paper); box-shadow: 0 5px 0 var(--gz-map-ink), 0 12px 18px -8px var(--gz-contact);
    font-family: var(--gz-font-family); color: var(--gz-text); isolation: isolate;
  }
  .gz-map__stage { position: relative; overflow: hidden; }
  /* worn edges over the sheet, under the panels */
  .gz-map__viewport::after { content: ""; position: absolute; z-index: 6; inset: 0; box-shadow: inset 0 0 70px rgb(51 36 26 / 0.5), inset 0 0 14px rgb(51 36 26 / 0.35); pointer-events: none; }
  .gz-map__viewport { position: absolute; inset: 0; overflow: hidden; cursor: grab; touch-action: none; outline: none; user-select: none; -webkit-user-select: none; }
  .gz-map__viewport[data-moving] { cursor: grabbing; }
  .gz-map__viewport[data-gestures="cooperative"] { touch-action: pan-x pan-y; }
  .gz-map__hint { position: absolute; z-index: 11; inset: 0; display: grid; place-items: center; padding: 16px; background: rgb(0 0 0 / 0.42); color: #fff; font-size: 18px; text-align: center; pointer-events: none; animation: gz-map-pop 160ms ease-out; }
  @keyframes gz-map-pop { from { opacity: 0; } }
  .gz-map__viewport:focus-visible { outline: 2px solid var(--gz-map-ink); outline-offset: -5px; }
  /* the reticle of keys and gamepads: Enter acts on what it holds */
  .gz-map__reticle { position: absolute; z-index: 7; left: 50%; top: 50%; display: none; width: 44px; height: 44px; translate: -50% -50%; border: 2px solid var(--gz-map-ink); border-radius: 50%; box-shadow: 0 0 0 1.5px var(--gz-map-halo), inset 0 0 0 1.5px var(--gz-map-halo); pointer-events: none; transition: scale var(--gz-motion-fast) var(--gz-motion-ease-out); }
  .gz-map__reticle::before { content: ""; position: absolute; inset: -9px; background: linear-gradient(var(--gz-map-ink), var(--gz-map-ink)) 50% 0 / 2px 14px, linear-gradient(var(--gz-map-ink), var(--gz-map-ink)) 50% 100% / 2px 14px, linear-gradient(var(--gz-map-ink), var(--gz-map-ink)) 0 50% / 14px 2px, linear-gradient(var(--gz-map-ink), var(--gz-map-ink)) 100% 50% / 14px 2px; background-repeat: no-repeat; }
  .gz-map__reticle[data-on] { scale: 0.86; border-color: var(--gz-map-route); }
  .gz-map__reticle > span { position: absolute; left: 50%; top: calc(100% + 12px); translate: -50% 0; padding: 1px 10px; background: var(--gz-map-ink); color: var(--gz-map-halo); font-size: 14px; white-space: nowrap; }
  .gz-map__reticle > span:empty { visibility: hidden; }
  .gz-map__viewport:is(:focus-visible, [data-aiming]) .gz-map__reticle { display: block; }
  .gz-map__world, .gz-minimap__world { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }
  .gz-map__world { transition: transform 360ms var(--gz-motion-ease-out); }
  .gz-map__viewport[data-moving] .gz-map__world { transition: none; }
  .gz-map__bg, .gz-map__shapes { position: absolute; inset: 0; width: 100%; height: 100%; }
  .gz-map__bg > img, .gz-map__bg > svg { display: block; width: 100%; height: 100%; }
  .gz-map__bg > img { object-fit: cover; -webkit-user-drag: none; }
  .gz-map__shapes { overflow: visible; pointer-events: none; }
  .gz-map__region { fill: color-mix(in srgb, var(--rc) 7%, transparent); stroke: color-mix(in srgb, var(--gz-map-ink) 45%, transparent); stroke-width: 2px; stroke-dasharray: 2 7; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .gz-map__path { fill: none; stroke: var(--pc); stroke-width: var(--pw); stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
  .gz-map__path[data-dashed] { stroke-dasharray: 2 12; stroke-width: calc(var(--pw) + 1px); animation: gz-map-march 1.2s linear infinite; }
  @keyframes gz-map-march { to { stroke-dashoffset: -28; } }
  /* an undiscovered region is left blank on the sheet, its edge soft */
  .gz-map__fog { fill: var(--gz-map-fog); stroke: var(--gz-map-fog); stroke-width: 10px; filter: blur(5px); }
  /* region names: printed on the sheet, wide capitals (they give way to pins) */
  .gz-map__region-name {
    position: absolute; transform-origin: 0 0; transform: scale(calc(1 / var(--z))) rotate(var(--cr, 0deg)) translate(-50%, -50%);
    color: color-mix(in srgb, var(--gz-map-ink) 85%, transparent); font-size: 18px; letter-spacing: 0.2em; text-indent: 0.2em; text-transform: uppercase; white-space: nowrap; pointer-events: none;
    paint-order: stroke fill; -webkit-text-stroke: 3px color-mix(in srgb, var(--gz-map-halo) 70%, transparent);
  }
  /* pins: round ink stamps centred on their place; the label sits beside the pin */
  .gz-map__marker, .gz-map__cluster, .gz-map__waypoint {
    position: absolute; z-index: 1; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit;
    transform-origin: 0 0; -webkit-tap-highlight-color: transparent;
  }
  .gz-map__marker { display: block; width: 30px; height: 30px; transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--cr, 0deg)) translate(-50%, -50%); cursor: pointer; }
  span.gz-map__marker { cursor: default; }
  .gz-map__marker:focus-visible { z-index: 4; }
  @media (hover: hover) { .gz-map__marker:hover { z-index: 4; } }
  .gz-map__marker[data-selected] { z-index: 5; }
  .gz-map__pin {
    position: absolute; inset: 0; display: block; border: 2.5px solid var(--gz-map-ink); border-radius: 50%;
    background: color-mix(in srgb, var(--kc) 45%, var(--gz-map-halo)); box-shadow: 0 0 0 1.5px var(--gz-map-halo);
    transition: scale var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  .gz-map__pin-icon { position: absolute; inset: 2px; display: grid; place-items: center; }
  .gz-map__pin-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-map__alert { position: absolute; right: -5px; top: -5px; width: 12px; height: 12px; border: 2px solid var(--gz-map-halo); border-radius: 50%; background: var(--gz-map-route); }
  .gz-map__marker:focus-visible .gz-map__pin { scale: 1.15; outline: 2px solid var(--gz-map-ink); outline-offset: 2px; }
  @media (hover: hover) { .gz-map__marker:hover .gz-map__pin { scale: 1.15; } }
  .gz-map__marker[data-selected] .gz-map__pin { scale: 1.35; box-shadow: 0 0 0 3px var(--gz-map-route); }
  .gz-map__label {
    position: absolute; top: 5px; padding: 0 3px; font-size: 13.5px; line-height: 20px; white-space: nowrap; pointer-events: none;
    color: var(--gz-map-ink); paint-order: stroke fill; -webkit-text-stroke: 3.5px var(--gz-map-halo);
  }
  .gz-map__label[data-side="right"] { left: 100%; }
  .gz-map__label[data-side="left"] { right: 100%; }
  .gz-map__label[data-hidden] { display: none; }
  .gz-map__marker:focus-visible .gz-map__label[data-hidden] {
    display: block; margin: 0 4px; padding: 0 8px; background: var(--gz-map-ink); color: var(--gz-map-halo); -webkit-text-stroke: 0;
  }
  @media (hover: hover) {
    .gz-map__marker:hover .gz-map__label[data-hidden] {
      display: block; margin: 0 4px; padding: 0 8px; background: var(--gz-map-ink); color: var(--gz-map-halo); -webkit-text-stroke: 0;
    }
  }
  .gz-map__marker[data-selected] .gz-map__label { margin: 0 6px; font-size: 15px; }
  .gz-map__cluster {
    display: grid; place-items: center; min-width: 32px; height: 32px; padding: 0 8px;
    transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--cr, 0deg)) translate(-50%, -50%);
    border: 2.5px solid var(--gz-map-halo); border-radius: 99px; background: var(--gz-map-ink); color: var(--gz-map-halo);
    box-shadow: 0 0 0 1.5px var(--gz-map-ink); font-size: 15px; font-variant-numeric: tabular-nums; cursor: pointer;
  }
  @media (hover: hover) { .gz-map__cluster:hover { z-index: 4; } }
  .gz-map__cluster:focus-visible { outline: 2px solid var(--gz-map-ink); outline-offset: 3px; }
  .gz-map__waypoint { z-index: 3; width: 32px; height: 40px; transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--cr, 0deg)) translate(-25%, -96%); pointer-events: none; }
  .gz-map__waypoint > svg { width: 100%; height: 100%; filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.2)); }
  .gz-map__player {
    position: absolute; z-index: 2; width: 34px; height: 34px; pointer-events: none;
    transform-origin: 0 0; transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--heading)) translate(-50%, -50%);
  }
  .gz-map__player > svg, .gz-map__player-icon { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.25)); }
  .gz-map__player-icon { display: grid; place-items: center; border: 3px solid var(--gz-outline); border-radius: 50%; background: var(--gz-reward); }
  .gz-map__player-icon > * { width: 76%; height: 76%; object-fit: contain; }
  .gz-map__player-ring { position: absolute; inset: -10px; border: 3px solid var(--gz-reward); border-radius: 50%; opacity: 0; animation: gz-map-ping 2s ease-out infinite; }
  @keyframes gz-map-ping { 0% { opacity: 0.9; scale: 0.4; } 100% { opacity: 0; scale: 1.4; } }

  /* the Index: search, then a row per kind to step through or hide */
  .gz-map__index-head h3 { margin: 0; padding-right: 36px; font-size: 20px; font-weight: inherit; line-height: 32px; }
  .gz-map__index { display: grid; margin: 0; padding: 0; list-style: none; }
  .gz-map__index > li { display: flex; align-items: center; }
  .gz-map__index > li + li { border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent); }
  .gz-map__index-go, .gz-map__index-eye { display: flex; align-items: center; min-height: 48px; padding: 0 6px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer; }
  .gz-map__index-go { flex: 1; gap: 10px; min-width: 0; text-align: left; }
  .gz-map__index-go > small { margin-left: auto; padding-right: 6px; color: var(--gz-text-muted); font-size: 14px; font-variant-numeric: tabular-nums; }
  .gz-map__index-go:disabled { cursor: default; }
  .gz-map__index-eye { flex: 0 0 44px; justify-content: center; }
  .gz-map__index > [data-off] .gz-map__index-go { color: var(--gz-text-muted); text-decoration: line-through; }
  .gz-map__index > [data-off] .gz-map__results-icon { filter: grayscale(1); opacity: 0.5; }
  @media (hover: hover) { .gz-map__index button:hover:not(:disabled) { background: var(--gz-surface-sunken); } }
  .gz-map__index button:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -2px; }
  .gz-map__search { position: relative; flex-shrink: 0; }
  .gz-map__search input {
    width: 100%; height: 44px; padding: 0 40px 0 42px; border: 2.5px solid var(--gz-outline); border-radius: 10px;
    background: var(--gz-surface); color: var(--gz-text); font: inherit; font-size: 16px; outline: none;
  }
  .gz-map__search input::-webkit-search-cancel-button { display: none; }
  .gz-map__search input:focus-visible { box-shadow: 0 0 0 1px var(--gz-text); }
  .gz-map__search-icon { position: absolute; z-index: 1; left: 14px; top: 50%; width: 20px; height: 20px; translate: 0 -50%; color: var(--gz-text-muted); pointer-events: none; }
  .gz-map__search-clear { position: absolute; right: 8px; top: 50%; width: 30px; height: 30px; translate: 0 -50%; border: 0; border-radius: 50%; background: none; color: var(--gz-text-muted); font: inherit; font-size: 22px; line-height: 1; cursor: pointer; }
  @media (hover: hover) { .gz-map__search-clear:hover { background: var(--gz-surface-sunken); } }
  .gz-map__results { display: grid; margin: 0; padding: 0; list-style: none; }
  .gz-map__results [role="option"] { display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 12px; cursor: pointer; }
  .gz-map__results [data-active] { background: var(--gz-surface-sunken); }
  @media (hover: hover) { .gz-map__results [role="option"]:hover { background: var(--gz-surface-sunken); } }
  .gz-map__results-icon { display: grid; flex-shrink: 0; place-items: center; width: 30px; height: 30px; padding: 4px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--kc); }
  .gz-map__results-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-map__results-text { display: grid; min-width: 0; line-height: 1.25; }
  .gz-map__results-text small { color: var(--gz-text-muted); font-size: 12.5px; }
  .gz-map__results-empty { padding: 8px; color: var(--gz-text-muted); }
  /* the Index and the place sheet: along the left edge on wide maps, from the bottom on narrow ones */
  .gz-map__panel {
    position: absolute; z-index: 9; display: flex; flex-direction: column; gap: 10px; overflow: auto; padding: 16px;
    border: 0 solid var(--gz-map-ink); background: var(--gz-surface-top); box-shadow: 0 0 24px rgb(51 36 26 / 0.45); outline: none;
    overscroll-behavior: contain; cursor: auto; user-select: text; -webkit-user-select: text;
    transition: translate 260ms var(--gz-motion-ease-out);
  }
  .gz-map[data-layout="wide"] .gz-map__panel { left: 0; top: 0; bottom: 0; width: min(320px, 46%); border-right-width: 2.5px; animation: gz-map-panel-in 260ms var(--gz-motion-ease-out); }
  .gz-map[data-layout="narrow"] .gz-map__panel { left: 0; right: 0; bottom: 0; max-height: min(58%, 300px); padding-top: 6px; border-top-width: 2.5px; border-radius: 18px 18px 0 0; animation: gz-map-sheet-in 280ms var(--gz-motion-ease-out); }
  @keyframes gz-map-panel-in { from { translate: -24px 0; opacity: 0; } }
  @keyframes gz-map-sheet-in { from { translate: 0 100%; } }
  .gz-map__handle { display: grid; place-items: center; flex-shrink: 0; height: 18px; margin: 0 -16px; cursor: grab; touch-action: none; }
  .gz-map__handle > span { width: 40px; height: 5px; border-radius: 99px; background: color-mix(in srgb, var(--gz-text-muted) 55%, transparent); }
  .gz-map__panel-close { position: absolute; right: 10px; top: 14px; z-index: 1; display: grid; place-items: center; width: 32px; height: 32px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-top); color: var(--gz-text); font: inherit; font-size: 20px; line-height: 1; cursor: pointer; box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-map__panel-close:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-map__panel-image { overflow: hidden; flex-shrink: 0; height: 140px; margin: -16px -16px 0; border-bottom: 2.5px solid var(--gz-outline); background: var(--gz-surface-sunken); }
  .gz-map__panel-image > img, .gz-map__panel-image > svg { display: block; width: 100%; height: 100%; object-fit: cover; }
  .gz-map__panel-head { display: flex; align-items: center; gap: 12px; padding-right: 36px; }
  .gz-map__panel-icon { display: grid; flex-shrink: 0; place-items: center; width: 46px; height: 46px; padding: 6px; border: 2.5px solid var(--gz-outline); border-radius: 14px; background: var(--kc); box-shadow: 0 2.5px 0 var(--gz-outline); }
  .gz-map__panel-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-map__panel-title { display: grid; min-width: 0; line-height: 1.2; }
  .gz-map__panel-title h3 { margin: 0; font-size: 20px; font-weight: inherit; }
  .gz-map__panel-title small { color: var(--gz-text-muted); font-size: 13.5px; }
  .gz-map__panel-sub { color: var(--gz-text-muted); font-size: 14px; }
  .gz-map__panel-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .gz-map__panel-desc { padding-top: 10px; border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent); color: var(--gz-text); font-size: 14.5px; line-height: 1.45; }

  .gz-map__steps { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 6px; border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent); font-variant-numeric: tabular-nums; }
  .gz-map__steps > button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: none; color: inherit; cursor: pointer; }
  @media (hover: hover) { .gz-map__steps > button:hover { background: var(--gz-surface-sunken); } }
  .gz-map__steps > button:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -2px; }

  /* the bar under the sheet: Index, where you look, scale, find me and zoom */
  .gz-map__bar { display: flex; align-items: center; gap: 4px; min-width: 0; height: 48px; padding: 0 6px; background: var(--gz-map-ink); color: var(--gz-map-halo); }
  .gz-map__bar > button { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; gap: 8px; min-width: 44px; height: 44px; padding: 0 8px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; font-size: 22px; line-height: 1; cursor: pointer; }
  .gz-map__bar > .gz-map__bar-index { padding: 0 12px; font-size: 15px; }
  .gz-map__bar-index[aria-expanded="true"] { background: rgb(243 232 205 / 0.2); }
  @media (hover: hover) { .gz-map__bar > button:hover:not(:disabled) { background: rgb(243 232 205 / 0.14); } }
  .gz-map__bar > button:disabled { opacity: 0.4; cursor: not-allowed; }
  .gz-map__bar > button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
  .gz-map__where { flex: 1; min-width: 0; overflow: hidden; padding: 0 8px; font-size: 13px; letter-spacing: 0.14em; text-align: center; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
  .gz-map__scale { display: grid; flex-shrink: 0; justify-items: center; gap: 2px; padding: 0 8px; font-size: 12px; }
  .gz-map__scale-bar { height: 6px; border: 2px solid currentColor; border-top: 0; }
  .gz-map[data-layout="narrow"] .gz-map__scale { position: absolute; z-index: 6; left: 4px; bottom: 56px; color: var(--gz-map-ink); pointer-events: none; }
  .gz-map[data-layout="narrow"] .gz-map__where { padding: 0; font-size: 12px; letter-spacing: 0.06em; }

  /* minimap */
  .gz-minimap { position: relative; flex-shrink: 0; width: var(--mm); height: var(--mm); font-family: var(--gz-font-family); color: var(--gz-text); }
  .gz-minimap__view {
    position: absolute; inset: 0; display: block; overflow: hidden; margin: 0; padding: 0; border: 4px solid var(--gz-map-ink); border-radius: 50%;
    background: var(--gz-map-paper); box-shadow: 0 4px 0 var(--gz-map-ink), 0 10px 16px -6px var(--gz-contact);
    font: inherit; color: inherit; isolation: isolate;
  }
  .gz-minimap__view::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 26px rgb(51 36 26 / 0.6); }
  .gz-minimap[data-shape="square"] .gz-minimap__view { border-radius: var(--gz-radius-lg); }
  button.gz-minimap__view { cursor: pointer; }
  button.gz-minimap__view:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-minimap__world { transition: transform 240ms linear; }
  .gz-minimap__north { position: absolute; inset: 0; rotate: var(--a); pointer-events: none; transition: rotate 240ms linear; }
  .gz-minimap__north > span { position: absolute; left: 50%; top: -8px; display: grid; place-items: center; width: 24px; height: 24px; translate: -50% 0; rotate: calc(var(--a) * -1); border: 2px solid var(--gz-map-halo); border-radius: 50%; background: var(--gz-map-ink); color: var(--gz-map-halo); font-size: 13px; line-height: 1; }
  .gz-minimap__zoom { position: absolute; z-index: 3; right: -6px; bottom: 2px; display: grid; gap: 4px; }
  .gz-minimap__zoom button {
    display: grid; place-items: center; width: 30px; height: 30px; padding: 0; border: 2.5px solid var(--gz-outline); border-radius: 50%;
    background: var(--gz-surface-top); color: var(--gz-text); font: inherit; font-size: 18px; line-height: 1; box-shadow: 0 2.5px 0 var(--gz-outline); cursor: pointer;
  }
  @media (hover: hover) { .gz-minimap__zoom button:hover:not(:disabled) { background: var(--gz-surface-sunken); } }
  .gz-minimap__zoom button:disabled { opacity: 0.5; cursor: not-allowed; }
  .gz-minimap__zoom button:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-minimap__region { position: absolute; z-index: 3; left: 50%; bottom: -10px; max-width: 110%; overflow: hidden; translate: -50% 0; padding: 2px 10px; background: var(--gz-map-ink); color: var(--gz-map-halo); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; text-overflow: ellipsis; white-space: nowrap; pointer-events: none; }
  .gz-minimap__arrow { position: absolute; z-index: 2; width: 24px; height: 24px; translate: -50% -50%; pointer-events: none; }
  .gz-minimap__arrow-tip { position: absolute; inset: 0; rotate: var(--a); }
  .gz-minimap__arrow-tip::before { content: ""; position: absolute; left: 50%; top: -8px; translate: -50% 0; border: 7px solid transparent; border-bottom: 9px solid var(--gz-map-ink); border-top: 0; }
  .gz-minimap__arrow-icon { position: absolute; inset: 0; display: grid; place-items: center; padding: 3px; border: 2.5px solid var(--gz-map-ink); border-radius: 50%; background: color-mix(in srgb, var(--kc) 45%, var(--gz-map-halo)); }
  .gz-minimap__arrow-icon > * { width: 100%; height: 100%; object-fit: contain; }

  /* ---------- Price tag (economy-core) ---------- */
  .gz-price { display: inline-flex; align-items: center; gap: 0.3em; font-size: 15px; font-variant-numeric: tabular-nums; line-height: 1; white-space: nowrap; }
  .gz-price[data-size="sm"] { font-size: 13px; }
  .gz-price[data-size="lg"] { font-size: 19px; }
  .gz-price__icon { display: inline-grid; place-items: center; width: 1.35em; height: 1.35em; flex-shrink: 0; }
  .gz-price__icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-price__was { color: var(--gz-text-muted); font-size: 0.82em; text-decoration-thickness: 2px; }
  .gz-price[data-short] .gz-price__amount { color: var(--gz-danger-ink); }

  /* ---------- economy: CurrencyBar and PurchaseDialog ---------- */

  /* CurrencyBar */
  .gz-currency-bar { --cb-fs: 16px; display: flex; flex-wrap: wrap; gap: var(--gz-space-3); align-items: center; max-width: 100%; }
  .gz-currency-bar[data-size="sm"] { --cb-fs: 14px; gap: var(--gz-space-2); }
  .gz-currency-bar[data-size="lg"] { --cb-fs: 20px; gap: var(--gz-space-4); }
  .gz-currency-bar[data-orientation="vertical"] { flex-direction: column; flex-wrap: nowrap; align-items: stretch; width: max-content; }
  .gz-currency { position: relative; display: inline-flex; align-items: center; gap: 2px; min-width: 0; max-width: 100%; min-height: 2.75em; padding: 0 0.4em 0 0; font-size: var(--cb-fs); font-family: var(--gz-font-family); line-height: 1.2; color: var(--gz-text); border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well), 0 3px 0 var(--gz-outline); margin-bottom: 3px; }
  .gz-currency-bar[data-size="sm"] .gz-currency { min-height: 2.5em; }
  .gz-currency__main { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 0.45em; flex: 1; min-width: 0; min-height: inherit; padding: 0.25em 0.4em 0.25em 0.3em; border-radius: var(--gz-radius-full); color: inherit; font: inherit; }
  button.gz-currency__main { cursor: pointer; }
  @media (hover: hover) { button.gz-currency__main:hover { background: color-mix(in srgb, var(--gz-text) 7%, transparent); } }
  button.gz-currency__main:active { background: color-mix(in srgb, var(--gz-text) 12%, transparent); }
  button.gz-currency__main:focus-visible, .gz-currency__add:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-currency__icon { display: inline-grid; place-items: center; flex-shrink: 0; width: 1.7em; height: 1.7em; }
  .gz-currency__icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-currency__text { display: grid; gap: 0.2em; min-width: 3ch; }
  .gz-currency__line { display: inline-flex; align-items: baseline; gap: 0.3em; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .gz-currency__value { font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-currency__max { font-size: 0.82em; color: var(--gz-text-muted); font-weight: 700; }
  .gz-currency__cap { display: block; height: 0.4em; min-width: 5em; border: 1.5px solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface); overflow: hidden; }
  .gz-currency__cap-fill { display: block; height: 100%; background: var(--cur, var(--gz-reward)); border-radius: inherit; }
  .gz-currency[data-full] .gz-currency__cap-fill { background: var(--gz-success-bright); }
  .gz-currency__add { all: unset; box-sizing: border-box; position: relative; display: inline-grid; place-items: center; flex-shrink: 0; width: 1.8em; height: 1.8em; margin-right: 0.15em; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-success); color: var(--gz-success-text); box-shadow: 0 2px 0 var(--gz-outline); cursor: pointer; transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out; }
  .gz-currency__add::after { content: ""; position: absolute; inset: calc((40px - 1.8em) / -2); min-width: 40px; min-height: 40px; }
  .gz-currency__add svg { width: 0.85em; height: 0.85em; }
  @media (hover: hover) { .gz-currency__add:hover { translate: 0 -1px; box-shadow: 0 3px 0 var(--gz-outline); } }
  .gz-currency__add:active { translate: 0 2px; box-shadow: 0 0 0 var(--gz-outline); }
  .gz-currency__deltas { position: absolute; left: 50%; bottom: 100%; z-index: 2; display: grid; justify-items: center; pointer-events: none; }
  .gz-currency__delta { grid-area: 1 / 1; padding: 1px 0.55em; border: 2px solid var(--gz-outline); border-radius: var(--gz-radius-full); font-size: 0.85em; font-weight: 800; line-height: 1.3; font-variant-numeric: tabular-nums; white-space: nowrap; background: var(--gz-success); color: var(--gz-success-text); animation: gz-currency-rise 1.2s var(--gz-motion-ease-out) forwards; }
  .gz-currency__delta[data-sign="down"] { background: var(--gz-danger); color: var(--gz-danger-text); }
  .gz-currency[data-alert] { background: var(--gz-danger); color: var(--gz-danger-text); border-color: var(--gz-outline); box-shadow: var(--gz-shadow-bevel), 0 3px 0 var(--gz-outline); }
  .gz-currency[data-alert] .gz-currency__max { color: inherit; }
  .gz-currency[data-alert="0"] { animation: gz-currency-shake-a 0.55s ease-in-out; }
  .gz-currency[data-alert="1"] { animation: gz-currency-shake-b 0.55s ease-in-out; }
  @keyframes gz-currency-rise { 0% { opacity: 0; translate: 0 8px; scale: 0.8; } 15% { opacity: 1; translate: 0 -2px; scale: 1.05; } 25% { scale: 1; } 70% { opacity: 1; } 100% { opacity: 0; translate: 0 -26px; } }
  @keyframes gz-currency-shake-a { 0%, 100% { translate: 0; } 15% { translate: -6px; } 30% { translate: 6px; } 45% { translate: -5px; } 60% { translate: 4px; } 80% { translate: -2px; } }
  @keyframes gz-currency-shake-b { 0%, 100% { translate: 0; } 15% { translate: -6px; } 30% { translate: 6px; } 45% { translate: -5px; } 60% { translate: 4px; } 80% { translate: -2px; } }

  /* PurchaseDialog */
  .gz-purchase { gap: var(--gz-space-3); max-width: 420px; }
  .gz-purchase__head { display: grid; gap: var(--gz-space-1); padding-right: 48px; }
  .gz-purchase__item { display: flex; align-items: center; gap: var(--gz-space-3); padding: var(--gz-space-3); border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity, var(--gz-outline-soft)) 80%, var(--gz-outline)); border-radius: var(--gz-radius-lg); background: radial-gradient(circle at 18% 50%, color-mix(in srgb, var(--rarity, transparent) 22%, transparent), transparent 60%), var(--gz-surface); }
  .gz-purchase__icon, .gz-purchase__pop { display: grid; place-items: center; flex-shrink: 0; width: 64px; height: 64px; padding: 6px; border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity, var(--gz-outline-soft)) 80%, var(--gz-outline)); border-radius: var(--gz-radius-md); background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--rarity, transparent) 22%, transparent), transparent 70%), var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-purchase__icon > *, .gz-purchase__pop > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-purchase__info { display: grid; gap: var(--gz-space-1); justify-items: start; min-width: 0; }
  .gz-purchase__name { font-size: var(--gz-font-size-lg); line-height: 1.25; overflow-wrap: anywhere; }
  .gz-purchase__units { margin-left: 0.5em; padding: 1px 0.5em; border: 2px solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-secondary); color: var(--gz-secondary-text); font-size: 0.7em; font-weight: 800; vertical-align: 0.15em; white-space: nowrap; }
  .gz-purchase__row { display: flex; align-items: center; justify-content: space-between; gap: var(--gz-space-3); flex-wrap: wrap; }
  .gz-purchase__row-label { font-weight: 700; }
  .gz-purchase__stepper { display: inline-flex; align-items: center; gap: var(--gz-space-3); }
  .gz-purchase__stepper .gz-button { margin-bottom: 0; }
  .gz-purchase__qty { min-width: 2.2ch; text-align: center; font-size: var(--gz-font-size-lg); font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-purchase__total { padding: var(--gz-space-2) var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-outline-soft); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-purchase__prices { display: inline-flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--gz-space-3); }
  .gz-purchase__free { font-size: 19px; font-weight: 800; color: var(--gz-text); }
  .gz-purchase__note { margin: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); text-align: center; }
  .gz-purchase__balances { display: grid; gap: var(--gz-space-2); margin: 0; padding: 0; list-style: none; }
  .gz-purchase__balance { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-1) var(--gz-space-3); font-size: var(--gz-font-size-sm); }
  .gz-purchase__cur { display: inline-flex; align-items: center; gap: var(--gz-space-2); font-weight: 700; }
  .gz-purchase__cur-icon { display: inline-grid; width: 22px; height: 22px; }
  .gz-purchase__cur-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-purchase__amounts { color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-purchase__amounts b { color: var(--gz-text); }
  .gz-purchase__need { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-2) var(--gz-space-3); padding: var(--gz-space-2) var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-danger); border-radius: var(--gz-radius-md); background: color-mix(in srgb, var(--gz-danger) 14%, var(--gz-surface)); color: var(--gz-text); font-weight: 700; }
  .gz-purchase__need .gz-button { margin-bottom: 0; }
  .gz-purchase__error { margin: 0; padding: var(--gz-space-2) var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-danger); border-radius: var(--gz-radius-md); background: var(--gz-danger); color: var(--gz-danger-text); font-weight: 700; }
  .gz-purchase__live:empty { display: none; }
  .gz-purchase__success { display: grid; justify-items: center; gap: var(--gz-space-3); padding: var(--gz-space-3) 0; text-align: center; }
  .gz-purchase__pop { width: 96px; height: 96px; padding: 10px; animation: gz-purchase-pop 0.6s var(--gz-motion-ease-spring) both; }
  .gz-purchase__success-text { margin: 0; font-size: var(--gz-font-size-lg); font-weight: 800; overflow-wrap: anywhere; }
  .gz-purchase__actions { display: flex; flex-direction: column-reverse; gap: var(--gz-space-3); }
  .gz-purchase__actions .gz-button { flex: 1; }
  @media (min-width: 420px) { .gz-purchase__actions { flex-direction: row; } }
  @keyframes gz-purchase-pop { 0% { scale: 0.3; rotate: -10deg; opacity: 0; } 60% { scale: 1.15; rotate: 4deg; opacity: 1; } 100% { scale: 1; rotate: 0deg; } }

  @media (prefers-reduced-motion: reduce) {
    .gz-currency[data-alert] { animation: none; }
    .gz-currency__delta { animation: none; opacity: 1; }
    .gz-purchase__pop { animation: none; }
    .gz-currency__add { transition: none; }
  }

  /* ---------- shop ---------- */
  .gz-shop { container: gz-shop / inline-size; display: grid; gap: var(--gz-space-3); width: 100%; min-width: 0; }
  .gz-shop__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2) var(--gz-space-4); }
  .gz-shop__title { color: var(--gz-text); font-size: var(--gz-font-size-lg); line-height: 1.2; }
  .gz-shop__refresh, .gz-shop__deal { display: inline-flex; align-items: center; gap: 5px; font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }
  .gz-shop__refresh { padding: 4px 12px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); color: var(--gz-text); }
  .gz-shop__head-end { margin-left: auto; min-width: 0; }
  .gz-shop__tabs { display: flex; flex-wrap: wrap; gap: 4px; justify-self: start; max-width: 100%; padding: 4px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-shop__tab {
    display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px;
    border: var(--gz-border-thin) solid transparent; border-radius: var(--gz-radius-sm); background: transparent;
    color: var(--gz-text-muted); font: inherit; font-size: var(--gz-font-size-sm); cursor: pointer;
    transition: color var(--gz-motion-fast), translate var(--gz-motion-fast) var(--gz-motion-ease-out);
  }
  @media (hover: hover) { .gz-shop__tab:hover { color: var(--gz-text); } }
  .gz-shop__tab[aria-selected="true"] { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-shop__tab:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-shop__tab-icon { display: grid; width: 20px; height: 20px; }
  .gz-shop__tab-icon > * { width: 100%; height: 100%; object-fit: contain; }

  .gz-shop__panel { display: grid; gap: 18px; padding-top: 12px; }
  .gz-shop__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(var(--card, 168px), 100%), 1fr)); gap: 18px 12px; }
  .gz-shop__grid[data-fixed] { grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); }
  @container gz-shop (max-width: 479px) {
    .gz-shop__grid[data-fixed] { grid-template-columns: repeat(auto-fill, minmax(min(var(--card, 168px), 100%), 1fr)); }
  }
  .gz-shop__featured { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 18px 12px; }
  .gz-shop__cell { display: flex; min-width: 0; }
  .gz-shop__empty { padding: var(--gz-space-6) var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }

  /* card */
  .gz-shop__item {
    position: relative; display: flex; flex-direction: column; width: 100%; margin-bottom: 4px;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity, var(--gz-outline)) 65%, var(--gz-outline)); border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, color-mix(in srgb, var(--rarity, var(--gz-surface-top)) 16%, var(--gz-surface-top)), var(--gz-surface) 70%);
    color: var(--gz-text);
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline);
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-out), box-shadow var(--gz-motion-fast);
  }
  @media (hover: hover) { .gz-shop__item:hover { translate: 0 -2px; } }
  .gz-shop__item:has(.gz-shop__body:focus-visible) { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-shop__body {
    position: relative; display: flex; flex: 1; flex-direction: column; align-items: center; gap: 6px; width: 100%; min-width: 0;
    padding: var(--gz-space-3) var(--gz-space-2) var(--gz-space-1); border: 0; border-radius: calc(var(--gz-radius-lg) - 3px) calc(var(--gz-radius-lg) - 3px) 0 0; background: transparent;
    color: inherit; font: inherit; text-align: center; cursor: pointer;
  }
  .gz-shop__body:focus-visible { outline: none; }
  .gz-shop__item[data-has-tag] .gz-shop__body { padding-top: var(--gz-space-4); }
  .gz-shop__art { display: grid; place-items: center; width: 62%; max-width: 120px; aspect-ratio: 1; transition: scale var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-shop__art > * { width: 100%; height: 100%; object-fit: contain; }
  @media (hover: hover) { .gz-shop__item:hover .gz-shop__art { scale: 1.06; } }
  .gz-shop__text { display: grid; justify-items: center; align-content: start; gap: 4px; width: 100%; min-width: 0; }
  .gz-shop__name { font-size: var(--gz-font-size-sm); line-height: 1.25; overflow-wrap: anywhere; }
  .gz-shop__desc {
    display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden;
    color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); line-height: 1.35;
  }
  .gz-shop__rarity { font-size: 11px; }
  .gz-shop__meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 6px; font-size: var(--gz-font-size-xs); }
  .gz-shop__stock { color: var(--gz-danger-ink); }
  .gz-shop__limit { color: var(--gz-text-muted); }
  .gz-shop__deal { padding: 1px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-info); color: var(--gz-info-text); font-size: var(--gz-font-size-xs); }

  /* corners and ribbons */
  .gz-shop__badge, .gz-shop__discount, .gz-shop__bonus, .gz-shop__ribbon {
    border: var(--gz-border-thin) solid var(--gz-outline); font-size: 11px; line-height: 1.3; white-space: nowrap; pointer-events: none;
  }
  .gz-shop__badge { position: absolute; left: 6px; top: 6px; padding: 1px 8px; border-radius: var(--gz-radius-full); background: var(--gz-primary); color: var(--gz-primary-text); }
  .gz-shop__flags { position: absolute; right: 6px; top: 6px; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; pointer-events: none; }
  .gz-shop__discount { padding: 1px 8px; border-radius: var(--gz-radius-full); background: var(--gz-danger); color: var(--gz-danger-text); font-size: 12px; rotate: 4deg; }
  .gz-shop__bonus { padding: 1px 8px; border-radius: var(--gz-radius-full); background: var(--gz-success); color: var(--gz-success-text); rotate: 4deg; }
  .gz-shop__ribbon {
    position: absolute; left: 50%; top: -13px; translate: -50% 0; max-width: calc(100% - 16px); overflow: hidden; text-overflow: ellipsis;
    padding: 2px 14px; border-radius: var(--gz-radius-sm); background: var(--gz-reward); color: var(--gz-reward-text); font-size: 12px; box-shadow: 0 2px 0 var(--gz-outline);
  }

  .gz-shop__item[data-has-tag] .gz-shop__flags { top: 16px; }
  .gz-shop__was { font-size: 0.82em; opacity: 0.8; text-decoration-thickness: 2px; }

  /* footer: price and buy */
  .gz-shop__foot { display: grid; justify-items: center; gap: 6px; padding: var(--gz-space-1) var(--gz-space-2) var(--gz-space-2); }
  .gz-shop__price { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 4px 10px; }
  .gz-shop__buy { width: 100%; margin-bottom: 0; min-height: 40px; }
  .gz-shop__state {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px; width: 100%; min-height: 40px; padding: 0 var(--gz-space-3);
    border: var(--gz-border-thin) dashed color-mix(in srgb, var(--gz-text-muted) 70%, var(--gz-surface)); border-radius: var(--gz-radius-sm); background: var(--gz-surface-sunken);
    color: var(--gz-text-muted); font-size: var(--gz-font-size-sm);
  }
  .gz-shop__state[data-state="owned"] { border-style: solid; border-color: var(--gz-success); color: var(--gz-text); }
  .gz-shop__state[data-state="owned"] svg { color: var(--gz-success); }

  /* states */
  .gz-shop__item[data-sold-out], .gz-shop__item[data-disabled] { background: var(--gz-surface-sunken); }
  .gz-shop__item[data-sold-out] .gz-shop__art, .gz-shop__item[data-disabled] .gz-shop__art { filter: grayscale(0.85); opacity: 0.55; }
  .gz-shop__item[data-owned] .gz-shop__art { filter: saturate(0.8); }
  @media (hover: hover) { .gz-shop__item[data-sold-out]:hover, .gz-shop__item[data-disabled]:hover { translate: 0 0; } }
  @media (hover: hover) { .gz-shop__item[data-sold-out]:hover .gz-shop__art, .gz-shop__item[data-disabled]:hover .gz-shop__art { scale: 1; } }

  /* packs: big amount, price on the button */
  .gz-shop__item[data-kind="pack"] .gz-shop__art { width: 70%; max-width: 132px; }
  .gz-shop__amount { color: var(--gz-text); font-size: var(--gz-font-size-xl); line-height: 1; font-variant-numeric: tabular-nums; }
  .gz-shop__item[data-kind="pack"] .gz-shop__name { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); }

  /* featured: wide card, art beside the text, price and button in one row */
  .gz-shop__item[data-featured] .gz-shop__body { flex-direction: row; justify-content: flex-start; gap: var(--gz-space-4); padding: var(--gz-space-4) var(--gz-space-4) var(--gz-space-2); text-align: left; }
  .gz-shop__item[data-featured][data-has-tag] .gz-shop__body { padding-top: var(--gz-space-5); }
  .gz-shop__item[data-featured] .gz-shop__art { flex: none; width: 34%; max-width: 128px; min-width: 76px; }
  .gz-shop__item[data-featured] .gz-shop__text { justify-items: start; flex: 1; }
  .gz-shop__item[data-featured] .gz-shop__name { font-size: var(--gz-font-size-md); }
  .gz-shop__item[data-featured] .gz-shop__desc { -webkit-line-clamp: 3; line-clamp: 3; font-size: var(--gz-font-size-sm); }
  .gz-shop__item[data-featured] .gz-shop__meta { justify-content: flex-start; }
  .gz-shop__item[data-featured] .gz-shop__foot { grid-auto-flow: column; grid-template-columns: auto minmax(0, 1fr); justify-items: stretch; align-items: center; gap: var(--gz-space-3); padding: var(--gz-space-1) var(--gz-space-4) var(--gz-space-3); }
  .gz-shop__item[data-featured] .gz-shop__price { justify-content: flex-start; }
  .gz-shop__item[data-featured] .gz-shop__foot > :only-child { grid-column: 1 / -1; }
  .gz-shop__item[data-featured] .gz-shop__flags { right: 8px; }
  .gz-shop__item[data-featured] .gz-shop__badge { left: 8px; }

  @media (prefers-reduced-motion: reduce) {
    .gz-shop__item, .gz-shop__art, .gz-shop__tab { transition-duration: 1ms !important; }
    @media (hover: hover) { .gz-shop__item:hover { translate: 0 0; } }
    @media (hover: hover) { .gz-shop__item:hover .gz-shop__art { scale: 1; } }
  }

  /* ---------- perks: perk picker and buff bar ---------- */
  .gz-perks { container: gz-perks / inline-size; display: grid; gap: 16px; width: 100%; color: var(--gz-text); }
  .gz-perks__head { display: grid; gap: 4px; text-align: center; }
  .gz-perks__title { margin: 0; font-size: 1.5rem; line-height: 1.15; }
  .gz-perks__subtitle, .gz-perks__empty { margin: 0; color: var(--gz-text-muted); }
  .gz-perks__empty { padding: 24px 0; text-align: center; }
  .gz-perks__cards { display: grid; gap: 12px; padding: 10px 10px 8px; }

  .gz-perks__card {
    --edge: var(--rarity, var(--gz-outline-soft));
    position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 12px;
    min-height: 56px; padding: 12px 14px;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--edge) 80%, var(--gz-outline));
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, color-mix(in srgb, var(--rarity, var(--gz-surface)) 16%, var(--gz-surface)), var(--gz-surface) 60%);
    box-shadow: 0 4px 0 var(--gz-outline);
    color: var(--gz-text); cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
    animation: gz-perk-pop 440ms var(--gz-motion-ease-bounce) both;
    animation-delay: calc(var(--i, 0) * 90ms);
  }
  @media (hover: hover) { .gz-perks__card:hover:not([data-locked]) { translate: 0 -3px; box-shadow: 0 7px 0 var(--gz-outline); } }
  .gz-perks__card:active:not([data-locked]) { translate: 0 2px; box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-perks__card:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-perks__card[data-selected] { translate: 0 -6px; box-shadow: 0 0 0 4px var(--gz-reward), 0 10px 0 var(--gz-outline), 0 0 18px color-mix(in srgb, var(--gz-reward) 55%, transparent); }
  .gz-perks__card[data-locked] { cursor: not-allowed; background: var(--gz-surface-sunken); box-shadow: none; }
  .gz-perks__card[data-locked] :is(.gz-perks__icon, .gz-perks__meta, .gz-perks__stats, .gz-perks__tags) { opacity: 0.6; }
  .gz-perks__card[data-locked] .gz-perks__icon { filter: grayscale(0.7); }

  .gz-perks__check {
    position: absolute; top: -11px; right: -11px; z-index: 1; display: grid; place-items: center; width: 28px; height: 28px;
    border: 2.5px solid var(--gz-outline); border-radius: 50%; background: var(--gz-reward); color: var(--gz-reward-text); box-shadow: 0 2px 0 var(--gz-outline);
    scale: 0; transition: scale var(--gz-motion-base) var(--gz-motion-ease-bounce);
  }
  .gz-perks__check svg { width: 16px; height: 16px; }
  .gz-perks__card[data-selected] .gz-perks__check { scale: 1; }

  .gz-perks__icon {
    display: grid; place-items: center; width: 64px; height: 64px; padding: 8px;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-md);
    background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--rarity, transparent) 28%, transparent), transparent 72%), var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
  }
  .gz-perks__icon > svg, .gz-perks__icon > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-perks__card:not(:has(.gz-perks__icon)) { grid-template-columns: minmax(0, 1fr); }

  .gz-perks__body { display: grid; gap: 4px; min-width: 0; align-content: center; }
  .gz-perks__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .gz-perks__level {
    padding: 1px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 99px;
    background: var(--gz-surface-sunken); color: var(--gz-text); font-size: 0.75rem; font-weight: 700; line-height: 1.4; font-variant-numeric: tabular-nums;
  }
  .gz-perks__level[data-new] { background: var(--gz-success); color: var(--gz-success-text); }
  .gz-perks__name { font-size: 1.1rem; font-weight: 800; line-height: 1.2; overflow-wrap: anywhere; }
  .gz-perks__desc { color: var(--gz-text-muted); font-size: 0.9rem; line-height: 1.35; }
  .gz-perks__stats { display: grid; gap: 2px; margin-top: 2px; font-size: 0.85rem; }
  .gz-perks__stat { display: flex; justify-content: space-between; gap: 8px; }
  .gz-perks__stat > span { color: var(--gz-text-muted); }
  .gz-perks__stat > b { font-variant-numeric: tabular-nums; }
  .gz-perks__tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
  .gz-perks__tag { padding: 0 8px; border: var(--gz-border-thin) solid var(--gz-outline-soft); border-radius: 99px; color: var(--gz-text-muted); font-size: 0.72rem; line-height: 1.6; }
  .gz-perks__lock { color: var(--gz-text); font-size: 0.85rem; font-weight: 700; }

  .gz-perks__foot { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px; }
  .gz-perks__foot .gz-perks__confirm { order: 3; }
  .gz-perks__foot .gz-perks__skip { order: 1; }

  @container gz-perks (max-width: 559px) {
    .gz-perks__foot .gz-perks__confirm { order: 0; flex: 1 1 100%; }
    .gz-perks__foot .gz-perks__reroll { order: 1; }
    .gz-perks__foot .gz-perks__skip { order: 2; }
    .gz-perks__foot .gz-perks__skip, .gz-perks__foot .gz-perks__reroll { flex: 1 1 0; }
  }

  /* Wide container: a row of tall cards (always when variant="cards"). */
  @container gz-perks (min-width: 560px) {
    .gz-perks:not([data-variant="list"]) .gz-perks__cards { grid-template-columns: repeat(var(--n, 3), minmax(0, 240px)); justify-content: center; gap: 16px; }
    .gz-perks:not([data-variant="list"]) .gz-perks__card { grid-template-columns: minmax(0, 1fr); justify-items: center; align-content: start; gap: 12px; padding: 18px 14px 16px; text-align: center; }
    .gz-perks:not([data-variant="list"]) .gz-perks__icon { width: 84px; height: 84px; padding: 10px; }
    .gz-perks:not([data-variant="list"]) .gz-perks__body { width: 100%; justify-items: center; }
    .gz-perks:not([data-variant="list"]) .gz-perks__meta, .gz-perks:not([data-variant="list"]) .gz-perks__tags { justify-content: center; }
    .gz-perks:not([data-variant="list"]) .gz-perks__stat { justify-content: center; gap: 6px; }
  }
  @container gz-perks (min-width: 560px) and (max-width: 719px) {
    .gz-perks:not([data-variant="list"]) .gz-perks__cards[data-count="4"] { grid-template-columns: repeat(2, minmax(0, 240px)); }
  }
  .gz-perks[data-variant="cards"] .gz-perks__cards { grid-template-columns: repeat(auto-fit, minmax(150px, 240px)); justify-content: center; gap: 16px; }
  .gz-perks[data-variant="cards"] .gz-perks__card { grid-template-columns: minmax(0, 1fr); justify-items: center; align-content: start; gap: 12px; padding: 18px 14px 16px; text-align: center; }
  .gz-perks[data-variant="cards"] .gz-perks__icon { width: 84px; height: 84px; padding: 10px; }
  .gz-perks[data-variant="cards"] .gz-perks__body { width: 100%; justify-items: center; }
  .gz-perks[data-variant="cards"] .gz-perks__meta, .gz-perks[data-variant="cards"] .gz-perks__tags { justify-content: center; }
  .gz-perks[data-variant="cards"] .gz-perks__stat { justify-content: center; gap: 6px; }

  @keyframes gz-perk-pop {
    0% { opacity: 0; transform: translateY(18px) scale(0.82); }
    100% { opacity: 1; transform: none; }
  }

  /* ---------- buff bar ---------- */
  .gz-buffs { --buff: 52px; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px 8px; padding-bottom: 8px; }
  .gz-buffs[data-size="sm"] { --buff: 40px; }
  .gz-buffs[data-size="lg"] { --buff: 64px; }
  .gz-buffs[data-orientation="vertical"] { flex-direction: column; flex-wrap: nowrap; width: max-content; }
  .gz-buffs__empty { color: var(--gz-text-muted); font-size: 0.9rem; }
  .gz-buffs__slot { display: flex; }

  .gz-buffs__buff {
    --tone: var(--gz-success);
    position: relative; display: grid; place-items: center; flex-shrink: 0; width: var(--buff); height: var(--buff); padding: 0;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 50%;
    background: var(--gz-surface-top); color: var(--gz-text); font: inherit; box-shadow: 0 3px 0 var(--gz-outline);
    cursor: default; -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  button.gz-buffs__buff { cursor: pointer; }
  @media (hover: hover) { button.gz-buffs__buff:hover { translate: 0 -2px; box-shadow: 0 5px 0 var(--gz-outline); } }
  button.gz-buffs__buff:active { translate: 0 2px; box-shadow: 0 1px 0 var(--gz-outline); }
  .gz-buffs__buff:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-buffs__buff[data-kind="debuff"] { --tone: var(--gz-danger); background: color-mix(in srgb, var(--gz-danger) 18%, var(--gz-surface-top)); }

  .gz-buffs__ring { position: absolute; inset: 0; width: 100%; height: 100%; rotate: -90deg; pointer-events: none; overflow: visible; }
  .gz-buffs__ring circle { fill: none; stroke-width: 4.5; }
  .gz-buffs__track { stroke: color-mix(in srgb, var(--gz-text) 14%, transparent); }
  .gz-buffs__arc { stroke: var(--tone); stroke-linecap: round; transition: stroke-dashoffset 500ms linear; }
  .gz-buffs__buff[data-permanent] .gz-buffs__arc { stroke-dasharray: 3 4.5; }
  .gz-buffs__buff[data-urgent] { animation: gz-buff-blink 1s ease-in-out infinite; }

  .gz-buffs__icon { display: grid; place-items: center; width: 64%; height: 64%; }
  .gz-buffs__icon > svg, .gz-buffs__icon > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-buffs__letter { font-weight: 800; font-size: calc(var(--buff) * 0.36); line-height: 1; }

  .gz-buffs__time {
    position: absolute; left: 50%; bottom: -9px; translate: -50% 0; min-width: 2.4em; padding: 0 5px;
    border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface); color: var(--gz-text);
    font-size: 0.68rem; font-weight: 800; line-height: 1.35; text-align: center; white-space: nowrap; font-variant-numeric: tabular-nums;
  }
  .gz-buffs__stacks {
    position: absolute; right: -6px; top: -6px; min-width: 1.6em; padding: 0 4px;
    border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-reward); color: var(--gz-reward-text);
    font-size: 0.68rem; font-weight: 800; line-height: 1.35; text-align: center; font-variant-numeric: tabular-nums;
  }
  .gz-buffs__mark {
    position: absolute; left: -5px; top: -5px; display: grid; place-items: center; width: 16px; height: 16px;
    border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-danger); color: var(--gz-danger-text); font-size: 0.8rem; font-weight: 900; line-height: 1;
  }
  .gz-buffs__chip { background: var(--gz-surface-sunken); font-weight: 800; font-size: 0.85rem; cursor: pointer; font-variant-numeric: tabular-nums; }

  .gz-buffs__tip { max-width: min(280px, calc(100vw - 24px)); }
  .gz-buffs__tipbody { display: grid; gap: 3px; font-size: 0.85rem; line-height: 1.35; }
  .gz-buffs__tiphead { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; }
  .gz-buffs__tiphead em { font-style: normal; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; opacity: 0.85; }
  .gz-buffs__tipmeta { opacity: 0.85; font-size: 0.8rem; font-variant-numeric: tabular-nums; }
  .gz-buffs__more { display: grid; gap: 4px; min-width: 150px; font-size: 0.85rem; }
  .gz-buffs__row { display: flex; align-items: center; gap: 8px; }
  .gz-buffs__rowicon { display: grid; place-items: center; flex-shrink: 0; width: 22px; height: 22px; font-weight: 800; }
  .gz-buffs__rowicon > svg, .gz-buffs__rowicon > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-buffs__rowname { flex: 1; min-width: 0; }
  .gz-buffs__rowtime { font-variant-numeric: tabular-nums; opacity: 0.85; }
  .gz-buffs__row[data-kind="debuff"] .gz-buffs__rowname::before { content: "− "; font-weight: 900; }

  @keyframes gz-buff-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }

  @media (prefers-reduced-motion: reduce) {
    .gz-perks__card { animation: none; transition: none; }
    .gz-perks__check { transition: none; }
    .gz-buffs__buff { transition: none; }
    .gz-buffs__buff[data-urgent] { animation: none; }
    .gz-buffs__arc { transition: none; }
  }

  /* ---------- skill-tree ---------- */
  .gz-skill { display: grid; gap: 12px; width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-skill__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

  /* header: points, legend, reset */
  .gz-skill__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
  .gz-skill__points {
    display: inline-flex; align-items: baseline; gap: 8px; padding: 5px 14px; border: 2.5px solid var(--gz-outline); border-radius: 99px;
    background: var(--gz-reward); color: var(--gz-reward-text); box-shadow: 0 3px 0 var(--gz-outline); font-size: 14px; font-weight: 700;
  }
  .gz-skill__points strong { font-size: 22px; line-height: 1; font-variant-numeric: tabular-nums; }
  .gz-skill__points[data-empty] { background: var(--gz-surface-sunken); color: var(--gz-text); }
  .gz-skill .gz-skill__legend { display: flex; flex: 1 1 auto; flex-wrap: wrap; gap: 6px 8px; margin: 0; padding: 0; list-style: none; }
  .gz-skill .gz-skill__legend li { margin: 0; display: inline-flex; align-items: center; gap: 7px; padding: 3px 11px 3px 6px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-top); color: var(--gz-text); font-size: 13.5px; font-weight: 700; }
  .gz-skill__dot { display: grid; place-items: center; flex-shrink: 0; width: 18px; height: 18px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--sk); }
  .gz-skill__dot > svg, .gz-skill__dot > img { width: 100%; height: 100%; }
  .gz-skill__reset { margin-left: auto; }

  /* layout: stage (the box) next to a side panel, or the stage alone with a bottom sheet */
  .gz-skill__body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .gz-skill[data-layout="wide"] .gz-skill__body { grid-template-columns: minmax(0, 1fr) minmax(240px, 300px); }
  .gz-skill__stage {
    position: relative; min-width: 0; height: var(--sk-h); overflow: hidden; border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: var(--gz-surface-sunken); box-shadow: 0 4px 0 var(--gz-outline), 0 12px 18px -10px var(--gz-contact);
  }
  .gz-skill__viewport {
    position: absolute; inset: 0; overflow: hidden; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
    background-image: radial-gradient(circle, color-mix(in srgb, var(--gz-outline) 20%, transparent) 1.5px, transparent 2px); background-size: 22px 22px;
  }
  .gz-skill__viewport[data-pannable] { cursor: grab; }
  .gz-skill__viewport[data-dragging] { cursor: grabbing; }
  .gz-skill__empty { margin: 0; padding: 24px; color: var(--gz-text-muted); text-align: center; }
  .gz-skill__world { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
  .gz-skill__viewport[data-dragging] .gz-skill__node { pointer-events: none; }

  /* lines */
  .gz-skill__edges { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
  .gz-skill__edge-walls line { stroke: color-mix(in srgb, var(--gz-outline) 65%, transparent); stroke-width: 11; stroke-linecap: round; }
  .gz-skill__edge { stroke: color-mix(in srgb, var(--gz-text-muted) 35%, var(--gz-surface-sunken)); stroke-width: 6; stroke-linecap: round; }
  .gz-skill__edge[data-any] { stroke-dasharray: 1 12; stroke-width: 7; }
  .gz-skill__edge[data-on] { stroke: var(--sk); stroke-dasharray: none; stroke-width: 6; }

  /* nodes */
  .gz-skill__node {
    position: absolute; width: var(--sz); height: var(--sz); translate: -50% -50%; padding: 0; border: 0; background: none; color: var(--gz-text);
    font: inherit; cursor: pointer; outline: none; -webkit-tap-highlight-color: transparent;
  }
  .gz-skill__node::after { content: ""; position: absolute; inset: -4px; }
  .gz-skill__face {
    position: absolute; inset: 0; display: grid; place-items: center; border: 3px solid var(--gz-outline); border-radius: 50%;
    background: color-mix(in srgb, var(--gz-text-muted) 16%, var(--gz-surface)); color: var(--gz-text-muted);
    box-shadow: 0 3px 0 var(--gz-outline); transition: translate var(--gz-motion-fast) var(--gz-motion-ease-out), background var(--gz-motion-base) var(--gz-motion-ease-out), box-shadow var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-skill__node[data-kind="notable"] .gz-skill__face { border-radius: 28%; }
  .gz-skill__node[data-kind="keystone"] .gz-skill__face { inset: 14.65%; border-radius: 22%; rotate: 45deg; }
  .gz-skill__icon { display: grid; place-items: center; width: 64%; height: 64%; pointer-events: none; }
  .gz-skill__icon > svg, .gz-skill__icon > img { width: 100%; height: 100%; object-fit: contain; -webkit-user-drag: none; }
  .gz-skill__node[data-kind="keystone"] .gz-skill__icon { rotate: -45deg; width: 78%; height: 78%; }
  @media (hover: hover) { .gz-skill__node:hover .gz-skill__face { translate: 0 -2px; } }
  .gz-skill__node:active .gz-skill__face { translate: 0 1px; box-shadow: 0 1px 0 var(--gz-outline); }

  .gz-skill__node[data-state="locked"] .gz-skill__icon { opacity: 0.5; filter: grayscale(1); }
  .gz-skill__node[data-state="available"] .gz-skill__face { background: var(--gz-surface-top); color: var(--gz-text); box-shadow: 0 3px 0 var(--gz-outline), 0 0 0 4px color-mix(in srgb, var(--sk) 38%, transparent); }
  .gz-skill__node[data-state="available"][data-learnable] .gz-skill__face { box-shadow: 0 3px 0 var(--gz-outline), 0 0 0 4px color-mix(in srgb, var(--sk) 55%, transparent), 0 0 18px 4px color-mix(in srgb, var(--sk) 55%, transparent); }
  .gz-skill__node[data-state="learned"] .gz-skill__face, .gz-skill__node[data-state="maxed"] .gz-skill__face {
    background: color-mix(in srgb, var(--sk) 72%, var(--gz-surface-top)); color: var(--gz-text);
  }
  .gz-skill__node[data-state="maxed"] .gz-skill__face { box-shadow: 0 0 0 3px var(--gz-reward), 0 0 0 5.5px var(--gz-outline), 0 3px 0 5.5px var(--gz-outline); }
  .gz-skill__node[data-learnable] .gz-skill__face::after {
    content: ""; position: absolute; inset: -4px; border: 3px solid var(--sk); border-radius: inherit; pointer-events: none; opacity: 0;
    animation: gz-skill-pulse 1.9s var(--gz-motion-ease-out) infinite;
  }
  @keyframes gz-skill-pulse { 0% { opacity: 0.9; scale: 1; } 100% { opacity: 0; scale: 1.38; } }
  .gz-skill__node[data-selected] .gz-skill__face { outline: 3px dashed var(--gz-text); outline-offset: 6px; }
  .gz-skill__node:focus-visible .gz-skill__face { outline: 1px solid var(--gz-text); outline-offset: 6px; }

  .gz-skill__badge, .gz-skill__lock { position: absolute; z-index: 1; display: grid; place-items: center; border: 2px solid var(--gz-outline); background: var(--gz-surface-top); color: var(--gz-text); pointer-events: none; }
  .gz-skill__badge { right: -7px; bottom: -6px; min-width: 26px; height: 20px; padding: 0 5px; border-radius: 99px; font-size: 12px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-skill__node[data-state="maxed"] .gz-skill__badge { background: var(--gz-reward); color: var(--gz-reward-text); }
  .gz-skill__lock { right: -5px; top: -5px; width: 20px; height: 20px; border-radius: 50%; color: var(--gz-text-muted); }
  .gz-skill__node[data-kind="keystone"] .gz-skill__badge { right: calc(25% - 15px); bottom: calc(25% - 12px); }
  .gz-skill__node[data-kind="keystone"] .gz-skill__lock { right: calc(25% - 10px); top: calc(25% - 10px); }
  .gz-skill__name {
    position: absolute; left: 50%; top: calc(100% + 6px); translate: -50% 0; width: max-content; max-width: calc(var(--cell) + 24px / var(--s, 1)); padding: 0 calc(4px / var(--s, 1)); border-radius: calc(7px / var(--s, 1)); background: color-mix(in srgb, var(--gz-surface-sunken) 82%, transparent); overflow: hidden; pointer-events: none;
    display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
    color: var(--gz-text); font-size: calc(11.5px / var(--s, 1)); font-weight: 800; line-height: 1.12; text-align: center; overflow-wrap: anywhere;
  }
  .gz-skill__node[data-state="locked"] .gz-skill__name { color: var(--gz-text-muted); }

  /* zoom buttons */
  .gz-skill__zoom { position: absolute; z-index: 6; right: 10px; top: 10px; display: grid; overflow: hidden; border: 2.5px solid var(--gz-outline); border-radius: 14px; background: var(--gz-surface-top); box-shadow: 0 3px 0 var(--gz-outline), 0 6px 12px -6px var(--gz-contact); }
  .gz-skill__zoom > button { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; background: none; color: var(--gz-text); font: inherit; cursor: pointer; }
  .gz-skill__zoom > button + button { border-top: 2px solid color-mix(in srgb, var(--gz-outline) 25%, transparent); }
  @media (hover: hover) { .gz-skill__zoom > button:hover:not(:disabled) { background: var(--gz-surface-sunken); } }
  .gz-skill__zoom > button:active:not(:disabled) { translate: 0 1px; }
  .gz-skill__zoom > button:disabled { opacity: 0.4; cursor: not-allowed; }
  .gz-skill__zoom > button:focus-visible, .gz-skill__close:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -3px; }
  /* narrow: the keys lie in their own strip above the tree, so they never cover a node */
  .gz-skill[data-layout="narrow"] .gz-skill__stage:has(> .gz-skill__zoom) > .gz-skill__viewport { top: 56px; }
  .gz-skill[data-layout="narrow"] .gz-skill__zoom { grid-auto-flow: column; top: 6px; right: 8px; }
  .gz-skill[data-layout="narrow"] .gz-skill__zoom > button + button { border-top: 0; border-inline-start: 2px solid color-mix(in srgb, var(--gz-outline) 25%, transparent); }

  /* details: side panel on wide boxes, bottom sheet on narrow ones */
  .gz-skill__panel { position: relative; display: flex; flex-direction: column; gap: 10px; overflow: auto; padding: 16px; background: var(--gz-surface-top); color: var(--gz-text); overscroll-behavior: contain; }
  .gz-skill__stack { border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-lg); box-shadow: 0 4px 0 var(--gz-outline); }
  .gz-skill__side { height: var(--sk-h); min-width: 0; border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-lg); box-shadow: 0 4px 0 var(--gz-outline), 0 12px 18px -10px var(--gz-contact); }
  .gz-skill__side[data-empty] { justify-content: center; background: var(--gz-surface); border-style: dashed; box-shadow: none; }
  .gz-skill__placeholder { margin: 0; color: var(--gz-text-muted); font-size: 15px; text-align: center; }
  .gz-skill__sheet {
    position: absolute; z-index: 8; left: 0; right: 0; bottom: 0; max-height: min(52%, 270px); padding-top: 6px;
    border-top: 3px solid var(--gz-outline); border-radius: 20px 20px 0 0; box-shadow: 0 -8px 14px -10px var(--gz-contact);
    transition: translate var(--gz-motion-base) var(--gz-motion-ease-out); animation: gz-skill-sheet-in var(--gz-motion-slow) var(--gz-motion-ease-out);
  }
  @keyframes gz-skill-sheet-in { from { translate: 0 100%; } }
  .gz-skill__handle { display: grid; place-items: center; flex-shrink: 0; height: 22px; margin: 0 -16px; cursor: grab; touch-action: none; }
  .gz-skill__handle > span { width: 40px; height: 5px; border-radius: 99px; background: color-mix(in srgb, var(--gz-text-muted) 55%, transparent); }
  .gz-skill__close { position: absolute; z-index: 1; right: 10px; top: 10px; display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-top); color: var(--gz-text); font: inherit; font-size: 22px; line-height: 1; cursor: pointer; box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-skill__sheet .gz-skill__close { top: 16px; }
  .gz-skill__close:active { translate: 0 1px; box-shadow: none; }
  .gz-skill__head { display: flex; align-items: center; gap: 12px; padding-right: 48px; }
  .gz-skill__tile { display: grid; flex-shrink: 0; place-items: center; width: 52px; height: 52px; padding: 7px; border: 2.5px solid var(--gz-outline); border-radius: 14px; background: color-mix(in srgb, var(--sk) 72%, var(--gz-surface-top)); color: var(--gz-text); box-shadow: 0 2.5px 0 var(--gz-outline); }
  .gz-skill__tile > svg, .gz-skill__tile > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-skill__title { display: grid; min-width: 0; line-height: 1.2; }
  .gz-skill__title h3 { margin: 0; font-size: 19px; font-weight: 800; overflow-wrap: anywhere; }
  .gz-skill__title small { color: var(--gz-text-muted); font-size: 13.5px; }
  .gz-skill__rank { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-skill__pips { display: inline-flex; gap: 5px; }
  .gz-skill__pips i { width: 16px; height: 16px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-sunken); }
  .gz-skill__pips i[data-on] { background: var(--sk); }
  .gz-skill__actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .gz-skill__actions .gz-button { min-height: 44px; }
  .gz-skill__btn-cost { margin-left: 8px; padding: 1px 8px; border-radius: 99px; background: rgb(0 0 0 / 0.2); font-size: 13px; font-variant-numeric: tabular-nums; }
  .gz-skill__hint { margin: 0; padding: 6px 10px; border: 2px solid var(--gz-danger); border-radius: 10px; background: var(--gz-surface-sunken); color: var(--gz-text); font-size: 13.5px; font-weight: 700; }
  .gz-skill__desc { padding-top: 10px; border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent); font-size: 14.5px; line-height: 1.45; }
  .gz-skill__effects { display: grid; gap: 6px; margin: 0; }
  .gz-skill__effects > div { display: grid; gap: 1px; padding: 7px 10px; border-radius: 10px; background: var(--gz-surface-sunken); }
  .gz-skill__effects > div[data-next] { border: 2px dashed color-mix(in srgb, var(--gz-outline) 40%, transparent); background: transparent; }
  .gz-skill__effects dt { color: var(--gz-text-muted); font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
  .gz-skill__effects dd { margin: 0; font-size: 15px; font-weight: 800; }
  .gz-skill__row { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; }
  .gz-skill__reqs { display: grid; gap: 4px; }
  .gz-skill__reqs-title { color: var(--gz-text-muted); font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
  .gz-skill .gz-skill__reqs ul { display: grid; gap: 4px; margin: 0 0 4px; padding: 0; list-style: none; }
  .gz-skill .gz-skill__req { display: flex; margin: 0; padding: 0; align-items: center; gap: 8px; color: var(--gz-text-muted); font-size: 14px; }
  .gz-skill__req[data-met] { color: var(--gz-text); }
  .gz-skill__req-mark { display: grid; flex-shrink: 0; place-items: center; width: 18px; height: 18px; border-radius: 50%; font-size: 12px; font-weight: 800; }
  .gz-skill__req[data-met] .gz-skill__req-mark { background: var(--gz-success); color: var(--gz-success-text); }

  @media (prefers-reduced-motion: reduce) {
    .gz-skill__face, .gz-skill__sheet { transition-duration: 1ms !important; }
    .gz-skill__sheet { animation: none !important; }
    .gz-skill__node[data-learnable] .gz-skill__face::after { animation: none !important; opacity: 0.6; scale: 1.12; }
    @media (hover: hover) { .gz-skill__node:hover .gz-skill__face { translate: none; } }
  }
  /* ---------- Crafting (v0.7) ---------- */
  .gz-craft { container: gz-craft / inline-size; display: grid; gap: var(--gz-space-4); width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-craft__main { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: var(--gz-space-4); align-items: start; }
  @container gz-craft (max-width: 519px) { .gz-craft__main { grid-template-columns: minmax(0, 1fr); } }
  .gz-craft__book { display: grid; gap: var(--gz-space-2); min-width: 0; }
  .gz-craft__search { min-height: 44px; }
  .gz-craft__tabs { display: flex; flex-wrap: wrap; gap: 4px; justify-self: start; max-width: 100%; padding: 4px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-craft__tab {
    display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 var(--gz-space-3); border: var(--gz-border-thin) solid transparent; border-radius: var(--gz-radius-sm);
    background: transparent; color: var(--gz-text-muted); font: inherit; font-size: var(--gz-font-size-sm); cursor: pointer;
  }
  @media (hover: hover) { .gz-craft__tab:hover { color: var(--gz-text); } }
  .gz-craft__tab[aria-selected="true"] { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-craft__tab:focus-visible, .gz-craft__recipe:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-craft__tab-icon { display: grid; width: 20px; height: 20px; }
  .gz-craft__tab-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-craft__list { display: grid; align-content: start; gap: 8px; max-height: 440px; overflow: auto; padding: 4px 4px 6px; overscroll-behavior: contain; }
  .gz-craft__recipe {
    display: flex; align-items: center; gap: var(--gz-space-3); width: 100%; min-height: 56px; padding: 6px var(--gz-space-3) 6px 6px; text-align: left;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--gz-surface);
    color: var(--gz-text); font: inherit; cursor: pointer;
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 3px 0 var(--gz-outline);
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-out), box-shadow var(--gz-motion-fast);
  }
  @media (hover: hover) { .gz-craft__recipe:hover { translate: 0 -2px; } }
  .gz-craft__recipe[aria-selected="true"] { background: var(--gz-shadow-plastic), color-mix(in srgb, var(--gz-primary) 18%, var(--gz-surface-top)); box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 3px 0 var(--gz-outline), 0 0 0 3px color-mix(in srgb, var(--gz-primary) 55%, transparent); }
  .gz-craft__recipe[data-state="locked"] { background: var(--gz-surface-sunken); box-shadow: none; }
  .gz-craft__recipe[data-state="locked"] .gz-craft__recipe-icon { filter: grayscale(0.9); opacity: 0.55; }
  .gz-craft__recipe[data-state="short"]:not([aria-selected="true"]) .gz-craft__recipe-icon { opacity: 0.8; }
  .gz-craft__recipe-icon, .gz-craft__title-icon, .gz-craft__job-icon { display: grid; flex-shrink: 0; place-items: center; width: 44px; height: 44px; padding: 4px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-craft__recipe-icon > *, .gz-craft__title-icon > *, .gz-craft__job-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-craft__recipe-text { display: grid; flex: 1; min-width: 0; gap: 2px; }
  .gz-craft__recipe-name { font-size: var(--gz-font-size-sm); line-height: 1.2; }
  .gz-craft__recipe-sub { overflow: hidden; color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); line-height: 1.3; text-overflow: ellipsis; white-space: nowrap; }
  .gz-craft__ready { flex-shrink: 0; padding: 1px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-success); color: var(--gz-success-text); font-size: 12px; line-height: 1.4; }
  .gz-craft__lock { width: 18px; height: 18px; flex-shrink: 0; color: var(--gz-text-muted); }
  .gz-craft__empty, .gz-craft__pick { padding: var(--gz-space-6) var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }

  .gz-craft__bench {
    display: grid; gap: var(--gz-space-4); min-width: 0; margin-bottom: 4px; padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--gz-surface-top);
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline);
  }
  .gz-craft__bench[data-empty] { place-items: center; min-height: 160px; background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-craft__title { display: flex; align-items: center; gap: var(--gz-space-3); }
  .gz-craft__title-icon { width: 52px; height: 52px; }
  .gz-craft__name { margin: 0; font-size: var(--gz-font-size-lg); line-height: 1.2; }
  .gz-craft__section { display: grid; gap: var(--gz-space-2); }
  .gz-craft__heading { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); letter-spacing: 0.04em; text-transform: uppercase; }
  .gz-craft__ings { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
  .gz-craft__ing, .gz-craft__out { display: flex; align-items: center; gap: var(--gz-space-2); min-width: 0; }
  .gz-craft__out { flex-wrap: wrap; }
  .gz-craft__slot { pointer-events: none; }
  .gz-craft__ing-name, .gz-craft__out-name { display: grid; flex: 1; min-width: 0; font-size: var(--gz-font-size-sm); line-height: 1.2; overflow-wrap: anywhere; }
  .gz-craft__ing-count { flex-shrink: 0; font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; color: var(--gz-text-muted); }
  .gz-craft__ing-count b { color: var(--gz-text); font-weight: inherit; }
  .gz-craft__ing[data-short] .gz-craft__ing-count, .gz-craft__ing[data-short] .gz-craft__ing-count b { color: var(--gz-danger-ink); }
  .gz-craft__time { padding: 2px 10px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); font-size: var(--gz-font-size-xs); font-variant-numeric: tabular-nums; }
  .gz-craft__time-label { color: var(--gz-text-muted); }
  .gz-craft__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-3); }
  .gz-craft__stepper { display: inline-flex; align-items: center; gap: var(--gz-space-2); }
  .gz-craft__stepper .gz-button { min-width: 44px; min-height: 44px; }
  .gz-craft__qty { min-width: 2.2ch; font-size: var(--gz-font-size-lg); font-variant-numeric: tabular-nums; text-align: center; }
  .gz-craft__go { flex: 1; min-width: 140px; min-height: 44px; margin-bottom: 0; }
  .gz-craft__hint { margin: -4px 0 0; color: var(--gz-danger-ink); font-size: var(--gz-font-size-sm); }

  .gz-craft__queue { display: grid; gap: var(--gz-space-2); }
  .gz-craft__jobs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
  .gz-craft__job { display: flex; align-items: center; gap: var(--gz-space-3); min-width: 0; padding: 6px var(--gz-space-3) 6px 6px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface); }
  .gz-craft__job-body { display: grid; flex: 1; min-width: 0; gap: 6px; }
  .gz-craft__job-name { overflow: hidden; font-size: var(--gz-font-size-sm); text-overflow: ellipsis; white-space: nowrap; }
  .gz-craft__job-bar { display: block; height: 12px; overflow: hidden; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-craft__job-fill { display: block; height: 100%; border-radius: inherit; background: var(--gz-info); transition: width 500ms linear; }
  .gz-craft__job[data-done] .gz-craft__job-fill { background: var(--gz-success); }
  .gz-craft__job-time { flex-shrink: 0; font-size: var(--gz-font-size-xs); font-variant-numeric: tabular-nums; color: var(--gz-text-muted); }
  .gz-craft__job-btn { flex-shrink: 0; min-height: 40px; margin-bottom: 0; }
  @media (prefers-reduced-motion: reduce) { .gz-craft__recipe, .gz-craft__job-fill { transition: none; } @media (hover: hover) { .gz-craft__recipe:hover { translate: none; } } }

  /* ---------- Order Board (v0.7) ---------- */
  .gz-orders { container: gz-orders / inline-size; display: grid; gap: var(--gz-space-3); width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-orders__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2) var(--gz-space-4); }
  .gz-orders__title { font-size: var(--gz-font-size-lg); line-height: 1.2; }
  .gz-orders__refresh { margin-left: auto; padding: 4px 12px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }
  .gz-orders__empty { padding: var(--gz-space-6) var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }
  .gz-orders__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(var(--card, 260px), 100%), 1fr)); gap: 22px 16px; margin: 0; padding: 10px 4px 4px; list-style: none; }
  .gz-orders__note {
    position: relative; display: grid; align-content: start; gap: var(--gz-space-2); min-width: 0; margin-bottom: 4px; padding: var(--gz-space-4) var(--gz-space-3) var(--gz-space-3); rotate: var(--tilt, 0deg);
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), linear-gradient(180deg, color-mix(in srgb, var(--gz-reward) 16%, var(--gz-surface-top)), color-mix(in srgb, var(--gz-reward) 6%, var(--gz-surface)));
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline);
    transition: rotate var(--gz-motion-base) var(--gz-motion-ease-bounce), translate var(--gz-motion-fast) var(--gz-motion-ease-out);
  }
  @media (hover: hover) { .gz-orders__note:hover { rotate: 0deg; translate: 0 -2px; } }
  .gz-orders__note[data-ready] { border-color: color-mix(in srgb, var(--gz-success) 70%, var(--gz-outline)); }
  .gz-orders__note[data-status="delivered"], .gz-orders__note[data-status="expired"] { background: var(--gz-surface-sunken); }
  .gz-orders__note[data-status="delivered"] > :not(.gz-orders__stamp, .gz-orders__pin), .gz-orders__note[data-status="expired"] > :not(.gz-orders__stamp, .gz-orders__pin) { opacity: 0.45; }
  .gz-orders__pin { position: absolute; left: 50%; top: -9px; width: 16px; height: 16px; translate: -50% 0; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 50%; background: radial-gradient(circle at 35% 30%, rgb(255 255 255 / 0.55), transparent 45%), var(--gz-danger); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-orders__discard { position: absolute; right: 2px; top: 2px; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: transparent; color: var(--gz-text-muted); cursor: pointer; }
  .gz-orders__discard svg { width: 16px; height: 16px; }
  @media (hover: hover) { .gz-orders__discard:hover { background: color-mix(in srgb, var(--gz-text) 8%, transparent); color: var(--gz-danger-ink); } }
  .gz-orders__discard:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -2px; }
  .gz-orders__who { display: flex; align-items: center; gap: var(--gz-space-2); padding-right: 36px; }
  .gz-orders__portrait { display: grid; flex-shrink: 0; place-items: center; width: 44px; height: 44px; overflow: hidden; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-sunken); font-size: var(--gz-font-size-lg); }
  .gz-orders__portrait > * { width: 100%; height: 100%; object-fit: cover; }
  .gz-orders__who-text { display: grid; min-width: 0; gap: 2px; }
  .gz-orders__customer { overflow: hidden; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap; }
  .gz-orders__time { min-height: 1em; font-size: var(--gz-font-size-xs); font-variant-numeric: tabular-nums; color: var(--gz-text-muted); }
  .gz-orders__time[data-urgent] { color: var(--gz-danger-ink); animation: gz-glint 1.2s ease-in-out infinite; }
  .gz-orders__label { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); letter-spacing: 0.04em; text-transform: uppercase; }
  .gz-orders__items { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
  .gz-orders__item { display: flex; align-items: center; gap: var(--gz-space-2); min-width: 0; }
  .gz-orders__slot { pointer-events: none; }
  .gz-orders__item-name { flex: 1; min-width: 0; overflow: hidden; font-size: var(--gz-font-size-sm); text-overflow: ellipsis; white-space: nowrap; }
  .gz-orders__item-count { flex-shrink: 0; font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; color: var(--gz-text-muted); }
  .gz-orders__item-count b { color: var(--gz-text); font-weight: inherit; }
  .gz-orders__item[data-short] .gz-orders__item-count, .gz-orders__item[data-short] .gz-orders__item-count b { color: var(--gz-danger-ink); }
  .gz-orders__reward { display: flex; flex-wrap: wrap; align-items: center; gap: 4px var(--gz-space-3); padding-top: var(--gz-space-2); border-top: 2px dashed color-mix(in srgb, var(--gz-text-muted) 45%, transparent); }
  .gz-orders__prizes { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
  .gz-orders__prize { display: inline-flex; align-items: center; gap: 4px; font-size: var(--gz-font-size-sm); }
  .gz-orders__prize-icon { display: grid; width: 20px; height: 20px; }
  .gz-orders__prize-icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-orders__deliver { width: 100%; min-height: 44px; margin-bottom: 0; }
  .gz-orders__stamp { position: absolute; inset: 0; display: grid; place-items: center; border-radius: inherit; pointer-events: none; }
  .gz-orders__stamp > span {
    padding: 4px 18px; border: 4px solid var(--gz-success); border-radius: var(--gz-radius-md); background: color-mix(in srgb, var(--gz-surface-top) 85%, transparent);
    color: color-mix(in srgb, var(--gz-success) 55%, var(--gz-text)); font-size: var(--gz-font-size-xl); letter-spacing: 0.08em; text-transform: uppercase; rotate: -10deg;
    animation: gz-stamp 420ms var(--gz-motion-ease-bounce) both;
  }
  .gz-orders__stamp[data-status="expired"] > span { border-color: var(--gz-danger); color: var(--gz-danger-ink); }
  @media (prefers-reduced-motion: reduce) {
    .gz-orders__note { transition: none; }
    @media (hover: hover) { .gz-orders__note:hover { translate: none; } }
    .gz-orders__time[data-urgent] { animation: none; }
    .gz-orders__stamp > span { animation: none; }
  }

  /* ---------- Leaderboard (v0.7) ---------- */
  .gz-ranks { container: gz-ranks / inline-size; display: grid; gap: var(--gz-space-3); width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-ranks__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2) var(--gz-space-4); }
  .gz-ranks__title { font-size: var(--gz-font-size-lg); line-height: 1.2; }
  .gz-ranks__tabs { display: inline-flex; flex-wrap: wrap; gap: 4px; max-width: 100%; margin-left: auto; padding: 4px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-ranks__tab { min-height: 36px; padding: 0 var(--gz-space-3); border: var(--gz-border-thin) solid transparent; border-radius: var(--gz-radius-sm); background: transparent; color: var(--gz-text-muted); font: inherit; font-size: var(--gz-font-size-sm); cursor: pointer; }
  @media (hover: hover) { .gz-ranks__tab:hover { color: var(--gz-text); } }
  .gz-ranks__tab[aria-selected="true"] { border-color: var(--gz-outline); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-ranks__tab:focus-visible, button.gz-ranks__step:focus-visible, button.gz-ranks__row:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-ranks__scroll { display: grid; align-content: start; gap: var(--gz-space-3); min-width: 0; }
  .gz-ranks__scroll[data-scroll] { overflow: auto; overscroll-behavior: contain; padding: 4px; }

  .gz-ranks__podium { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: end; gap: 8px; margin: 0; padding: 18px 0 0; list-style: none; width: 100%; max-width: 640px; justify-self: center; }
  .gz-ranks__spot { display: flex; min-width: 0; }
  .gz-ranks__step {
    --medal: var(--gz-reward); --lift: 0px;
    all: unset; box-sizing: border-box; position: relative; display: grid; justify-items: center; align-content: start; gap: 4px; width: 100%; min-width: 0; margin-bottom: 4px; padding: 22px 6px 10px; text-align: center;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg) var(--gz-radius-lg) var(--gz-radius-sm) var(--gz-radius-sm); color: var(--gz-text); font: inherit;
    background: var(--gz-shadow-plastic), linear-gradient(180deg, color-mix(in srgb, var(--medal) 28%, var(--gz-surface-top)), var(--gz-surface) 80%);
    box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline);
    min-height: calc(132px + var(--lift)); transition: translate var(--gz-motion-fast) var(--gz-motion-ease-out);
  }
  button.gz-ranks__step { cursor: pointer; }
  @media (hover: hover) { button.gz-ranks__step:hover { translate: 0 -2px; } }
  .gz-ranks__spot[data-place="1"] .gz-ranks__step { --medal: #F2C14E; --lift: 28px; }
  .gz-ranks__spot[data-place="2"] .gz-ranks__step { --medal: #C9D0DA; --lift: 10px; }
  .gz-ranks__spot[data-place="3"] .gz-ranks__step { --medal: #D9955B; --lift: 0px; }
  .gz-ranks__spot[data-mine] .gz-ranks__step { box-shadow: inset 0 3px 0 rgb(255 255 255 / 0.4), 0 4px 0 var(--gz-outline), 0 0 0 3px var(--gz-primary); }
  .gz-ranks__crown { position: absolute; left: 50%; top: -15px; display: grid; place-items: center; width: 30px; height: 30px; translate: -50% 0; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: 50%; background: var(--medal); color: #2b2118; font-size: var(--gz-font-size-sm); line-height: 1; }
  .gz-ranks__avatar { display: grid; flex-shrink: 0; place-items: center; width: 40px; height: 40px; overflow: hidden; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-sunken); font-size: var(--gz-font-size-md); }
  .gz-ranks__avatar > * { width: 100%; height: 100%; object-fit: cover; }
  .gz-ranks__step .gz-ranks__avatar { width: 52px; height: 52px; }
  .gz-ranks__spot[data-place="1"] .gz-ranks__avatar { width: 64px; height: 64px; }
  .gz-ranks__name { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px 6px; max-width: 100%; font-size: var(--gz-font-size-sm); line-height: 1.2; overflow-wrap: anywhere; }
  .gz-ranks__you { padding: 0 7px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-primary); color: var(--gz-primary-text); font-size: 12px; line-height: 1.5; }
  .gz-ranks__sub { max-width: 100%; overflow: hidden; color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); text-overflow: ellipsis; white-space: nowrap; }
  .gz-ranks__score { font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }
  .gz-ranks__delta { display: inline-flex; align-items: center; flex-shrink: 0; font-size: var(--gz-font-size-xs); font-variant-numeric: tabular-nums; color: var(--gz-text-muted); }
  .gz-ranks__delta[data-dir="up"] { color: color-mix(in srgb, var(--gz-success) 60%, var(--gz-text)); }
  .gz-ranks__delta[data-dir="down"] { color: var(--gz-danger-ink); }
  .gz-ranks__row[data-mine] .gz-ranks__delta[data-dir="down"] { color: color-mix(in srgb, var(--gz-danger) 50%, var(--gz-text)); }

  .gz-ranks__rows { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
  .gz-ranks__row {
    all: unset; box-sizing: border-box; display: flex; align-items: center; gap: var(--gz-space-3); width: 100%; min-width: 0; min-height: 56px; padding: 6px var(--gz-space-3);
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface); color: var(--gz-text); font: inherit;
  }
  button.gz-ranks__row { cursor: pointer; transition: translate var(--gz-motion-fast) var(--gz-motion-ease-out); }
  @media (hover: hover) { button.gz-ranks__row:hover { translate: 0 -1px; background: var(--gz-surface-top); } }
  .gz-ranks__row[data-mine] { border-width: var(--gz-border-thick); border-color: var(--gz-primary); background: color-mix(in srgb, var(--gz-primary) 14%, var(--gz-surface-top)); }
  .gz-ranks__rank { min-width: 2.4ch; font-size: var(--gz-font-size-md); font-variant-numeric: tabular-nums; text-align: center; color: var(--gz-text-muted); }
  .gz-ranks__row[data-mine] .gz-ranks__rank { color: var(--gz-text); }
  .gz-ranks__who { display: grid; flex: 1; min-width: 0; gap: 1px; }
  .gz-ranks__row .gz-ranks__name { justify-content: flex-start; flex-wrap: nowrap; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .gz-ranks__row .gz-ranks__score { flex-shrink: 0; }
  .gz-ranks__pin { position: sticky; bottom: 4px; z-index: 1; border-radius: var(--gz-radius-lg); animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out) both; }
  .gz-ranks__pin .gz-ranks__row { background: color-mix(in srgb, var(--gz-primary) 16%, var(--gz-surface-top)); box-shadow: 0 8px 18px -6px rgb(0 0 0 / 0.35), 0 3px 0 var(--gz-outline); }
  .gz-ranks__skeleton { display: flex; align-items: center; gap: var(--gz-space-3); min-height: 56px; padding: 6px var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-outline-soft); border-radius: var(--gz-radius-lg); background: var(--gz-surface); list-style: none; }
  .gz-ranks__sk-rank { width: 24px; height: 16px; }
  .gz-ranks__sk-avatar { width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; }
  .gz-ranks__sk-name { flex: 1; max-width: 160px; height: 16px; }
  .gz-ranks__sk-score { width: 56px; height: 16px; margin-left: auto; }
  .gz-ranks__more { justify-self: center; min-height: 44px; margin-bottom: 0; }
  .gz-ranks__empty { padding: var(--gz-space-6) var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }
  @container gz-ranks (max-width: 419px) {
    .gz-ranks__podium { gap: 5px; }
    .gz-ranks__step { padding-inline: 3px; }
    .gz-ranks__step .gz-ranks__avatar { width: 44px; height: 44px; }
    .gz-ranks__spot[data-place="1"] .gz-ranks__avatar { width: 54px; height: 54px; }
    .gz-ranks__sub { display: none; }
    .gz-ranks__tabs { margin-left: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    button.gz-ranks__step, button.gz-ranks__row { transition: none; }
    @media (hover: hover) { button.gz-ranks__step:hover, button.gz-ranks__row:hover { translate: none; } }
    .gz-ranks__pin { animation: none; }
  }


  /* ---------- Quest Log (v0.7) ---------- */
  /* reward chips, shared with Daily Reward */
  .gz-rwd { display: inline-flex; align-items: center; gap: 6px; padding: 3px 12px 3px 4px; border: 2px solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); color: var(--gz-text); font-size: 14px; font-weight: 700; line-height: 1.2; font-variant-numeric: tabular-nums; }
  .gz-rwd__icon { display: grid; flex-shrink: 0; place-items: center; width: 26px; height: 26px; }
  .gz-rwd__icon > svg, .gz-rwd__icon > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-rwd__letter { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 50%; background: var(--cur, var(--gz-surface-top)); color: var(--gz-text); font-size: 13px; font-weight: 800; }
  .gz-rwd__text b { font-weight: 800; }
  .gz-rwd[data-layout="stack"] { flex-direction: column; gap: 1px; padding: 0; border: 0; background: none; font-size: 13px; }
  .gz-rwd[data-layout="stack"] .gz-rwd__icon { width: var(--rwd-icon, 36px); height: var(--rwd-icon, 36px); }
  .gz-rwd-list { display: flex; flex-wrap: wrap; gap: 6px 8px; }

  .gz-quests { container: gz-quests / inline-size; width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-quests__layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .gz-quests__list-pane { min-width: 0; }
  .gz-quests__tabs-root { gap: 10px; }
  .gz-quests__tabs { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; width: 100%; }
  .gz-quests__tabs .gz-tabs__trigger { justify-content: center; padding-inline: 8px; }
  .gz-quests__scroll { max-height: var(--q-h); overflow: auto; margin: -4px -6px; padding: 4px 6px 10px; overscroll-behavior: contain; }
  .gz-quests__scroll:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -2px; }
  .gz-quests__count-pill { display: inline-grid; place-items: center; min-width: 22px; height: 20px; margin-left: 6px; padding: 0 6px; border-radius: 99px; background: var(--gz-surface-sunken); color: var(--gz-text); font-size: 12px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-quests__list { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
  .gz-quests__empty, .gz-quests__placeholder { margin: 0; padding: 28px 12px; color: var(--gz-text-muted); font-size: 15px; text-align: center; }

  .gz-quests__row {
    display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; align-items: center; gap: 12px; width: 100%; min-height: 64px; padding: 10px 12px;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: var(--gz-shadow-plastic), var(--gz-surface-top); color: var(--gz-text); font: inherit; text-align: left; cursor: pointer;
    box-shadow: 0 3px 0 var(--gz-outline); -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  @media (hover: hover) { .gz-quests__row:hover { translate: 0 -2px; box-shadow: 0 5px 0 var(--gz-outline); } }
  .gz-quests__row:active { translate: 0 2px; box-shadow: 0 1px 0 var(--gz-outline); }
  .gz-quests__row:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-quests__row[data-selected] { background: var(--gz-shadow-plastic), color-mix(in srgb, var(--gz-reward) 30%, var(--gz-surface-top)); }
  .gz-quests__row[data-status="claimed"], .gz-quests__row[data-status="failed"] { background: var(--gz-surface-sunken); box-shadow: 0 2px 0 color-mix(in srgb, var(--gz-outline) 55%, transparent); }
  .gz-quests__row-main { display: grid; gap: 3px; min-width: 0; }
  .gz-quests__row-title { font-size: 16px; font-weight: 800; line-height: 1.2; overflow-wrap: anywhere; }
  .gz-quests__row-sub { display: flex; flex-wrap: wrap; gap: 0 8px; color: var(--gz-text-muted); font-size: 12.5px; font-weight: 600; }
  .gz-quests__row-sub > span + span::before { content: "·"; margin-right: 8px; }
  .gz-quests__row-sub [data-late] { color: var(--gz-danger-ink, var(--gz-danger)); }
  .gz-quests__row-bar { display: block; height: 6px; overflow: hidden; border-radius: 99px; background: color-mix(in srgb, var(--gz-text) 14%, transparent); }
  .gz-quests__row-bar > span { display: block; height: 100%; border-radius: 99px; background: var(--gz-success); transition: width var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-quests__row-tags { display: grid; justify-items: end; gap: 4px; }
  .gz-quests__pin { width: 20px; height: 20px; color: var(--gz-primary); }
  .gz-quests__giver { display: grid; flex-shrink: 0; place-items: center; width: 44px; height: 44px; padding: 5px; border: 2px solid var(--gz-outline); border-radius: 50%; background: color-mix(in srgb, var(--gz-info) 28%, var(--gz-surface-top)); color: var(--gz-text); font-size: 18px; font-weight: 800; box-shadow: 0 2px 0 var(--gz-outline); }
  .gz-quests__giver > svg, .gz-quests__giver > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-quests__tag { display: inline-block; padding: 1px 9px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-sunken); color: var(--gz-text); font-size: 12px; font-weight: 800; white-space: nowrap; }
  .gz-quests__tag[data-status="complete"] { background: var(--gz-reward); color: var(--gz-reward-text); animation: gz-quests-glint 1.8s ease-in-out infinite; }
  .gz-quests__tag[data-status="failed"] { background: var(--gz-danger); color: var(--gz-danger-text); }
  @keyframes gz-quests-glint { 0%, 100% { scale: 1; } 50% { scale: 1.08; } }

  /* details */
  .gz-quests__detail { min-width: 0; max-height: var(--q-h); overflow: auto; padding: 16px; border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface-top); box-shadow: 0 4px 0 var(--gz-outline), 0 12px 18px -10px var(--gz-contact); overscroll-behavior: contain; }
  .gz-quests__detail[data-empty] { display: grid; align-content: center; min-height: 200px; border-style: dashed; background: var(--gz-surface); box-shadow: none; }
  .gz-quests__detail-body { display: grid; gap: 14px; animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out) both; }
  .gz-quests__back { display: none; align-items: center; gap: 6px; justify-self: start; min-height: 44px; margin: -8px 0 -4px -8px; padding: 0 12px 0 6px; border: 0; border-radius: var(--gz-radius-full); background: none; color: var(--gz-text); font: inherit; font-weight: 800; cursor: pointer; }
  .gz-quests__back svg { width: 20px; height: 20px; }
  @media (hover: hover) { .gz-quests__back:hover { background: var(--gz-surface-sunken); } }
  .gz-quests__back:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-quests__head { display: flex; align-items: center; gap: 12px; }
  .gz-quests__titles { flex: 1; min-width: 0; }
  .gz-quests__titles h3 { margin: 0; font-size: 20px; font-weight: 800; line-height: 1.2; overflow-wrap: anywhere; }
  .gz-quests__titles p { display: flex; flex-wrap: wrap; gap: 0 8px; margin: 2px 0 0; color: var(--gz-text-muted); font-size: 13.5px; font-weight: 600; }
  .gz-quests__titles p > span + span::before { content: "·"; margin-right: 8px; }
  .gz-quests__desc { font-size: 15px; line-height: 1.5; }
  .gz-quests__section { display: grid; gap: 8px; }
  .gz-quests__section h4 { margin: 0; color: var(--gz-text-muted); font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
  .gz-quests__objectives { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
  .gz-quests__objectives > li { display: grid; grid-template-columns: 22px minmax(0, 1fr) auto; align-items: center; gap: 4px 8px; margin: 0; padding: 0; }
  .gz-quests__objectives .gz-quests__bar { grid-column: 2 / -1; }
  .gz-quests__check { display: grid; place-items: center; width: 22px; height: 22px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-sunken); }
  .gz-quests__check svg { width: 14px; height: 14px; }
  [data-done] > .gz-quests__check { background: var(--gz-success); color: var(--gz-success-text); }
  .gz-quests__objective { font-size: 15px; font-weight: 700; overflow-wrap: anywhere; }
  [data-done] > .gz-quests__objective { color: var(--gz-text-muted); text-decoration: line-through; text-decoration-thickness: 2px; }
  .gz-quests__count { font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-quests__bar { display: block; height: 10px; overflow: hidden; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-quests__bar-fill { display: block; height: 100%; border-radius: 99px; background: var(--gz-success); transition: width var(--gz-motion-base) var(--gz-motion-ease-out); }
  .gz-quests__time { margin: 0; font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-quests__time[data-late] { color: var(--gz-danger-ink, var(--gz-danger)); }
  .gz-quests__time[data-muted] { color: var(--gz-text-muted); font-weight: 600; }
  .gz-quests__actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .gz-quests__actions .gz-button { min-height: 44px; }
  .gz-quests__btn-pin { width: 18px; height: 18px; margin-right: 6px; }
  .gz-quests__actions [aria-pressed="true"] .gz-quests__btn-pin { color: var(--gz-primary); }

  /* narrow: a stacked view, the list or the details with a back button */
  @container gz-quests (max-width: 639px) {
    .gz-quests__layout[data-detail] .gz-quests__list-pane { display: none; }
    .gz-quests__layout:not([data-detail]) .gz-quests__detail { display: none; }
    .gz-quests__back { display: inline-flex; }
    .gz-quests__detail { max-height: none; }
  }
  @container gz-quests (min-width: 640px) {
    .gz-quests__layout { grid-template-columns: minmax(290px, 0.9fr) minmax(0, 1.3fr); align-items: start; }
  }

  /* HUD tracker */
  .gz-qtrack { display: grid; gap: 8px; width: 270px; max-width: 100%; padding: 10px 12px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--gz-surface-top); color: var(--gz-text); box-shadow: 0 3px 0 var(--gz-outline), 0 10px 16px -10px var(--gz-contact); }
  .gz-qtrack__title { color: var(--gz-text-muted); font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
  .gz-qtrack__list { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
  .gz-qtrack__quest { display: grid; gap: 4px; margin: 0; padding: 0; }
  .gz-qtrack__name { justify-self: start; padding: 0; border: 0; background: none; color: var(--gz-text); font: inherit; font-size: 14.5px; font-weight: 800; text-align: left; }
  button.gz-qtrack__name { min-height: 24px; cursor: pointer; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--gz-text) 30%, transparent); text-underline-offset: 3px; }
  @media (hover: hover) { button.gz-qtrack__name:hover { text-decoration-color: currentColor; } }
  button.gz-qtrack__name:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; border-radius: 4px; }
  .gz-qtrack__ready { justify-self: start; padding: 1px 9px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-reward); color: var(--gz-reward-text); font-size: 12px; font-weight: 800; }
  .gz-qtrack__objs { display: grid; gap: 5px; margin: 0; padding: 0; list-style: none; }
  .gz-qtrack__objs > li { display: grid; gap: 3px; margin: 0; padding: 0; }
  .gz-qtrack__obj-row { display: flex; justify-content: space-between; gap: 8px; font-size: 12.5px; font-weight: 600; }
  .gz-qtrack__obj { min-width: 0; overflow-wrap: anywhere; }
  .gz-qtrack__n { font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-qtrack li[data-done] .gz-qtrack__obj { color: var(--gz-text-muted); text-decoration: line-through; }
  .gz-qtrack .gz-quests__bar { height: 7px; border-width: 1.5px; box-shadow: none; }

  @media (prefers-reduced-motion: reduce) {
    .gz-quests__row, .gz-quests__row-bar > span, .gz-quests__bar-fill { transition-duration: 1ms !important; }
    .gz-quests__tag[data-status="complete"], .gz-quests__detail-body { animation: none !important; }
    @media (hover: hover) { .gz-quests__row:hover { translate: none; } }
  }

  /* ---------- Achievements (v0.7) ---------- */
  .gz-ach { container: gz-ach / inline-size; display: grid; gap: 14px; width: 100%; min-width: 0; color: var(--gz-text); }
  .gz-ach__header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 16px; }
  .gz-ach__stats { display: grid; flex: 1 1 220px; gap: 6px; min-width: 0; }
  .gz-ach__count { font-size: 18px; font-weight: 800; line-height: 1.2; }
  .gz-ach__score { color: var(--gz-text-muted); font-size: 14px; font-weight: 700; }
  .gz-ach__meter { display: block; height: 12px; overflow: hidden; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-ach__meter > span { display: block; height: 100%; border-radius: 99px; background: var(--gz-reward); transition: width var(--gz-motion-slow) var(--gz-motion-ease-out); }
  .gz-ach__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 12px; margin: 0; padding: 0 0 4px; list-style: none; }
  .gz-ach__grid > li { display: grid; margin: 0; padding: 0; }
  .gz-ach__badge {
    display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 7px; width: 100%; min-height: 128px; padding: 12px 8px 10px;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: var(--gz-shadow-plastic), var(--gz-surface-top); color: var(--gz-text); font: inherit; text-align: center; cursor: pointer;
    box-shadow: 0 3px 0 var(--gz-outline); -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  @media (hover: hover) { .gz-ach__badge:hover { translate: 0 -2px; box-shadow: 0 5px 0 var(--gz-outline); } }
  .gz-ach__badge:active { translate: 0 2px; box-shadow: 0 1px 0 var(--gz-outline); }
  .gz-ach__badge:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-ach__badge[data-selected] { background: var(--gz-shadow-plastic), color-mix(in srgb, var(--rarity, var(--gz-reward)) 24%, var(--gz-surface-top)); }
  .gz-ach__badge[data-state="locked"] { background: var(--gz-surface-sunken); box-shadow: 0 2px 0 color-mix(in srgb, var(--gz-outline) 55%, transparent); }
  .gz-ach__badge[data-state="locked"][data-selected] { background: color-mix(in srgb, var(--rarity, var(--gz-reward)) 14%, var(--gz-surface-sunken)); }
  .gz-ach__medal {
    display: grid; flex-shrink: 0; place-items: center; width: 60px; height: 60px; padding: 11px; border: 3px solid var(--rarity, var(--gz-outline)); border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, color-mix(in srgb, #fff 55%, transparent), transparent 55%), color-mix(in srgb, var(--rarity, var(--gz-reward)) 30%, var(--gz-surface-top));
    box-shadow: 0 0 0 2px var(--gz-outline), 0 3px 0 2px var(--gz-outline); color: var(--gz-text);
  }
  .gz-ach__medal > svg, .gz-ach__medal > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-ach__badge[data-state="locked"] .gz-ach__medal { border-color: color-mix(in srgb, var(--gz-text-muted) 60%, transparent); background: var(--gz-surface); box-shadow: 0 0 0 2px color-mix(in srgb, var(--gz-outline) 55%, transparent); }
  .gz-ach__badge[data-state="locked"] .gz-ach__medal > :is(svg, img) { filter: grayscale(1); opacity: 0.45; }
  .gz-ach__q { color: var(--gz-text-muted); font-size: 26px; font-weight: 800; line-height: 1; }
  .gz-ach__badge[data-state="unlocked"] .gz-ach__q { color: var(--gz-text); }
  .gz-ach__name { display: -webkit-box; overflow: hidden; font-size: 13.5px; font-weight: 800; line-height: 1.2; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; }
  .gz-ach__badge[data-state="locked"] .gz-ach__name { color: var(--gz-text-muted); }
  .gz-ach__prog { display: block; width: 78%; height: 7px; margin-top: auto; overflow: hidden; border: 1.5px solid var(--gz-outline); border-radius: 99px; background: var(--gz-surface-top); }
  .gz-ach__prog > span { display: block; height: 100%; background: var(--gz-success); }
  .gz-ach__empty, .gz-ach__hint { margin: 0; padding: 20px 12px; color: var(--gz-text-muted); font-size: 15px; text-align: center; }
  .gz-ach__hint { padding: 0; }
  .gz-ach__detail { display: grid; align-content: center; min-height: 92px; padding: 14px 16px; border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface-top); box-shadow: 0 4px 0 var(--gz-outline); }
  .gz-ach__detail[data-empty] { border-style: dashed; background: var(--gz-surface); box-shadow: none; }
  .gz-ach__detail-body { display: flex; align-items: center; gap: 16px; animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out) both; }
  .gz-ach__detail-text { display: grid; gap: 4px; min-width: 0; }
  .gz-ach__detail-text p { margin: 0; font-size: 14.5px; line-height: 1.4; }
  .gz-ach__detail-head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font-size: 17px; }
  .gz-ach__pts { padding: 1px 9px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-reward); color: var(--gz-reward-text); font-size: 12.5px; font-weight: 800; }
  .gz-ach .gz-ach__when { color: var(--gz-text-muted); font-size: 13px; font-weight: 700; }

  /* unlock toast (achievementToast) */
  .gz-toast--achievement { --tone: color-mix(in srgb, var(--gz-reward) 22%, var(--gz-surface-top)); }
  .gz-toast--achievement [data-icon] { width: 52px; height: 52px; }
  .gz-ach-toast { display: grid; gap: 1px; }
  .gz-ach-toast__kicker { color: var(--gz-text); font-size: 12px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
  .gz-ach-toast__medal {
    display: grid; place-items: center; width: 100%; height: 100%; padding: 8px; border: 3px solid var(--rarity, var(--gz-outline)); border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, color-mix(in srgb, #fff 55%, transparent), transparent 55%), color-mix(in srgb, var(--rarity, var(--gz-reward)) 35%, var(--gz-surface-top));
    box-shadow: 0 0 0 2px var(--gz-outline), 0 3px 0 2px var(--gz-outline); color: var(--gz-text); font-weight: 800;
    animation: gz-ach-pop 700ms var(--gz-motion-ease-out) 120ms both;
  }
  .gz-ach-toast__medal > svg, .gz-ach-toast__medal > img { width: 100%; height: 100%; object-fit: contain; }
  @keyframes gz-ach-pop { 0% { opacity: 0; scale: 0.2; rotate: -40deg; } 55% { opacity: 1; scale: 1.28; rotate: 12deg; } 78% { scale: 0.94; rotate: -4deg; } 100% { scale: 1; rotate: 0deg; } }

  @media (prefers-reduced-motion: reduce) {
    .gz-ach__badge, .gz-ach__meter > span { transition-duration: 1ms !important; }
    @media (hover: hover) { .gz-ach__badge:hover { translate: none; } }
    .gz-ach__detail-body, .gz-ach-toast__medal { animation: none !important; }
  }

  /* ---------- Daily Reward (v0.7) ---------- */
  .gz-daily { container: gz-daily / inline-size; display: grid; gap: 14px; width: 100%; min-width: 0; padding: 16px; border: 3px solid var(--gz-outline); border-radius: var(--gz-radius-xl); background: var(--gz-shadow-plastic), var(--gz-surface-top); color: var(--gz-text); box-shadow: 0 4px 0 var(--gz-outline), 0 14px 20px -12px var(--gz-contact); }
  .gz-daily[data-bare] { padding: 0; border: 0; background: none; box-shadow: none; }
  .gz-daily__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
  .gz-daily__title { margin: 0; font-size: 20px; font-weight: 800; line-height: 1.2; }
  .gz-daily__streak { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; padding: 3px 12px 3px 8px; border: 2px solid var(--gz-outline); border-radius: 99px; background: color-mix(in srgb, var(--gz-reward) 35%, var(--gz-surface-top)); color: var(--gz-text); font-size: 14px; font-weight: 800; }
  .gz-daily__streak svg { width: 20px; height: 20px; }
  .gz-daily__grid { display: grid; grid-template-columns: repeat(var(--dr-cols, 4), minmax(0, 1fr)); gap: 10px; margin: 0; padding: 0 0 4px; list-style: none; }
  .gz-daily__cell { display: grid; grid-template-columns: minmax(0, 1fr); margin: 0; padding: 0; }
  .gz-daily__cell[data-big] { grid-column: span 2; }
  .gz-daily__tile {
    --rwd-icon: 36px; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 6px; width: 100%; min-height: 108px; padding: 8px 6px;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--gz-surface-top); color: var(--gz-text);
    font: inherit; text-align: center; box-shadow: 0 3px 0 var(--gz-outline); -webkit-tap-highlight-color: transparent;
  }
  .gz-daily__tile[data-big] { --rwd-icon: 52px; background: var(--gz-shadow-plastic), color-mix(in srgb, var(--gz-reward) 16%, var(--gz-surface-top)); }
  button.gz-daily__tile { cursor: pointer; transition: box-shadow var(--gz-motion-fast) ease-out; }
  button.gz-daily__tile:active { translate: 0 2px; box-shadow: 0 1px 0 var(--gz-outline); }
  .gz-daily__tile:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-daily__day { color: var(--gz-text-muted); font-size: 12.5px; font-weight: 800; line-height: 1.2; }
  .gz-daily__icon { display: grid; place-items: center; width: var(--rwd-icon); height: var(--rwd-icon); }
  .gz-daily__icon > svg, .gz-daily__icon > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-daily__rewards { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 4px 8px; }
  .gz-daily__foot { display: grid; place-items: center; min-height: 24px; }
  .gz-daily__done { display: grid; place-items: center; width: 24px; height: 24px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-success); color: var(--gz-success-text); }
  .gz-daily__done svg { width: 14px; height: 14px; }
  .gz-daily__pill { padding: 1px 12px; border: 2px solid var(--gz-outline); border-radius: 99px; background: var(--gz-reward); color: var(--gz-reward-text); font-size: 12.5px; font-weight: 800; }
  .gz-daily__miss { color: var(--gz-text-muted); font-size: 12px; font-weight: 800; }
  .gz-daily__tile[data-state="claimed"] { background: var(--gz-surface-sunken); box-shadow: 0 2px 0 color-mix(in srgb, var(--gz-outline) 55%, transparent); }
  /* A claimed day dims its pictures, not its text: the amounts keep the muted text colour, which meets 4.5:1. */
  .gz-daily__tile[data-state="claimed"] :is(.gz-daily__icon, .gz-daily__rewards .gz-rwd__icon) { opacity: 0.6; }
  .gz-daily__tile[data-state="claimed"] .gz-daily__rewards { color: var(--gz-text-muted); }
  .gz-daily__tile[data-state="missed"] { border-style: dashed; border-color: color-mix(in srgb, var(--gz-outline) 55%, transparent); background: var(--gz-surface-sunken); box-shadow: none; }
  .gz-daily__tile[data-state="missed"] :is(.gz-daily__icon, .gz-daily__rewards) { opacity: 0.5; filter: grayscale(1); }
  .gz-daily__tile[data-state="today"] { background: var(--gz-shadow-plastic), color-mix(in srgb, var(--gz-reward) 38%, var(--gz-surface-top)); box-shadow: 0 3px 0 var(--gz-outline), 0 0 0 4px color-mix(in srgb, var(--gz-reward) 55%, transparent); }
  .gz-daily__tile[data-state="today"] .gz-daily__day { color: var(--gz-text); }
  button.gz-daily__tile[data-state="today"] { animation: gz-daily-bounce 1.6s ease-in-out infinite; }
  @media (hover: hover) { button.gz-daily__tile[data-state="today"]:hover { animation-play-state: paused; } }
  @keyframes gz-daily-bounce { 0%, 100% { translate: 0 0; } 40% { translate: 0 -5px; } 60% { translate: 0 -5px; } 80% { translate: 0 0; } }
  .gz-daily__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 14px; }
  .gz-daily__bar:empty { display: none; }
  .gz-daily__status { font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .gz-daily__bar .gz-button { min-height: 44px; margin-left: auto; }
  @container gz-daily (min-width: 560px) {
    .gz-daily:not([data-columns]) .gz-daily__grid { grid-template-columns: repeat(var(--dr-slots), minmax(0, 1fr)); }
    .gz-daily__tile { min-height: 132px; }
  }
  @container gz-daily (min-width: 560px) and (max-width: 720px) {
    .gz-daily__tile:not([data-big]) .gz-daily__pill { padding-inline: 4px; }
  }
  @media (prefers-reduced-motion: reduce) {
    button.gz-daily__tile[data-state="today"] { animation: none !important; }
  }

  .gz-skeleton { border-radius: var(--gz-radius-md); background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--gz-surface-top) 70%, transparent) 50%, transparent 70%) 0 0 / 300% 100%, var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); animation: gz-sheen 1.6s ease-in-out infinite; }

  /* ---------- Site header ---------- */
  .gz-site-header { position: relative; container: gz-site-header / inline-size; box-sizing: border-box; width: 100%; border-block-end: var(--gz-border-thick) solid color-mix(in srgb, var(--gz-text) 22%, transparent); color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-site-header[data-sticky] { position: sticky; inset-block-start: 0; z-index: 40; background: var(--gz-surface); }
  /* on the content, not the root: scroll-padding would also move the page when the header's own controls get focus */
  :root:has(.gz-site-header[data-sticky]) :where(main, main :is([id], a, button, input, select, textarea, [tabindex])) { scroll-margin-top: 5rem; }
  .gz-site-header__bar { display: flex; align-items: center; gap: var(--gz-space-4); min-height: 4.5rem; padding: var(--gz-space-2) max(var(--gz-space-4), (100% - var(--gz-site-width, 100%)) / 2); }
  .gz-site-header__brand { display: inline-block; flex: 0 1 auto; min-width: 2.75rem; min-height: 2.75rem; overflow: hidden; font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-lg); font-weight: 700; line-height: 2.75rem; white-space: nowrap; text-overflow: ellipsis; color: inherit; text-decoration: none; border-radius: var(--gz-radius-md); }
  :is(.gz-site-header__brand, .gz-site-footer__link):focus-visible { outline: 3px solid var(--gz-ring); outline-offset: -3px; }
  .gz-site-header__nav ul, .gz-site-header__list, .gz-site-header__list ul { margin: 0; padding: 0; list-style: none; }
  .gz-site-header__nav ul { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-1); }
  .gz-site-header__link { text-decoration: none; }
  .gz-site-header__link[aria-current], .gz-site-header__item[aria-current] { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
  .gz-site-header__link > svg { width: 16px; height: 16px; }
  .gz-site-header__item { min-height: 2.75rem; padding-inline: var(--gz-space-3); text-decoration: none; }
  .gz-site-header__end { display: flex; flex: none; align-items: center; gap: var(--gz-space-2); margin-inline-start: auto; }
  .gz-site-header__list { display: grid; gap: var(--gz-space-1); }
  .gz-site-header__list ul { display: grid; gap: var(--gz-space-1); margin-inline-start: var(--gz-space-5); }
  .gz-site-header__list .gz-site-header__link { justify-content: flex-start; width: 100%; }
  .gz-site-header__skip { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .gz-site-header__skip:focus-visible { z-index: 1; inset-block-start: var(--gz-space-3); inset-inline-start: var(--gz-space-3); display: inline-flex; align-items: center; width: auto; height: auto; min-height: 2.75rem; margin: 0; padding-inline: var(--gz-space-4); clip: auto; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-md); background: var(--gz-surface); color: var(--gz-text); font-weight: 700; outline: 3px solid var(--gz-ring); outline-offset: 2px; }
  .gz-site-header__nav { display: none; }
  @container gz-site-header (min-width: 48.0625rem) {
    .gz-site-header__nav { display: block; }
    .gz-site-header__menu { display: none; }
  }
  @container gz-site-header (max-width: 48rem) {
    .gz-site-header__bar { gap: var(--gz-space-2); }
    .gz-site-header__brand { display: inline-flex; align-items: center; font-size: var(--gz-font-size-md); line-height: 1.2; white-space: normal; }
  }

  /* ---------- Site footer ---------- */
  .gz-site-footer { box-sizing: border-box; display: grid; gap: var(--gz-space-8); width: 100%; padding: var(--gz-space-8) max(var(--gz-space-4), (100% - var(--gz-site-width, 100%)) / 2) var(--gz-space-6); border-block-start: var(--gz-border-thick) solid color-mix(in srgb, var(--gz-text) 22%, transparent); color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-site-footer__top { display: flex; flex-wrap: wrap; gap: var(--gz-space-6) var(--gz-space-8); }
  .gz-site-footer__brand { flex: 1 1 12rem; min-width: 0; font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-lg); font-weight: 700; overflow-wrap: break-word; }
  .gz-site-footer__columns { display: grid; flex: 3 1 20rem; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: var(--gz-space-6); min-width: 0; }
  .gz-site-footer__title { margin: 0 0 var(--gz-space-1); font-family: var(--gz-font-family-display); font-weight: 700; }
  .gz-site-footer ul { margin: 0; padding: 0; list-style: none; }
  .gz-site-footer__link { display: inline-flex; align-items: center; min-width: 2.75rem; min-height: 2.75rem; border-radius: var(--gz-radius-sm); color: var(--gz-text-muted); text-decoration: none; overflow-wrap: anywhere; }
  @media (hover: hover) { .gz-site-footer__link:hover { color: var(--gz-text); text-decoration: underline; text-underline-offset: 4px; } }
  .gz-site-footer__bottom { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-2) var(--gz-space-4); padding-block-start: var(--gz-space-4); border-block-start: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-text) 18%, transparent); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }

  /* ---------- Hero ---------- */
  .gz-hero { container: gz-hero / inline-size; box-sizing: border-box; width: 100%; min-width: 0; color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-hero__body { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; gap: var(--gz-space-8); }
  .gz-hero__text { min-width: 0; }
  .gz-hero__title { max-width: 14ch; margin: 0; font-family: var(--gz-font-family-display); font-size: clamp(2.25rem, 1.2rem + 5cqw, 3.75rem); font-weight: 700; line-height: 1.15; text-wrap: balance; overflow-wrap: break-word; }
  /* no picture beside it: a longer line, so a sentence does not become a tower */
  .gz-hero__body:not(:has(> .gz-hero__media)) .gz-hero__title { max-width: 18ch; }
  .gz-hero__description { max-width: 46ch; margin: var(--gz-space-5) 0 0; font-size: 1.125rem; line-height: 1.6; text-wrap: pretty; }
  .gz-hero__actions { display: flex; flex-wrap: wrap; gap: var(--gz-space-3); margin-block-start: var(--gz-space-6); }
  .gz-hero__media { justify-self: center; min-width: 0; max-width: 100%; }
  .gz-hero[data-align="center"] { text-align: center; }
  .gz-hero[data-align="center"] :is(.gz-hero__title, .gz-hero__description) { margin-inline: auto; }
  .gz-hero[data-align="center"] .gz-hero__body .gz-hero__title { max-width: 18ch; }
  .gz-hero[data-align="center"] .gz-hero__actions { justify-content: center; }
  @container gz-hero (min-width: 48rem) {
    .gz-hero[data-align="start"] .gz-hero__body:has(> .gz-hero__media) { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
    .gz-hero[data-align="start"] .gz-hero__media { justify-self: end; }
  }

  /* ---------- Pricing ---------- */
  .gz-pricing { container: gz-pricing / inline-size; box-sizing: border-box; width: 100%; min-width: 0; padding: var(--gz-space-3); }
  .gz-pricing__plans, .gz-pricing__features { margin: 0; padding: 0; list-style: none; }
  .gz-pricing__plans { display: grid; grid-template-columns: minmax(0, 1fr); }
  .gz-pricing__plan { position: relative; display: flex; flex-direction: column; gap: var(--gz-space-3); min-width: 0; padding: var(--gz-space-4); border-radius: var(--gz-radius-md); overflow-wrap: break-word; }
  .gz-pricing__plan[data-suggested] { background: var(--gz-sheet-wash, color-mix(in srgb, var(--gz-secondary) 24%, transparent)); }
  /* a hairline of its own, so the wash keeps round corners; a border, so forced colours keep it */
  .gz-pricing__plan + .gz-pricing__plan::before { content: ""; position: absolute; inset-block-start: 0; inset-inline: var(--gz-space-4); border-block-start: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-text) 22%, transparent); }
  .gz-pricing__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); min-height: 1.75rem; }
  .gz-pricing__price { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: var(--gz-space-2); margin: 0; }
  .gz-pricing__amount { font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-2xl); font-weight: 700; line-height: 1.2; }
  .gz-pricing__period, .gz-pricing__description { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-pricing__description { margin: 0; text-wrap: pretty; }
  .gz-pricing__features { display: grid; gap: var(--gz-space-2); }
  .gz-pricing__features li { display: flex; align-items: flex-start; gap: var(--gz-space-2); }
  .gz-pricing__features svg { flex: none; width: 1.25rem; height: 1.25rem; margin-block-start: 0.125rem; }
  .gz-pricing__action { display: grid; margin-block-start: auto; padding-block-start: var(--gz-space-2); }
  @container gz-pricing (min-width: 44rem) {
    .gz-pricing__plans { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); grid-template-columns: none; }
    .gz-pricing__plan + .gz-pricing__plan::before { inset-block: var(--gz-space-4); inset-inline: 0 auto; border-block-start: 0; border-inline-start: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-text) 22%, transparent); }
  }

  /* ---------- Prose ---------- */
  .gz-prose { max-width: 68ch; min-width: 0; color: var(--gz-text); font-family: var(--gz-font-family); line-height: 1.7; overflow-wrap: break-word; }
  .gz-prose :where(p:not([class]), ul:not([class]), ol:not([class]), blockquote:not([class]), pre, table:not([class])) { margin: 0 0 1em; }
  .gz-prose :where(h1:not([class]), h2:not([class]), h3:not([class]), h4:not([class])) { margin: 1.6em 0 0.5em; font-family: var(--gz-font-family-display); font-weight: 700; line-height: var(--gz-font-line-height-heading); }
  .gz-prose :where(h1:not([class])) { font-size: var(--gz-font-size-3xl); }
  .gz-prose :where(h2:not([class])) { font-size: var(--gz-font-size-2xl); }
  .gz-prose :where(h3:not([class])) { font-size: var(--gz-font-size-xl); }
  .gz-prose :where(h4:not([class])) { font-size: var(--gz-font-size-lg); }
  .gz-prose > :first-child { margin-block-start: 0; }
  .gz-prose > :last-child { margin-block-end: 0; }
  .gz-prose :where(ul:not([class]), ol:not([class])) { padding-inline-start: 1.5em; }
  .gz-prose :where(ul:not([class])) { list-style: disc; }
  .gz-prose :where(ol:not([class])) { list-style: decimal; }
  .gz-prose :where(li:not([class]) > ul:not([class]), li:not([class]) > ol:not([class])) { margin: 0.25em 0 0; }
  .gz-prose :where(li:not([class])) { margin-block: 0.25em; }
  .gz-prose :where(a:not([class])) { color: inherit; font-weight: 700; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
  .gz-prose :where(a:not([class]):focus-visible, pre:focus-visible) { outline: 3px solid var(--gz-ring); outline-offset: 2px; }
  .gz-prose :where(blockquote:not([class])) { padding-inline-start: var(--gz-space-4); border-inline-start: var(--gz-border-frame) solid color-mix(in srgb, var(--gz-text) 45%, transparent); color: var(--gz-text-muted); }
  .gz-prose :where(blockquote:not([class]) > :last-child) { margin-block-end: 0; }
  .gz-prose :where(code, pre) { font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: 0.9em; }
  .gz-prose :where(:not(pre) > code) { padding: 0.1em 0.35em; border-radius: var(--gz-radius-sm); background: var(--gz-surface-sunken); }
  .gz-prose :where(pre) { overflow: auto; padding: var(--gz-space-3) var(--gz-space-4); border: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-text) 25%, transparent); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); line-height: 1.55; overflow-wrap: normal; }
  .gz-prose :where(pre code) { padding: 0; background: none; font-size: 1em; }
  .gz-prose :where(table:not([class])) { display: block; width: max-content; max-width: 100%; overflow-x: auto; border-collapse: collapse; font-size: var(--gz-font-size-sm); }
  .gz-prose :where(table:not([class]) :is(th, td)) { padding: var(--gz-space-2) var(--gz-space-3); border: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-text) 30%, transparent); text-align: start; vertical-align: top; overflow-wrap: normal; }
  .gz-prose :where(table:not([class]) th) { background: var(--gz-surface-sunken); font-weight: 700; }
  .gz-prose :where(img:not([class])) { display: block; max-width: 100%; height: auto; margin-block: 0 1em; border-radius: var(--gz-radius-md); }
  .gz-prose :where(hr:not([class])) { margin: 2em 0; border: 0; border-block-start: var(--gz-border-thick) solid color-mix(in srgb, var(--gz-text) 25%, transparent); }

  /* ---------- Carousel ---------- */
  .gz-carousel { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--gz-space-2) var(--gz-space-3); min-width: 0; }
  /* the block padding and its negative margin leave room for the slides' walls and shadows, which a scroller would cut */
  .gz-carousel__viewport { grid-column: 1 / -1; display: flex; min-width: 0; margin-block: -4px -10px; padding-block: 4px 16px; overflow: auto hidden; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; border-radius: var(--gz-radius-md); }
  .gz-carousel__viewport::-webkit-scrollbar { display: none; }
  .gz-carousel__viewport:focus-visible { outline: 3px solid var(--gz-ring); outline-offset: 2px; }
  .gz-carousel__viewport[data-dragging] { scroll-snap-type: none; cursor: grabbing; user-select: none; }
  .gz-carousel__item { flex: 0 0 var(--carousel-item, 100%); min-width: 0; padding-inline: 4px; scroll-snap-align: start; }
  .gz-carousel__prev { grid-column: 1; }
  .gz-carousel__next { grid-column: 3; }
  [dir="rtl"] .gz-carousel__prev > svg, [dir="rtl"] .gz-carousel__next > svg { scale: -1 1; }
  .gz-carousel__dots { grid-column: 2; display: flex; flex-wrap: wrap; justify-content: center; min-width: 0; }
  .gz-carousel__dot { display: grid; place-items: center; min-width: 24px; height: 24px; padding: 0 5px; border: 0; background: none; cursor: pointer; }
  .gz-carousel__dot::before { content: ""; width: 12px; height: 12px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); transition: width var(--gz-motion-fast) var(--gz-motion-ease-out), background-color var(--gz-motion-fast) ease-out; }
  @media (hover: hover) { .gz-carousel__dot:hover::before { background: var(--gz-secondary); } }
  .gz-carousel__dot[aria-current]::before { width: 26px; background: var(--gz-primary); }
  .gz-carousel__dot:focus-visible { outline: 3px solid var(--gz-ring); outline-offset: 0; border-radius: var(--gz-radius-full); }
  @media (prefers-reduced-motion: reduce) { .gz-carousel__dot::before { transition: none; } }

  /* ---------- Photo gallery: square pictures, an add tile, a big view ---------- */
  .gz-photos { min-width: 0; border-radius: var(--gz-radius-lg); }
  .gz-photos[data-over] { outline: 2px dashed var(--gz-text); outline-offset: 4px; }
  .gz-photos__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(var(--photos-min), 100%), 1fr)); gap: var(--gz-space-3); margin: 0; padding: 0 0 4px; list-style: none; }
  .gz-photos__grid > li { position: relative; min-width: 0; aspect-ratio: 1; }
  .gz-photos__thumb { position: relative; display: block; width: 100%; height: 100%; margin: 0; padding: 0; overflow: hidden; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface-sunken); box-shadow: 0 4px 0 var(--gz-outline); }
  button.gz-photos__thumb { cursor: pointer; transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce); }
  @media (hover: hover) { button.gz-photos__thumb:hover { translate: 0 -3px; } }
  button.gz-photos__thumb:focus-visible { outline: 3px solid var(--gz-ring); outline-offset: 3px; }
  .gz-photos__thumb > img { display: block; width: 100%; height: 100%; border-radius: calc(var(--gz-radius-lg) - var(--gz-border-thick)); object-fit: cover; }
  .gz-photos__thumb[data-state] > img { opacity: 0.4; }
  .gz-photos__status.gz-photos__status { position: absolute; inset: auto 8px 8px; width: auto; }
  span.gz-photos__status { padding: 2px 6px; border-radius: var(--gz-radius-sm); background: var(--gz-surface); text-align: center; font-size: var(--gz-font-size-xs); overflow-wrap: anywhere; }
  .gz-button.gz-photos__remove { position: absolute; top: 6px; inset-inline-end: 6px; width: 28px; min-width: 0; height: 28px; min-height: 0; margin: 0; padding: 0; }
  .gz-input.gz-dropzone.gz-photos__add { width: 100%; height: 100%; margin: 0; align-content: center; padding: var(--gz-space-2); font-size: var(--gz-font-size-sm); }
  .gz-photos__grid > li:only-child:has(> .gz-photos__add) { grid-column: 1 / -1; aspect-ratio: auto; min-height: 160px; }
  .gz-dialog.gz-photos__view { max-width: min(960px, calc(100% - 16px)); padding: 56px var(--gz-space-4) var(--gz-space-4); gap: var(--gz-space-2); }
  .gz-dialog.gz-photos__view:not([data-state="closed"]) { animation-name: gz-fade-in; } /* a scaling view would put the carousel on the wrong slide */
  .gz-photos__slide { height: max(120px, min(60dvh, 100vw, calc(100dvh - 240px))); }
  .gz-photos__slide > img { display: block; width: 100%; height: 100%; object-fit: contain; }
  .gz-photos__count { grid-column: 2; margin: 0; text-align: center; font-variant-numeric: tabular-nums; }
  .gz-photos__caption { margin: 0; color: var(--gz-text-muted); text-align: center; font-size: var(--gz-font-size-sm); }

  /* ---------- Media library: a toolbar, the files, their pages; a page for each file ---------- */
  .gz-media { position: relative; display: flex; flex-direction: column; gap: var(--gz-space-3); width: 100%; min-width: 0; min-height: 0; }
  .gz-media[data-over]::after { content: attr(data-over); position: absolute; inset: 0; z-index: 6; display: grid; place-items: center; border: 3px dashed var(--gz-text); border-radius: var(--gz-radius-lg); background: color-mix(in srgb, var(--gz-surface) 90%, transparent); pointer-events: none; }
  .gz-media__bar, .gz-media__status, .gz-media__selection, .gz-media__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); }
  .gz-media__search { flex: 1 1 12rem; width: auto; min-width: 0; }
  .gz-media[data-narrow] .gz-media__search { flex-basis: 100%; }
  .gz-media__bar .gz-select { width: auto; }
  .gz-media__status { justify-content: space-between; min-height: 36px; }
  .gz-media__status > p { margin: 0; }
  .gz-media { scroll-margin-top: 80px; }
  .gz-media__main { flex: 1; min-width: 0; min-height: 0; overflow: auto; padding: 2px; }
  .gz-media__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(120px, 40%), 1fr)); gap: 2px; margin: 0; padding: 0; list-style: none; }
  .gz-media__grid > li { position: relative; min-width: 0; aspect-ratio: 1; padding: 5px; content-visibility: auto; }
  .gz-media__grid .gz-photos__status { inset: auto 13px 13px; pointer-events: none; }
  .gz-media__grid .gz-photos__thumb > svg { position: absolute; inset: 0; width: 36px; height: 36px; margin: auto; color: var(--gz-text-muted); }
  .gz-media__name { position: absolute; inset: auto 8px 8px; overflow: hidden; color: var(--gz-text); font-size: var(--gz-font-size-xs); text-overflow: ellipsis; white-space: nowrap; }
  .gz-media__grid .gz-media__check { position: absolute; top: 11px; inset-inline-start: 11px; opacity: 0; }
  .gz-media__grid > li:is(:hover, :focus-within, [data-checked]) .gz-media__check, .gz-media[data-checking] .gz-media__check { opacity: 1; }
  @media (hover: none) { .gz-media__grid .gz-media__check { opacity: 1; } }
  .gz-media .gz-media__check { min-width: 24px; min-height: 24px; }
  .gz-media__cell { width: 100%; max-width: 0; }
  .gz-media__table td:last-child { white-space: nowrap; }
  .gz-media__row { display: flex; align-items: center; gap: var(--gz-space-2); width: 100%; min-height: 32px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
  .gz-media__row > :first-child { flex-shrink: 0; }
  .gz-media__row > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  [dir="rtl"] .gz-media__table .gz-table__head:not(.is-num) { text-align: right; }
  .gz-media__page { display: flex; flex: 1; flex-direction: column; gap: var(--gz-space-3); min-width: 0; min-height: 0; }
  .gz-media__page .gz-breadcrumb { flex-wrap: nowrap; }
  .gz-media__page .gz-breadcrumb__link { min-height: 28px; white-space: nowrap; }
  .gz-media__crumb { min-width: 0; }
  .gz-media__crumb > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .gz-media__scroll { min-height: 0; overflow: auto; padding: 2px; }
  .gz-media__sub { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: var(--gz-space-5); }
  .gz-media__sub[data-two] { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }
  .gz-media__info { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--gz-space-3); min-width: 0; }
  .gz-media__title { margin: 0; font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-lg); line-height: var(--gz-font-line-height-heading); overflow-wrap: break-word; }
  .gz-media__preview { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; width: 100%; height: min(40dvh, 300px); overflow: hidden; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); }
  .gz-media__sub[data-two] > .gz-media__preview { height: min(60dvh, 420px); }
  .gz-media__preview > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-media__preview > svg { width: 56px; height: 56px; color: var(--gz-text-muted); }
  .gz-media__preview--audio { grid-template: auto auto / minmax(0, 1fr); justify-items: center; align-content: center; gap: var(--gz-space-4); padding-inline: var(--gz-space-4); }
  .gz-media__audio { width: 100%; }
  .gz-media__facts { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px var(--gz-space-3); margin: 0; font-size: var(--gz-font-size-sm); }
  .gz-media__facts > dd { margin: 0; overflow-wrap: break-word; }
  .gz-media__facts > dt { color: var(--gz-text-muted); }
  .gz-media__text { display: grid; margin: 0; overflow-wrap: anywhere; }
  .gz-media__actions { padding-bottom: 4px; }
  .gz-media__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--gz-space-3); padding-bottom: 4px; }
  .gz-media__foot > .gz-pagination { flex: 1; }
  .gz-media[data-narrow] .gz-media__foot > .gz-pagination { flex-basis: 100%; }
  .gz-media[data-narrow] .gz-pagination__list { gap: var(--gz-space-1); }
  [dir="rtl"] .gz-media :is(.gz-breadcrumb__sep, .gz-pagination) svg { scale: -1 1; }
  .gz-media__none { display: grid; justify-items: center; gap: var(--gz-space-3); padding: var(--gz-space-6) var(--gz-space-4); color: var(--gz-text-muted); text-align: center; }
  .gz-media__none > p { margin: 0; }
  .gz-input.gz-dropzone.gz-media__invite { align-content: center; min-height: 200px; margin: 0; }
  /* in a Dialog, the files scroll and the toolbar and the Choose button stay */
  .gz-dialog:has(> .gz-media) { display: flex; flex-direction: column; max-width: min(960px, calc(100% - 16px)); height: calc(100dvh - 48px); overflow: hidden; padding: var(--gz-space-4) var(--gz-space-3) var(--gz-space-3); }
  .gz-dialog > .gz-media { flex: 1; }

  /* ---------- Input OTP ---------- */
  .gz-otp { display: flex; align-items: center; gap: var(--gz-space-2); max-width: 100%; }
  .gz-otp__group { display: flex; min-width: 0; gap: 6px; }
  .gz-input.gz-otp__slot { flex: 0 1 48px; width: 100%; max-width: 48px; min-width: 24px; height: 56px; padding: 0; text-align: center; font-size: var(--gz-font-size-xl); font-weight: 800; font-variant-numeric: tabular-nums; } /* both classes: a material sets its own padding on .gz-input */
  .gz-input.gz-otp__slot:disabled { opacity: 0.55; cursor: not-allowed; }
  .gz-otp__separator { flex: none; color: var(--gz-text-muted); font-weight: 800; }

  /* ---------- Radial Menu ---------- */
  .gz-radial { position: relative; outline: none; }
  .gz-radial__item {
    position: absolute; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
    width: 64px; height: 64px; padding: 0 1px; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: 50%;
    background: var(--gz-surface-top); color: var(--gz-text); box-shadow: 0 4px 0 var(--gz-outline), 0 10px 18px -6px var(--gz-contact);
    font-size: var(--gz-font-size-xs); font-weight: 800; line-height: 1.1; text-align: center; outline: none; cursor: pointer; user-select: none;
    transition: translate var(--gz-motion-enter) var(--gz-motion-ease-bounce), opacity var(--gz-motion-fast) ease-out, scale var(--gz-motion-fast) var(--gz-motion-ease-bounce), background-color var(--gz-motion-fast) ease-out;
  }
  @starting-style { .gz-radial__item { translate: var(--gz-radial-from); scale: 0.6; opacity: 0; } } /* the ring unfolds from the trigger */
  .gz-radial__item[data-highlighted] { scale: 1.1; background: var(--gz-secondary); color: var(--gz-secondary-text); outline: 3px solid var(--gz-ring); outline-offset: 2px; }
  .gz-radial__item[data-disabled] { border-style: dashed; background: var(--gz-surface-sunken); color: var(--gz-text-muted); box-shadow: none; cursor: not-allowed; } /* solid, so the page does not read through it */
  .gz-radial__icon { display: grid; place-items: center; }
  .gz-radial__icon svg { width: 22px; height: 22px; }
  .gz-radial__label { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) { .gz-radial__item { transition: none; } }

  /* ---------- Board ---------- */
  .gz-board { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(min(14rem, 85%), 1fr); gap: var(--gz-space-4); align-items: start; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding-inline: var(--gz-space-2); padding: var(--gz-space-2) var(--gz-space-2) var(--gz-space-4); border-radius: var(--gz-radius-lg); color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-board:focus-visible { outline: 3px solid var(--gz-ring); outline-offset: -3px; }
  .gz-board__column { display: flex; flex-direction: column; gap: var(--gz-space-3); min-width: 0; padding: var(--gz-space-3); border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-surface-sunken); scroll-snap-align: start; }
  .gz-board__column[data-over] { outline: var(--gz-border-thick) dashed var(--gz-ring); outline-offset: 2px; }
  .gz-board__heading { display: flex; justify-content: space-between; gap: var(--gz-space-2); margin: 0; padding-inline: var(--gz-space-1); font-size: var(--gz-font-size-md); font-weight: 800; }
  .gz-board__count { color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-board__list { display: flex; flex-direction: column; gap: var(--gz-space-4); margin: 0; padding: 0 0 var(--gz-space-2); list-style: none; }
  .gz-board__card { gap: var(--gz-space-2); padding: var(--gz-space-3); overflow-wrap: anywhere; }
  .gz-board__card[draggable="true"] { cursor: grab; }
  .gz-board__card[data-dragging] { opacity: 0.5; }
  .gz-board__top { display: flex; align-items: start; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-board__title { margin: 0; align-self: center; font-weight: 800; }
  .gz-board__move { flex: none; margin-block: calc(-1 * var(--gz-space-1)); margin-inline-end: calc(-1 * var(--gz-space-1)); }
  .gz-board__description { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-board__meta { display: flex; flex-wrap: wrap; gap: var(--gz-space-2); font-size: var(--gz-font-size-sm); }
  .gz-board__drop { height: 4px; margin-block: calc(-0.5 * var(--gz-space-4) - 2px); border-radius: var(--gz-radius-full); background: var(--gz-ring); pointer-events: none; }
  .gz-board__empty { padding: var(--gz-space-4); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); text-align: center; }

  /* ---------- Event timeline ---------- */
  .gz-timeline { display: flex; flex-direction: column; gap: var(--gz-space-5); margin: 0; padding: 0; list-style: none; color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-timeline__item { position: relative; display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: var(--gz-space-3); }
  .gz-timeline__item:not(:last-child)::before { content: ""; position: absolute; inset-block: 2rem calc(-1 * var(--gz-space-5)); inset-inline-start: calc(1rem - var(--gz-border-thin) / 2); width: var(--gz-border-thin); background: color-mix(in srgb, var(--gz-text-muted) 45%, transparent); }
  .gz-timeline__marker { place-self: start center; display: grid; place-items: center; width: 1rem; height: 1rem; margin-block-start: 0.5rem; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-top); color: var(--gz-text); }
  .gz-timeline__marker[data-icon] { width: 2rem; height: 2rem; margin: 0; }
  .gz-timeline__marker svg { width: 1.125rem; height: 1.125rem; }
  /* a plain dot is filled, or it is lost on a dark sheet */
  .gz-timeline__marker:not([data-icon]) { background: var(--gz-text-muted); }
  .gz-timeline__item[data-tone="primary"] .gz-timeline__marker { background: var(--gz-primary); color: var(--gz-primary-text); }
  .gz-timeline__item[data-tone="success"] .gz-timeline__marker { background: var(--gz-success); color: var(--gz-success-text); }
  .gz-timeline__item[data-tone="info"] .gz-timeline__marker { background: var(--gz-info); color: var(--gz-info-text); }
  .gz-timeline__item[data-tone="reward"] .gz-timeline__marker { background: var(--gz-reward); color: var(--gz-reward-text); }
  .gz-timeline__item[data-tone="danger"] .gz-timeline__marker { background: var(--gz-danger); color: var(--gz-danger-text); }
  /* the dot-only marker still fills the rail, so the line meets every marker alike */
  .gz-timeline__item:not(:last-child):has(> .gz-timeline__marker:not([data-icon]))::before { inset-block-start: 1.5rem; }
  .gz-timeline__body { display: flex; flex-direction: column; gap: var(--gz-space-1); padding-block-start: 0.25rem; }
  .gz-timeline__date { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); font-weight: 700; font-variant-numeric: tabular-nums; }
  .gz-timeline__title { margin: 0; font-weight: 800; }
  .gz-timeline__description { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }

  /* ---------- Pagination ---------- */
  .gz-pagination { display: flex; justify-content: center; }
  .gz-pagination__list { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); margin: 0; padding: 0; list-style: none; }
  @media (min-width: 640px) { .gz-pagination__list { gap: var(--gz-space-3); } }
  .gz-pagination__ellipsis { display: inline-grid; place-items: center; width: 36px; height: 36px; color: var(--gz-text-muted); }

  /* ---------- Motion utilities ---------- */
  .gz-motion-pop { animation: gz-pop var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  .gz-motion-bounce-in { animation: gz-bounce-in-up var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  .gz-motion-rise { animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out) both; }
  .gz-motion-jelly { animation: gz-jelly var(--gz-motion-accent) var(--gz-motion-ease-out) both; }
  .gz-motion-wiggle { animation: gz-wiggle var(--gz-motion-accent) ease-in-out both; }
  .gz-motion-shake { animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  .gz-motion-swing { transform-origin: top center; animation: gz-swing 600ms var(--gz-motion-ease-out) both; }
  .gz-motion-float { animation: gz-bob var(--gz-motion-idle) ease-in-out infinite; }
  .gz-motion-spin { animation: gz-spin 0.9s linear infinite; }

  /* ---------- Dialogue Box (v0.7) ---------- */
  .gz-dialogue {
    --speaker: var(--gz-reward);
    --pad: 16px;
    position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 16px; width: 100%; max-width: 960px; margin-inline: auto; min-width: 0;
    padding: calc(var(--pad) + 8px) calc(var(--pad) + 4px) calc(var(--pad) + 4px);
    border: var(--gz-border-frame) solid var(--gz-outline); border-radius: var(--gz-radius-xl);
    background: linear-gradient(180deg, var(--gz-surface-top) 0, var(--gz-page) 60%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow: inset 0 0 0 3px var(--gz-outline-soft), inset 0 6px 0 3px rgb(255 255 255 / 0.22), 0 8px 0 var(--gz-outline), 0 20px 24px -8px var(--gz-contact);
    font-family: var(--gz-font-family); line-height: 1.5; font-size: 1.05rem;
    animation: gz-bounce-in-up var(--gz-motion-slow) var(--gz-motion-ease-out) both;
    -webkit-tap-highlight-color: transparent; cursor: pointer;
  }
  .gz-dialogue[data-size="sm"] { font-size: 0.95rem; --pad: 12px; }
  .gz-dialogue[data-size="lg"] { font-size: 1.25rem; --pad: 20px; }
  .gz-dialogue[data-side="right"] { flex-direction: row-reverse; }
  .gz-dialogue[data-position="bottom"] { position: absolute; z-index: 5; left: 12px; right: 12px; bottom: 16px; width: auto; max-width: 760px; margin-inline: auto; }
  .gz-dialogue:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 4px; }
  .gz-dialogue__portrait {
    display: grid; place-items: center; flex-shrink: 0; width: 96px; height: 96px; margin-top: 4px; overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--speaker) 40%, var(--gz-surface-top)), color-mix(in srgb, var(--speaker) 16%, var(--gz-surface-sunken)) 80%);
    box-shadow: var(--gz-shadow-well), 0 0 0 3px color-mix(in srgb, var(--speaker) 55%, transparent);
  }
  .gz-dialogue[data-size="sm"] .gz-dialogue__portrait { width: 72px; height: 72px; }
  .gz-dialogue[data-size="lg"] .gz-dialogue__portrait { width: 120px; height: 120px; }
  .gz-dialogue__portrait > * { width: 86%; height: 86%; object-fit: contain; }
  .gz-dialogue__main { display: grid; flex: 1 1 15rem; align-content: start; gap: 8px; min-width: 0; min-height: 4.5em; padding-right: 4px; }
  .gz-dialogue__name {
    position: absolute; top: calc(-1 * var(--gz-border-frame) - 16px); left: 28px; max-width: calc(100% - 56px); padding: 3px 16px 4px;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-full);
    background: var(--gz-shadow-plastic), color-mix(in srgb, var(--speaker) 45%, var(--gz-surface-top));
    color: var(--gz-text); font-size: 0.9em; font-weight: 700; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    box-shadow: var(--gz-shadow-rim), 0 3px 0 var(--gz-outline);
  }
  .gz-dialogue[data-side="right"] .gz-dialogue__name { left: auto; right: 28px; }
  .gz-dialogue__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
  .gz-dialogue__text { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; padding-right: 36px; }
  .gz-dialogue__rest { visibility: hidden; }
  .gz-dialogue__choices { display: grid; gap: 10px; margin: 6px 0 0; padding: 0 0 4px; list-style: none; }
  .gz-dialogue__choices li { display: contents; margin: 0; }
  .gz-dialogue__choice {
    display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 6px 14px 6px 8px; text-align: left;
    border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); font: inherit; font-size: 0.95em; cursor: pointer;
    box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline); translate: 0 -2px;
    animation: gz-rise var(--gz-motion-base) var(--gz-motion-ease-out) both;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  .gz-dialogue__choices li:nth-child(2) .gz-dialogue__choice { animation-delay: 60ms; }
  .gz-dialogue__choices li:nth-child(3) .gz-dialogue__choice { animation-delay: 120ms; }
  .gz-dialogue__choices li:nth-child(n+4) .gz-dialogue__choice { animation-delay: 180ms; }
  @media (hover: hover) { .gz-dialogue__choice:hover:not([aria-disabled]) { translate: 0 -3px; box-shadow: var(--gz-shadow-rim), 0 5px 0 var(--gz-outline); } }
  .gz-dialogue__choice:active:not([aria-disabled]) { translate: 0 1px; box-shadow: var(--gz-shadow-well), 0 1px 0 var(--gz-outline); }
  .gz-dialogue__choice:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-dialogue__choice[aria-disabled] { opacity: 0.6; border-style: dashed; cursor: not-allowed; box-shadow: var(--gz-shadow-well); translate: 0 0; }
  .gz-dialogue__key {
    display: grid; place-items: center; flex-shrink: 0; width: 30px; height: 30px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 50%;
    background: var(--gz-reward); color: var(--gz-reward-text); font-size: 0.85em; font-weight: 800; font-variant-numeric: tabular-nums;
  }
  .gz-dialogue__choice[aria-disabled] .gz-dialogue__key { background: var(--gz-surface-sunken); color: var(--gz-text); }
  .gz-dialogue__label { display: grid; min-width: 0; }
  .gz-dialogue__label small { color: var(--gz-text-muted); font-size: 0.8em; }
  .gz-dialogue__next {
    position: absolute; right: 10px; bottom: 6px; display: grid; place-items: center; width: 44px; height: 44px; padding: 0;
    border: 0; border-radius: 50%; background: transparent; color: var(--gz-outline); cursor: pointer;
    animation: gz-bob 1s ease-in-out infinite;
  }
  .gz-dialogue__next svg { width: 28px; height: 28px; }
  .gz-dialogue__next:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 0; }
  .gz-dialogue__skip.gz-button { position: absolute; top: 6px; right: 8px; min-height: 36px; }
  .gz-dialogue[data-side="right"] .gz-dialogue__skip.gz-button { right: auto; left: 8px; }
  .gz-dialogue:has(.gz-dialogue__skip) .gz-dialogue__main { padding-top: 22px; }
  .gz-dialogue[data-narration] .gz-dialogue__text { font-style: italic; }
  @media (max-width: 520px) {
    .gz-dialogue { gap: 12px; }
    .gz-dialogue__portrait { width: 64px; height: 64px; }
    .gz-dialogue[data-size="lg"] .gz-dialogue__portrait { width: 80px; height: 80px; }
    .gz-dialogue[data-position="bottom"] { left: 8px; right: 8px; bottom: 12px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gz-dialogue, .gz-dialogue__choice, .gz-dialogue__next { animation: none !important; }
  }

  /* ---------- Reward Reveal (v0.7) ---------- */
  .gz-reward__overlay { background: radial-gradient(60% 50% at 50% 38%, color-mix(in srgb, var(--gz-reward) 28%, transparent), transparent 70%), var(--gz-overlay); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); }
  .gz-reward { max-width: 520px; gap: var(--gz-space-3); padding-top: var(--gz-space-4); text-align: center; overflow-x: hidden; }
  .gz-reward__hero { position: relative; display: grid; place-items: center; height: 168px; margin: 0 -8px; }
  .gz-reward__rays {
    position: absolute; left: 50%; top: 50%; width: 320px; height: 320px; margin: -160px 0 0 -160px; border-radius: 50%; pointer-events: none;
    background: repeating-conic-gradient(from 0deg, color-mix(in srgb, var(--gz-reward) 55%, transparent) 0 9deg, transparent 9deg 24deg);
    -webkit-mask-image: radial-gradient(circle, #000 0 22%, transparent 68%); mask-image: radial-gradient(circle, #000 0 22%, transparent 68%);
    animation: gz-spin 22s linear infinite, gz-fade-in 700ms ease-out both;
  }
  .gz-reward__chest { position: relative; width: 168px; height: 144px; overflow: visible; animation: gz-bounce-in-up var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  .gz-reward__lid { transform-box: fill-box; transform-origin: 50% 100%; animation: gz-reward-lid 620ms var(--gz-motion-ease-bounce) 380ms both; }
  .gz-reward__chest-glow { opacity: 0; animation: gz-fade-in 400ms ease-out 520ms both; filter: blur(3px); }
  .gz-reward__bigstar { width: 110px; height: 110px; animation: gz-bounce-in var(--gz-motion-slow) var(--gz-motion-ease-out) both, gz-bob var(--gz-motion-idle) ease-in-out 400ms infinite; filter: drop-shadow(0 6px 0 var(--gz-outline)); }
  .gz-reward__badge { position: relative; display: grid; place-items: center; width: 132px; height: 132px; animation: gz-reward-badge 700ms var(--gz-motion-ease-bounce) both; }
  .gz-reward__badge-star { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 6px 0 var(--gz-outline)); }
  .gz-reward__badge-level { position: relative; margin-top: 6px; color: var(--gz-reward-text); font-size: 40px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
  .gz-reward__badge-arrow { position: relative; width: 44px; height: 44px; margin-top: 6px; }
  .gz-reward__spark { position: absolute; width: 22px; height: 22px; animation: gz-reward-twinkle 1.8s ease-in-out infinite; }
  .gz-reward__spark--a { left: 22%; top: 14%; }
  .gz-reward__spark--b { right: 20%; top: 26%; width: 16px; height: 16px; animation-delay: 500ms; }
  .gz-reward__spark--c { left: 30%; bottom: 8%; width: 14px; height: 14px; animation-delay: 1000ms; }
  .gz-reward__head { display: grid; gap: 4px; }
  .gz-reward__title { font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-2xl); line-height: 1.15; animation: gz-rise var(--gz-motion-slow) var(--gz-motion-ease-out) 200ms both; }
  .gz-reward__subtitle { animation: gz-rise var(--gz-motion-slow) var(--gz-motion-ease-out) 280ms both; }
  .gz-reward__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 120px)); justify-content: center; gap: 14px 12px; margin: 4px 0 0; padding: 0; list-style: none; }
  .gz-reward__item {
    --rarity: var(--gz-outline-soft);
    position: relative; display: grid; justify-items: center; align-content: start; gap: 4px; margin: 0; padding: 12px 6px 8px;
    border: var(--gz-border-thick) solid color-mix(in srgb, var(--rarity) 80%, var(--gz-outline)); border-radius: var(--gz-radius-lg);
    background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--rarity) 30%, transparent), transparent 72%), var(--gz-surface-top);
    box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline);
    animation: gz-reward-pop 560ms var(--gz-motion-ease-bounce) calc(520ms + var(--i, 0) * var(--stagger, 140ms)) both;
  }
  .gz-reward__item[data-rarity="rare"] { box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline), 0 0 14px color-mix(in srgb, var(--rarity) 45%, transparent); }
  .gz-reward__item:is([data-rarity="epic"], [data-rarity="legendary"]) {
    animation: gz-reward-pop 560ms var(--gz-motion-ease-bounce) calc(520ms + var(--i, 0) * var(--stagger, 140ms)) both, gz-reward-glow 2.2s ease-in-out calc(1080ms + var(--i, 0) * var(--stagger, 140ms)) infinite;
  }
  .gz-reward__icon { display: grid; place-items: center; width: 60px; height: 60px; }
  .gz-reward__icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-reward__amount {
    position: absolute; top: -10px; right: -8px; min-width: 32px; padding: 1px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full);
    background: var(--gz-reward); color: var(--gz-reward-text); font-size: 14px; font-weight: 800; line-height: 1.5; font-variant-numeric: tabular-nums; box-shadow: 0 2px 0 var(--gz-outline);
  }
  .gz-reward__name { font-size: var(--gz-font-size-sm); font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; }
  .gz-reward__rarity { color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); line-height: 1.2; }
  .gz-reward__actions { display: flex; flex-direction: column; gap: 12px; margin-top: 4px; animation: gz-rise var(--gz-motion-slow) var(--gz-motion-ease-out) 400ms both; }
  .gz-reward__actions > .gz-button { width: 100%; }
  @media (min-width: 480px) { .gz-reward__actions { flex-direction: row-reverse; } .gz-reward__actions > .gz-button { flex: 1 1 0; width: auto; } }
  @media (max-width: 520px) { .gz-reward__hero { height: 148px; } .gz-reward__title { font-size: var(--gz-font-size-xl); } }
  @keyframes gz-reward-lid { 0% { translate: 0 0; rotate: 0deg; } 100% { translate: 0 -22px; rotate: -16deg; } }
  @keyframes gz-reward-pop { 0% { opacity: 0; scale: 0.3; translate: 0 18px; rotate: -8deg; } 60% { opacity: 1; scale: 1.12; rotate: 3deg; translate: 0 0; } 100% { opacity: 1; scale: 1; rotate: 0deg; translate: 0 0; } }
  @keyframes gz-reward-glow { 0%, 100% { box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline), 0 0 10px 0 color-mix(in srgb, var(--rarity) 45%, transparent); } 50% { box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline), 0 0 26px 6px color-mix(in srgb, var(--rarity) 70%, transparent); } }
  @keyframes gz-reward-badge { 0% { opacity: 0; scale: 0.2; rotate: -40deg; } 60% { opacity: 1; scale: 1.15; rotate: 8deg; } 100% { scale: 1; rotate: 0deg; } }
  @keyframes gz-reward-twinkle { 0%, 100% { opacity: 0.2; scale: 0.5; rotate: 0deg; } 50% { opacity: 1; scale: 1.1; rotate: 20deg; } }
  @media (prefers-reduced-motion: reduce) {
    .gz-reward__item, .gz-reward__item:is([data-rarity="epic"], [data-rarity="legendary"]), .gz-reward__rays, .gz-reward__chest, .gz-reward__bigstar, .gz-reward__badge,
    .gz-reward__title, .gz-reward__subtitle, .gz-reward__actions, .gz-reward__chest-glow { animation: none !important; }
    .gz-reward__lid { animation: none !important; translate: 0 -22px; rotate: -16deg; }
    .gz-reward__chest-glow { opacity: 1; }
    .gz-reward__spark { animation: none !important; opacity: 0.8; }
    .gz-reward__item:is([data-rarity="epic"], [data-rarity="legendary"]) { box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-outline), 0 0 20px 3px color-mix(in srgb, var(--rarity) 60%, transparent); }
  }

  /* ---------- Game Menu (v0.7) ---------- */
  .gz-gamemenu__overlay { background: radial-gradient(70% 60% at 50% 40%, rgb(0 0 0 / 0.12), transparent), var(--gz-overlay); -webkit-backdrop-filter: blur(8px) saturate(0.85); backdrop-filter: blur(8px) saturate(0.85); }
  .gz-gamemenu { max-width: 420px; gap: var(--gz-space-4); padding-top: var(--gz-space-5); }
  .gz-gamemenu[data-view="settings"] { max-width: 680px; }
  .gz-gamemenu__head { display: grid; gap: 4px; text-align: center; }
  .gz-gamemenu__title { margin: 0; font-family: var(--gz-font-family-display); font-size: var(--gz-font-size-2xl); line-height: 1.15; }
  .gz-gamemenu__subtitle { margin: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-gamemenu__list { display: grid; gap: 14px; padding-bottom: 6px; }
  .gz-gamemenu__item.gz-button { width: 100%; justify-content: flex-start; min-height: 56px; height: auto; padding-block: 8px; text-align: left; }
  .gz-gamemenu__item[aria-disabled="true"] { opacity: 0.55; cursor: not-allowed; }
  .gz-gamemenu__icon { display: grid; flex-shrink: 0; width: 30px; height: 30px; }
  .gz-gamemenu__icon > * { width: 100%; height: 100%; object-fit: contain; }
  .gz-gamemenu__text { display: grid; min-width: 0; line-height: 1.2; }
  .gz-gamemenu__text small { font-size: var(--gz-font-size-sm); font-weight: 400; opacity: 0.85; }
  .gz-gamemenu__confirm { display: grid; gap: var(--gz-space-5); padding: var(--gz-space-3) 0 var(--gz-space-1); text-align: center; }
  .gz-gamemenu__buttons { display: flex; flex-direction: column-reverse; gap: 14px; }
  .gz-gamemenu__buttons > .gz-button { width: 100%; }
  @media (min-width: 480px) { .gz-gamemenu__buttons { flex-direction: row; } .gz-gamemenu__buttons > .gz-button { flex: 1 1 0; width: auto; } }
  .gz-gamemenu__settings { display: grid; gap: var(--gz-space-4); min-width: 0; }
  .gz-gamemenu__bar { display: flex; align-items: center; gap: 12px; padding-bottom: 4px; }
  .gz-gamemenu__bar .gz-gamemenu__title { font-size: var(--gz-font-size-xl); }
  .gz-gamemenu__tabs { gap: var(--gz-space-4); min-width: 0; }
  .gz-gamemenu__sections { display: grid; gap: var(--gz-space-5); max-height: min(68dvh, 560px); overflow-y: auto; padding: 2px 2px 8px; }
  .gz-gamemenu__tabs .gz-gamemenu__panel { max-height: min(52dvh, 440px); overflow-y: auto; padding: 2px 4px 8px; }
  .gz-gamemenu__heading { margin: 0 0 6px; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
  .gz-gamemenu__panel { display: grid; gap: 2px; }
  .gz-gamemenu__row { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; gap: 8px 20px; padding: 12px 4px; border-bottom: 2px dotted var(--gz-outline-soft); }
  .gz-gamemenu__row:last-child { border-bottom: 0; }
  .gz-gamemenu__row[data-type="switch"] { grid-template-columns: minmax(0, 1fr) auto; }
  @media (min-width: 640px) { .gz-gamemenu__row { grid-template-columns: minmax(0, 1fr) minmax(200px, 270px); } .gz-gamemenu__row[data-type="switch"] { grid-template-columns: minmax(0, 1fr) auto; } }
  .gz-gamemenu__info { display: grid; gap: 2px; min-width: 0; }
  .gz-gamemenu__label { font-weight: 700; }
  .gz-gamemenu__desc { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-gamemenu__control { min-width: 0; }
  .gz-gamemenu__row[data-type="switch"] .gz-gamemenu__control { display: flex; justify-content: flex-end; }
  .gz-gamemenu__slider { display: flex; align-items: center; gap: 12px; }
  .gz-gamemenu__value { flex-shrink: 0; min-width: 3.2em; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
  .gz-gamemenu__select { width: 100%; }
  .gz-gamemenu__segments { display: flex; width: 100%; }
  .gz-gamemenu__segments .gz-toggle { flex: 1 1 0; }
  @media (prefers-reduced-motion: reduce) { .gz-gamemenu { animation: none !important; } }

  /* ---------- Plot Grid (v0.7) ---------- */
  .gz-plot { --tile: 72px; --cols: 4; width: 100%; min-width: 0; }
  .gz-plot__grid {
    display: grid; grid-template-columns: repeat(var(--cols), minmax(0, var(--tile))); gap: 12px 8px; justify-content: start;
    width: fit-content; max-width: 100%; box-sizing: border-box; padding: 12px 12px 16px;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg);
    background: color-mix(in srgb, var(--gz-success) 30%, var(--gz-surface-sunken)); box-shadow: var(--gz-shadow-well);
  }
  .gz-plot[data-paint] .gz-plot__grid { touch-action: none; }
  .gz-plot__tile {
    --face: color-mix(in srgb, var(--gz-success) 62%, var(--gz-surface-top)); --wall: color-mix(in srgb, var(--gz-success) 55%, var(--gz-outline)); --lift: 4px;
    position: relative; isolation: isolate; width: 100%; aspect-ratio: 1; padding: 0; box-sizing: border-box;
    border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-md);
    background: var(--gz-shadow-plastic), var(--face); color: var(--gz-text); font: inherit; cursor: pointer;
    user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
    box-shadow: var(--gz-shadow-rim), var(--gz-shadow-bevel), 0 var(--lift) 0 var(--wall), 0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline), 0 calc(var(--lift) + 6px) 10px -5px var(--gz-contact);
    translate: 0 0; scale: 1;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), scale var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) var(--gz-motion-ease-out), filter var(--gz-motion-fast) ease-out;
  }
  .gz-plot__tile:is([data-state="tilled"], [data-state="planted"], [data-state="growing"], [data-state="ready"]) { --face: #8A5B3C; --wall: #4F3322; }
  .gz-plot__tile[data-state="tilled"] { --face: #94623F; }
  .gz-plot__tile:is([data-state="tilled"], [data-state="planted"], [data-state="growing"], [data-state="ready"])[data-watered] { --face: #5E3B27; --wall: #35210F; }
  .gz-plot__tile[data-state="withered"] { --face: #8C7A66; --wall: #5A4D3F; }
  .gz-plot__tile[data-state="locked"] { --face: var(--gz-surface-sunken); --wall: transparent; --lift: 0px; border-style: dashed; box-shadow: var(--gz-shadow-well); color: var(--gz-text-muted); }
  @media (hover: hover) { .gz-plot__tile:hover:not([data-state="locked"]) { translate: 0 -2px; } }
  .gz-plot__tile:active:not([data-state="locked"]), .gz-plot__tile[data-painting] { translate: 0 3px; box-shadow: var(--gz-shadow-rim), var(--gz-shadow-bevel), 0 1px 0 var(--wall), 0 0 0 var(--gz-border-thick) var(--gz-outline); filter: brightness(1.06); }
  .gz-plot__tile[data-selected] { box-shadow: var(--gz-shadow-rim), var(--gz-shadow-bevel), 0 var(--lift) 0 var(--wall), 0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline), 0 0 0 4px var(--gz-reward); }
  .gz-plot__tile[data-drop] { scale: 1.08; outline: 3px dashed var(--gz-reward); outline-offset: 3px; }
  .gz-plot__tile:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 3px; }
  .gz-plot__tile[data-state="ready"] { box-shadow: var(--gz-shadow-rim), var(--gz-shadow-bevel), 0 var(--lift) 0 var(--wall), 0 calc(var(--lift) - 1px) 0 var(--gz-border-thick) var(--gz-outline), 0 0 14px 2px color-mix(in srgb, var(--gz-reward) 70%, transparent); }
  .gz-plot__lock { position: absolute; inset: 0; display: block; width: 36%; height: 36%; margin: auto; }
  .gz-plot__furrows { position: absolute; inset: 14% 10%; border-radius: 6px; background: repeating-linear-gradient(180deg, rgb(0 0 0 / 0.28) 0 4px, transparent 4px 11px); opacity: 0.8; }
  .gz-plot__seed { position: absolute; inset: 24%; width: 52%; height: 52%; }
  .gz-plot__crop { position: absolute; inset: 12%; z-index: 1; display: grid; place-items: center; scale: var(--grow, 1); transform-origin: 50% 88%; transition: scale 600ms var(--gz-motion-ease-out); }
  .gz-plot__crop > svg, .gz-plot__crop > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-plot__crop--ready { animation: gz-plot-bounce 1.7s ease-in-out infinite; }
  .gz-plot__crop--withered { filter: grayscale(0.85) brightness(0.8); rotate: 14deg; translate: 0 6%; }
  .gz-plot__ring { position: absolute; z-index: 2; top: -9px; right: -9px; width: 26px; height: 26px; box-sizing: border-box; padding: 2px; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-top); rotate: -90deg; }
  .gz-plot__ring circle { fill: none; stroke-width: 4.5; }
  .gz-plot__ring-bg { stroke: color-mix(in srgb, var(--gz-text) 16%, transparent); }
  .gz-plot__ring-fg { stroke: var(--gz-success); stroke-linecap: round; transition: stroke-dashoffset 500ms linear; }
  .gz-plot__drops { position: absolute; inset: 6%; z-index: 0; width: 88%; height: 88%; opacity: 0.85; pointer-events: none; }
  .gz-plot__spark { position: absolute; z-index: 2; left: -7px; bottom: -4px; width: 22px; height: 22px; animation: gz-plot-twinkle 2.4s ease-in-out infinite; }
  .gz-plot__pop { position: absolute; inset: 12%; z-index: 3; display: grid; place-items: center; pointer-events: none; animation: gz-plot-pop 700ms var(--gz-motion-ease-out) both; }
  .gz-plot__pop > svg, .gz-plot__pop > img { width: 100%; height: 100%; object-fit: contain; }
  @keyframes gz-plot-bounce { 0%, 100% { translate: 0 0; scale: 1 1; } 45% { translate: 0 -9%; scale: 0.96 1.06; } 70% { translate: 0 0; scale: 1.06 0.94; } }
  @keyframes gz-plot-pop { 0% { opacity: 1; scale: 1; translate: 0 0; } 35% { opacity: 1; scale: 1.5; translate: 0 -30%; } 100% { opacity: 0; scale: 1.1; translate: 0 -120%; } }
  @keyframes gz-plot-twinkle { 0%, 100% { scale: 1; rotate: 0deg; } 50% { scale: 1.2; rotate: 20deg; } }
  @media (prefers-reduced-motion: reduce) {
    .gz-plot__tile, .gz-plot__crop, .gz-plot__ring-fg { transition-duration: 1ms !important; }
    .gz-plot__crop--ready, .gz-plot__spark { animation: none !important; }
    .gz-plot__pop { animation-duration: 1ms !important; }
    @media (hover: hover) { .gz-plot__tile:hover:not([data-state="locked"]) { translate: none; } }
  }

  /* ---------- Growth Timer (v0.7) ---------- */
  .gz-timer { --ring: 72px; display: inline-flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-timer[data-size="sm"] { --ring: 56px; }
  .gz-timer[data-size="lg"] { --ring: 104px; }
  .gz-timer__time { font-variant-numeric: tabular-nums; font-weight: 800; line-height: 1.1; white-space: nowrap; }
  .gz-timer__label { color: var(--gz-text); font-size: var(--gz-font-size-sm); font-weight: 800; line-height: 1.2; text-align: center; }
  .gz-timer__icon { display: inline-grid; place-items: center; width: 22px; height: 22px; flex-shrink: 0; }
  .gz-timer__icon > svg, .gz-timer__icon > img, .gz-timer__mini > svg:not(.gz-timer__ring), .gz-timer__mini > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-timer__ring { position: absolute; inset: 0; width: 100%; height: 100%; rotate: -90deg; overflow: visible; pointer-events: none; }
  .gz-timer__ring circle { fill: none; stroke-width: 5; }
  .gz-timer__track { stroke: color-mix(in srgb, var(--gz-text) 14%, transparent); }
  .gz-timer__arc { stroke: var(--gz-success); stroke-linecap: round; transition: stroke-dashoffset 250ms linear; }
  .gz-timer[data-done] .gz-timer__arc { stroke: var(--gz-reward); }
  .gz-timer[data-paused] .gz-timer__arc { stroke-dasharray: 4 3.2; }
  .gz-timer[data-paused] .gz-timer__time { opacity: 0.75; }
  /* ring */
  .gz-timer__dial { position: relative; display: grid; place-items: center; width: var(--ring); height: var(--ring); box-sizing: border-box; padding: 0; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: 50%; background: var(--gz-surface-top); box-shadow: 0 3px 0 var(--gz-outline); margin-bottom: 3px; }
  .gz-timer__center { position: absolute; inset: 14%; display: grid; place-content: center; justify-items: center; gap: 1px; }
  .gz-timer[data-variant="ring"] .gz-timer__time { font-size: calc(var(--ring) * 0.2); }
  .gz-timer[data-variant="ring"] .gz-timer__icon { width: calc(var(--ring) * 0.26); height: calc(var(--ring) * 0.26); }
  .gz-timer__ready { font-size: calc(var(--ring) * 0.2); font-weight: 800; line-height: 1; }
  /* bar */
  .gz-timer[data-variant="bar"] { display: grid; align-items: center; gap: 6px; width: 100%; min-width: 0; }
  .gz-timer__head { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .gz-timer[data-variant="bar"] .gz-timer__label { flex: 1; min-width: 0; text-align: left; overflow-wrap: anywhere; }
  .gz-timer[data-variant="bar"] .gz-timer__time { display: inline-flex; align-items: center; gap: 4px; font-size: var(--gz-font-size-sm); }
  .gz-timer__check { color: var(--gz-text); }
  .gz-timer__bar { display: block; height: 14px; overflow: hidden; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); }
  .gz-timer[data-size="sm"] .gz-timer__bar { height: 10px; }
  .gz-timer[data-size="lg"] .gz-timer__bar { height: 20px; }
  .gz-timer__fill { display: block; height: 100%; border-radius: inherit; background: var(--gz-shadow-plastic), var(--gz-success); box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.15); transition: width 250ms linear; }
  .gz-timer[data-done] .gz-timer__fill { background: var(--gz-shadow-plastic), var(--gz-reward); }
  .gz-timer[data-paused] .gz-timer__fill { background: var(--gz-shadow-plastic), repeating-linear-gradient(135deg, var(--gz-success) 0 8px, color-mix(in srgb, var(--gz-success) 70%, var(--gz-surface-top)) 8px 16px); }
  .gz-timer[data-variant="bar"] .gz-timer__speed { justify-self: end; }
  /* chip */
  .gz-timer[data-variant="chip"] { display: inline-flex; flex-direction: row; align-items: center; gap: 8px; min-height: 36px; padding: 3px 10px 3px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-top); box-shadow: 0 3px 0 var(--gz-outline); margin-bottom: 3px; }
  .gz-timer[data-variant="chip"][data-size="sm"] { min-height: 30px; font-size: 0.8rem; }
  .gz-timer[data-variant="chip"][data-size="lg"] { min-height: 44px; font-size: 1.1rem; }
  .gz-timer[data-variant="chip"] .gz-timer__time { font-size: 0.95em; }
  .gz-timer[data-variant="chip"] .gz-timer__label { font-size: 0.85em; }
  .gz-timer[data-variant="chip"] .gz-timer__speed { margin: 0 0 0 2px; }
  .gz-timer[data-variant="chip"]:has(.gz-timer__speed) { padding-right: 6px; }
  .gz-timer__mini { position: relative; display: grid; place-items: center; width: 22px; height: 22px; flex-shrink: 0; }
  .gz-timer[data-variant="chip"][data-size="lg"] .gz-timer__mini { width: 28px; height: 28px; }
  /* speed-up */
  .gz-timer__speed { margin-bottom: 0; gap: 6px; }
  .gz-timer__speed[aria-disabled="true"] { opacity: 0.7; cursor: not-allowed; }
  .gz-timer__cost { font-size: 0.85em; }
  .gz-timer[data-pop] .gz-timer__dial, .gz-timer[data-pop][data-variant="chip"], .gz-timer[data-pop] .gz-timer__bar { animation: gz-pop var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  .gz-timer[data-pop] .gz-timer__ready { animation: gz-pop var(--gz-motion-slow) var(--gz-motion-ease-out) both; }
  @media (prefers-reduced-motion: reduce) {
    .gz-timer__arc, .gz-timer__fill { transition: none; }
    .gz-timer[data-pop] *, .gz-timer[data-pop] { animation: none !important; }
  }

  /* ---------- Day Clock and Season Calendar (v0.7) ---------- */
  .gz-clock { --w: 240px; display: grid; gap: 10px; width: min(100%, var(--w)); color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-clock[data-size="sm"] { --w: 180px; }
  .gz-clock[data-size="lg"] { --w: 320px; }
  .gz-clock__sky { position: relative; aspect-ratio: 5 / 3; overflow: hidden; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); box-shadow: var(--gz-shadow-well), 0 3px 0 var(--gz-outline); }
  .gz-clock__sky > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .gz-clock__body { transition: translate 600ms linear, opacity 400ms ease; }
  .gz-clock__star { animation: gz-clock-twinkle 3.2s ease-in-out infinite; }
  .gz-clock__cloud { animation: gz-clock-drift 30s ease-in-out infinite alternate; }
  .gz-clock__rain { animation: gz-clock-rain 0.8s linear infinite; }
  .gz-clock__snow { animation: gz-clock-snow 4s ease-in-out infinite alternate; }
  .gz-clock__flash { opacity: 0; animation: gz-clock-flash 7s linear infinite; }
  .gz-clock__readout { display: grid; justify-items: center; gap: 4px; text-align: center; }
  .gz-clock__time { font-size: 1.9rem; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
  .gz-clock[data-size="sm"] .gz-clock__time { font-size: 1.5rem; }
  .gz-clock[data-size="lg"] .gz-clock__time { font-size: 2.4rem; }
  .gz-clock__line { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 10px; font-size: var(--gz-font-size-sm); font-weight: 800; }
  .gz-clock__year { color: var(--gz-text-muted); }
  .gz-clock__tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
  .gz-clock__tag { display: inline-flex; align-items: center; gap: 5px; min-height: 30px; padding: 2px 10px 2px 5px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-top); box-shadow: 0 2px 0 var(--gz-outline); font-size: 0.85rem; font-weight: 800; }
  .gz-clock__tag svg { width: 22px; height: 22px; flex-shrink: 0; }
  .gz-clock[data-variant="chip"] { display: inline-flex; align-items: center; gap: 10px; width: auto; min-height: 44px; padding: 4px 14px 4px 8px; border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-full); background: var(--gz-surface-top); box-shadow: 0 3px 0 var(--gz-outline); margin-bottom: 3px; }
  .gz-clock__icon { width: 30px; height: 30px; flex-shrink: 0; }
  .gz-clock[data-variant="chip"][data-size="sm"] .gz-clock__icon { width: 24px; height: 24px; }
  .gz-clock[data-variant="chip"][data-size="lg"] .gz-clock__icon { width: 38px; height: 38px; }
  .gz-clock__chiptext { display: grid; gap: 1px; line-height: 1.1; }
  .gz-clock__chiptext .gz-clock__day { color: var(--gz-text-muted); font-size: 0.75rem; font-weight: 800; }
  .gz-clock[data-variant="chip"] .gz-clock__time { font-size: 1.05rem; }
  .gz-clock[data-variant="chip"][data-size="lg"] .gz-clock__time { font-size: 1.3rem; }
  @keyframes gz-clock-twinkle { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
  @keyframes gz-clock-drift { from { translate: -8px 0; } to { translate: 10px 0; } }
  @keyframes gz-clock-rain { from { translate: 0 -6px; } to { translate: -3px 10px; } }
  @keyframes gz-clock-snow { from { translate: -4px -6px; } to { translate: 5px 8px; } }
  @keyframes gz-clock-flash { 0%, 91% { opacity: 0; } 92% { opacity: 0.55; } 94% { opacity: 0; } 96% { opacity: 0.35; } 98%, 100% { opacity: 0; } }

  .gz-cal { display: grid; gap: 10px; width: 100%; max-width: 440px; box-sizing: border-box; padding: 12px; border: var(--gz-border-thick) solid var(--gz-outline); border-radius: var(--gz-radius-lg); background: var(--gz-shadow-plastic), var(--gz-surface); color: var(--gz-text); font-family: var(--gz-font-family); box-shadow: var(--gz-shadow-rim), 0 4px 0 var(--gz-surface-wall), 0 3px 0 var(--gz-border-thick) var(--gz-outline); margin-bottom: 6px; }
  .gz-cal__head { display: flex; align-items: center; gap: 8px; }
  .gz-cal__season { width: 32px; height: 32px; flex-shrink: 0; }
  .gz-cal__title { font-size: var(--gz-font-size-lg); line-height: 1.2; }
  .gz-cal__grid { display: grid; gap: 4px; }
  .gz-cal__row { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
  .gz-cal__weekday { padding: 2px 0; color: var(--gz-text-muted); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.04em; text-align: center; text-transform: uppercase; }
  .gz-cal__cell { display: block; min-width: 0; }
  .gz-cal__blank { display: block; }
  .gz-cal__day {
    position: relative; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 1px; width: 100%; min-height: 48px; aspect-ratio: 1 / 1.05; box-sizing: border-box; padding: 4px 2px 3px;
    border: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-outline) 45%, transparent); border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); color: var(--gz-text);
    font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), box-shadow var(--gz-motion-fast) ease-out;
  }
  @media (hover: hover) { .gz-cal__day:hover { translate: 0 -2px; box-shadow: 0 2px 0 var(--gz-outline-soft); } }
  .gz-cal__day:active { translate: 0 1px; }
  .gz-cal__day:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-cal__num { font-size: 0.9rem; font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; }
  .gz-cal__day[data-past] { background: transparent; color: var(--gz-text-muted); border-style: dashed; }
  .gz-cal__day[data-today] { border-color: var(--gz-outline); border-width: var(--gz-border-thick); background: color-mix(in srgb, var(--gz-reward) 30%, var(--gz-surface-top)); color: var(--gz-text); box-shadow: 0 3px 0 var(--gz-outline); }
  .gz-cal__day[data-selected] { box-shadow: 0 0 0 3px var(--gz-ring); }
  .gz-cal__day[data-today][data-selected] { box-shadow: 0 3px 0 var(--gz-outline), 0 0 0 3px var(--gz-ring); }
  .gz-cal__marks { display: flex; align-items: center; justify-content: center; gap: 2px; min-height: 16px; }
  .gz-cal__mark { --k: var(--gz-success); display: grid; place-items: center; width: 16px; height: 16px; box-sizing: border-box; border: 2px solid var(--gz-outline); border-radius: 50%; background: var(--k); overflow: hidden; }
  .gz-cal__mark[data-kind="festival"], .gz-cal__item[data-kind="festival"] { --k: var(--gz-reward); }
  .gz-cal__mark[data-kind="birthday"], .gz-cal__item[data-kind="birthday"] { --k: var(--gz-primary); }
  .gz-cal__mark[data-kind="market"], .gz-cal__item[data-kind="market"] { --k: var(--gz-info); }
  .gz-cal__mark > svg, .gz-cal__mark > img { width: 100%; height: 100%; object-fit: contain; }
  .gz-cal__more { font-size: 0.65rem; font-weight: 800; color: var(--gz-text); }
  .gz-cal__list { display: grid; gap: 6px; padding: 8px 10px; border-radius: var(--gz-radius-md); background: var(--gz-surface-sunken); box-shadow: var(--gz-shadow-well); font-size: var(--gz-font-size-sm); }
  .gz-cal__listhead { font-size: var(--gz-font-size-sm); }
  .gz-cal__empty { color: var(--gz-text-muted); }
  .gz-cal__items { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
  .gz-cal__item { --k: var(--gz-success); display: flex; align-items: center; gap: 8px; padding: 4px 8px; border-left: 4px solid var(--k); border-radius: 4px 10px 10px 4px; background: var(--gz-surface-top); font-weight: 700; }
  .gz-cal__itemicon { display: grid; place-items: center; width: 22px; height: 22px; flex-shrink: 0; }
  .gz-cal__itemicon:empty { width: 10px; height: 10px; border-radius: 50%; background: var(--k); border: 2px solid var(--gz-outline); box-sizing: border-box; }
  .gz-cal__itemicon > svg, .gz-cal__itemicon > img { width: 100%; height: 100%; object-fit: contain; }
  @media (prefers-reduced-motion: reduce) {
    .gz-clock__body { transition: none; }
    .gz-clock__star, .gz-clock__cloud, .gz-clock__rain, .gz-clock__snow, .gz-clock__flash { animation: none !important; }
    .gz-cal__day { transition: none; }
    @media (hover: hover) { .gz-cal__day:hover { translate: none; } }
  }

  /* ---------- GameShell: stage, floating HUD, desktop dock / mobile bottom sheet & overlay stack ---------- */
  .gz-gameshell {
    position: relative;
    isolation: isolate;
    display: grid;
    width: 100%;
    min-height: 520px;
    overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-xl);
    background: var(--gz-page);
    color: var(--gz-text);
    font-family: var(--gz-font-family);
    box-shadow:
      inset 0 2px 0 color-mix(in srgb, var(--gz-surface-top) 75%, transparent),
      0 var(--gz-depth-lift) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--gz-depth-lift) + 14px) 28px -8px var(--gz-contact);
  }
  .gz-gameshell--viewport {
    min-height: 100dvh;
    height: 100dvh;
    border: 0;
    border-radius: 0;
    box-shadow: none;
  }
  .gz-gameshell__stage {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    min-height: inherit;
    overflow: hidden;
    outline: none;
  }
  .gz-gameshell__stage canvas,
  [data-slot="spatial-stage"] canvas {
    outline: none;
  }
  .gz-gameshell[data-focus-modality="keyboard"] .gz-gameshell__stage:focus-visible {
    box-shadow: inset 0 0 0 1px var(--gz-text);
  }
  .gz-gameshell__hud {
    position: absolute;
    z-index: 20;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gz-space-2);
    padding: var(--gz-space-3);
    pointer-events: none;
  }
  .gz-gameshell__hud > * { pointer-events: auto; }
  .gz-gameshell__hud--top { inset: 0 0 auto 0; justify-content: space-between; }
  .gz-gameshell__hud--bottom { inset: auto 0 0 0; justify-content: space-between; padding-bottom: max(var(--gz-space-3), env(safe-area-inset-bottom)); }
  .gz-gameshell__hud--top-left { top: 0; left: 0; }
  .gz-gameshell__hud--top-right { top: 0; right: 0; justify-content: flex-end; }
  .gz-gameshell__hud--bottom-left { bottom: 0; left: 0; padding-bottom: max(var(--gz-space-3), env(safe-area-inset-bottom)); }
  .gz-gameshell__hud--bottom-right { bottom: 0; right: 0; justify-content: flex-end; padding-bottom: max(var(--gz-space-3), env(safe-area-inset-bottom)); }
  .gz-gameshell__hud--full { inset: 0; align-items: stretch; justify-content: space-between; }

  .gz-gameshell__hud[data-away]:not(:focus-within) { opacity: 0; visibility: hidden; }
  .gz-gameshell__hud, :where([data-quiet]) { transition: opacity var(--gz-motion-base) ease-out, visibility var(--gz-motion-base); }
  [data-quiet]:not(:focus-within, :focus-visible) { opacity: 0.74; }
  @media (hover: hover) { [data-quiet]:hover { opacity: 1; } }

  /* Over a photo or a 3D picture: loose words are white with a soft dark edge; raised blocks keep their own face. */
  [data-on-picture] { color: #fff; text-shadow: 0 0 14px rgb(4 10 16 / 0.85), 0 0 3px rgb(4 10 16 / 0.9); }
  :where([data-on-picture]) :where([class*="gz-"]:not(.gz-cinematic__caption, .gz-chapter__kicker, .gz-chapter__title)) { text-shadow: none; }
  [data-on-picture] .gz-card { color: var(--gz-text); }
  [data-on-picture] .gz-button--ghost { color: #fff; background: rgb(4 10 16 / 0.42); border-color: transparent; box-shadow: none; }
  [data-on-picture] .gz-joystick { border-color: rgb(255 255 255 / 0.5); background: rgb(4 10 16 / 0.28); box-shadow: none; }
  [data-on-picture] .gz-joystick span { border-color: rgb(4 10 16 / 0.35); background: rgb(255 255 255 / 0.86); }

  .gz-fps { font: 700 14px/1.2 var(--gz-font-family); font-variant-numeric: tabular-nums; pointer-events: none; }
  .gz-cinematic { position: absolute; z-index: 25; inset: 0; pointer-events: none; }
  .gz-cinematic[data-bars]::before, .gz-cinematic[data-bars]::after { content: ""; position: absolute; inset: 0 0 auto; height: 11%; background: #000; }
  .gz-cinematic[data-bars]::after { inset: auto 0 0; }
  .gz-cinematic__caption, .gz-chapter { font-family: var(--gz-font-family); font-weight: 600; line-height: 1.12; text-wrap: balance; }
  .gz-cinematic .gz-cinematic__caption { position: absolute; inset: auto 0 15%; margin: 0; padding: 0 20px; font-size: clamp(18px, 2.6vw, 30px); text-align: center; animation: gz-rise 500ms var(--gz-motion-ease-out) both; }
  .gz-cinematic .gz-cinematic__caption[data-size="title"] { bottom: 50%; translate: 0 50%; font-size: clamp(42px, 8vw, 112px); letter-spacing: -0.03em; animation: gz-fade-in 1.4s ease-out both; }
  .gz-cinematic__skip { position: absolute; z-index: 1; right: 20px; bottom: 20px; pointer-events: auto; }
  .gz-chapter { position: absolute; z-index: 15; left: clamp(20px, 6vw, 88px); top: clamp(80px, 20%, 176px); display: grid; justify-items: start; gap: 8px; pointer-events: none; animation: gz-rise 900ms 350ms var(--gz-motion-ease-out) both; }
  .gz-chapter[data-leaves] { animation: gz-rise 900ms 350ms var(--gz-motion-ease-out) both, gz-fade-out 600ms var(--gz-hold) ease-in forwards; }
  .gz-chapter > * { margin: 0; }
  .gz-chapter > .gz-button { pointer-events: auto; }
  .gz-chapter__kicker { font-size: clamp(16px, 1.6vw, 20px); }
  .gz-chapter__title { font-size: clamp(34px, 5.4vw, 68px); font-weight: 600; letter-spacing: -0.03em; }
  @media (prefers-reduced-motion: reduce) {
    .gz-cinematic .gz-cinematic__caption, .gz-chapter { animation: none; }
    .gz-chapter[data-leaves] { animation: gz-fade-out 1ms var(--gz-hold) forwards; }
  }

  .gz-gameshell__backdrop {
    position: absolute;
    inset: 0;
    background: var(--gz-overlay);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
    animation: gz-fade-in var(--gz-motion-fast) ease-out;
  }
  .gz-gameshell__backdrop--overlay { position: absolute; inset: 0; }

  .gz-gameshell__panel {
    position: absolute;
    display: flex;
    flex-direction: column;
    max-width: 100%;
    border: var(--gz-border-thick) solid var(--gz-outline);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 45%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 85%, #fff),
      inset 0 -5px 0 rgb(0 0 0 / 0.08),
      0 8px 0 var(--gz-surface-wall),
      0 8px 0 var(--gz-border-thick) var(--gz-outline),
      0 22px 34px -10px var(--gz-contact);
    outline: none;
  }
  .gz-gameshell[data-focus-modality="keyboard"] .gz-gameshell__panel:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -3px; }
  .gz-gameshell__panel--right {
    top: var(--gz-space-3);
    right: var(--gz-space-3);
    bottom: var(--gz-space-3);
    width: min(380px, calc(100% - var(--gz-space-6)));
    border-radius: var(--gz-radius-xl);
    animation: gz-slide-r var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gameshell__panel--left {
    top: var(--gz-space-3);
    left: var(--gz-space-3);
    bottom: var(--gz-space-3);
    width: min(380px, calc(100% - var(--gz-space-6)));
    border-radius: var(--gz-radius-xl);
    animation: gz-slide-l var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gameshell__panel--bottom {
    left: 0;
    right: 0;
    bottom: 0;
    max-height: 82%;
    border-bottom: 0;
    border-left-width: var(--gz-border-thick);
    border-right-width: var(--gz-border-thick);
    border-radius: var(--gz-radius-xl) var(--gz-radius-xl) 0 0;
    padding-bottom: max(var(--gz-space-3), env(safe-area-inset-bottom));
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 85%, #fff),
      0 -12px 32px -10px var(--gz-contact);
    animation: gz-slide-b var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gameshell__grab {
    width: 44px;
    height: 5px;
    margin: var(--gz-space-2) auto 0;
    border-radius: var(--gz-radius-full);
    background: var(--gz-outline-soft);
    flex-shrink: 0;
  }
  .gz-gameshell__panel-head,
  .gz-gameshell__overlay-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gz-space-3);
    padding: var(--gz-space-4) var(--gz-space-4) var(--gz-space-3);
    border-bottom: 2px solid color-mix(in srgb, var(--gz-outline) 14%, transparent);
    flex-shrink: 0;
  }
  .gz-gameshell__panel-titles { display: grid; align-self: center; gap: 2px; min-width: 0; }
  .gz-gameshell__panel-title,
  .gz-gameshell__overlay-title { margin: 0; font-size: var(--gz-font-size-lg); line-height: 1.25; }
  .gz-gameshell__panel-desc { margin: 0; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-gameshell__panel-actions { display: inline-flex; align-items: center; gap: var(--gz-space-2); flex-shrink: 0; }
  .gz-gameshell__panel-body,
  .gz-gameshell__overlay-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    padding: var(--gz-space-4);
    overscroll-behavior: contain;
  }

  .gz-gameshell__overlay-wrap {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: var(--gz-space-4);
  }
  .gz-gameshell__overlay {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: calc(100% - var(--gz-space-4));
    border: var(--gz-border-frame) solid var(--gz-outline);
    border-radius: var(--gz-radius-xl);
    background: linear-gradient(180deg, var(--gz-surface-top) 0, var(--gz-page) 52%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 0 0 3px var(--gz-outline-soft),
      inset 0 7px 0 3px rgb(255 255 255 / 0.28),
      inset 0 -7px 0 3px rgb(0 0 0 / 0.12),
      0 10px 0 var(--gz-outline),
      0 26px 38px -10px var(--gz-contact);
    outline: none;
    animation: gz-bounce-in var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gameshell[data-focus-modality="keyboard"] .gz-gameshell__overlay:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-gameshell__overlay--sm { max-width: 360px; }
  .gz-gameshell__overlay--md { max-width: 480px; }
  .gz-gameshell__overlay--lg { max-width: 660px; }
  .gz-gameshell__overlay--xl { max-width: 900px; }

  /* Fill layout: exactly the parent's height, no frame, for a player, a fullscreen preview or a phone screen. */
  .gz-gameshell--fill {
    height: 100%;
    min-height: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: transparent;
  }
  /* Docked HUD rows and the action bar take their own rows around the stage instead of floating over it. */
  .gz-gameshell:has(> .gz-gameshell__hud--docked, > .gz-gameshell__actionbar) {
    display: flex;
    flex-direction: column;
  }
  .gz-gameshell:has(> .gz-gameshell__hud--docked, > .gz-gameshell__actionbar) > .gz-gameshell__stage {
    flex: 1 1 auto;
    min-height: 0;
    height: auto;
  }
  .gz-gameshell__hud--docked { position: relative; inset: auto; flex: none; }
  .gz-gameshell__hud--top.gz-gameshell__hud--docked { order: -1; }
  .gz-gameshell__hud--bottom.gz-gameshell__hud--docked { order: 1; }
  /* Compact: one row that never wraps, safe areas respected, the top-left inset kept free for system controls. */
  .gz-gameshell__hud--compact {
    flex-wrap: nowrap;
    gap: var(--gz-space-2);
    padding: max(var(--gz-space-2), env(safe-area-inset-top, 0px)) max(var(--gz-space-2), env(safe-area-inset-right, 0px)) var(--gz-space-2) max(var(--gz-space-2), env(safe-area-inset-left, 0px));
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }
  .gz-gameshell__hud--compact::-webkit-scrollbar { display: none; }
  .gz-gameshell__hud--compact > * { flex: none; }
  .gz-gameshell__hud--compact.gz-gameshell__hud--bottom,
  .gz-gameshell__hud--compact.gz-gameshell__hud--bottom-left,
  .gz-gameshell__hud--compact.gz-gameshell__hud--bottom-right {
    padding-top: var(--gz-space-2);
    padding-bottom: max(var(--gz-space-2), env(safe-area-inset-bottom, 0px));
  }
  .gz-gameshell[data-mobile][data-inset-tl] :is(.gz-gameshell__hud--top, .gz-gameshell__hud--top-left).gz-gameshell__hud--compact {
    padding-left: max(var(--gz-gameshell-inset-tl, 72px), env(safe-area-inset-left, 0px));
  }
  .gz-gameshell__menu-trigger { margin-left: auto; }

  .gz-gameshell__actionbar {
    position: relative;
    z-index: 20;
    order: 2;
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--gz-space-2);
    min-width: 0;
    padding: var(--gz-space-2) max(var(--gz-space-3), env(safe-area-inset-right, 0px)) max(var(--gz-space-3), env(safe-area-inset-bottom, 0px)) max(var(--gz-space-3), env(safe-area-inset-left, 0px));
  }
  .gz-gameshell__actionbar > .gz-button { flex: none; }
  .gz-gameshell__strip {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    gap: var(--gz-space-2);
    overflow-x: auto;
    overflow-y: hidden;
    padding-block: 2px 6px;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
    -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent);
    mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent);
  }
  .gz-gameshell__strip::-webkit-scrollbar { display: none; }
  .gz-gameshell__strip > * { flex: none; scroll-snap-align: start; }
  .gz-gameshell__strip > .gz-toggle-group { flex-wrap: nowrap; }
  .gz-gameshell__strip .gz-toggle-group > * { flex: none; white-space: nowrap; }

  /* The pause / overflow menu: a bottom sheet on phones, a card under the button on wider screens. */
  .gz-gameshell__backdrop--clear { background: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .gz-gameshell__menu { outline: none; }
  .gz-gameshell__menu.gz-gameshell__panel--bottom { max-height: 86%; }
  .gz-gameshell__menu--card {
    position: absolute;
    top: calc(var(--gz-size-touch) + var(--gz-space-4));
    right: var(--gz-space-3);
    display: flex;
    flex-direction: column;
    width: min(320px, calc(100% - var(--gz-space-6)));
    max-height: calc(100% - var(--gz-size-touch) - var(--gz-space-6));
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-xl);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 45%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow: 0 8px 0 var(--gz-surface-wall), 0 8px 0 var(--gz-border-thick) var(--gz-outline), 0 22px 34px -10px var(--gz-contact);
    animation: gz-bounce-in var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gameshell[data-focus-modality="keyboard"] .gz-gameshell__menu:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -3px; }
  .gz-gameshell__menu-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gz-space-3);
    padding: var(--gz-space-3) var(--gz-space-3) var(--gz-space-2) var(--gz-space-4);
    flex-shrink: 0;
  }
  .gz-gameshell__menu-title { margin: 0; font-size: var(--gz-font-size-lg); line-height: 1.25; }
  .gz-gameshell__menu-body {
    display: grid;
    gap: var(--gz-space-3);
    min-height: 0;
    overflow-y: auto;
    padding: 0 var(--gz-space-3) var(--gz-space-3);
    overscroll-behavior: contain;
  }
  .gz-gameshell__menu-group { display: grid; gap: var(--gz-space-1); }
  .gz-gameshell__menu-group + .gz-gameshell__menu-group { padding-top: var(--gz-space-3); border-top: 2px solid color-mix(in srgb, var(--gz-outline) 14%, transparent); }
  .gz-gameshell__menu-label { padding: 0 var(--gz-space-2); color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-weight: 700; }
  .gz-gameshell__menu-item {
    display: flex;
    align-items: center;
    gap: var(--gz-space-3);
    width: 100%;
    min-height: 48px;
    padding: var(--gz-space-2) var(--gz-space-3);
    border: 2px solid transparent;
    border-radius: var(--gz-radius-lg);
    background: transparent;
    color: var(--gz-text);
    font: inherit;
    font-weight: 700;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .gz-gameshell__menu-item:active { background: var(--gz-surface-sunken); }
  @media (hover: hover) { .gz-gameshell__menu-item:hover { background: var(--gz-surface-sunken); } }
  .gz-gameshell__menu-item:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 0; }
  .gz-gameshell__menu-item:disabled { opacity: 0.5; cursor: default; }
  .gz-gameshell__menu-icon { display: grid; place-items: center; width: 28px; height: 28px; flex: none; }
  .gz-gameshell__menu-icon > svg { width: 22px; height: 22px; }
  .gz-gameshell__menu-text { flex: 1 1 auto; min-width: 0; }
  .gz-gameshell__menu-detail { margin-left: auto; flex: none; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-variant-numeric: tabular-nums; }

  @media (prefers-reduced-transparency: reduce) {
    .gz-gameshell__backdrop { -webkit-backdrop-filter: none; backdrop-filter: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gz-gameshell__panel, .gz-gameshell__overlay, .gz-gameshell__backdrop, .gz-gameshell__menu--card { animation: none !important; }
  }

  /* ---------- Knob: tactile 3D rotary dial ---------- */
  .gz-knob {
    --tone: var(--gz-reward);
    --knob-size: 86px;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: var(--gz-space-2);
    user-select: none;
    touch-action: none;
  }
  .gz-knob--sm { --knob-size: 68px; }
  .gz-knob--lg { --knob-size: 108px; }
  .gz-knob--primary { --tone: var(--gz-primary); }
  .gz-knob--reward { --tone: var(--gz-reward); }
  .gz-knob--success { --tone: var(--gz-success-bright); }
  .gz-knob--info { --tone: var(--gz-info); }
  .gz-knob__dial {
    position: relative;
    display: grid;
    place-items: center;
    width: var(--knob-size);
    height: var(--knob-size);
    border-radius: var(--gz-radius-full);
    cursor: grab;
    outline: none;
  }
  .gz-knob[data-dragging="true"] .gz-knob__dial { cursor: grabbing; }
  .gz-knob__dial:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 4px; }
  .gz-knob[data-selected="true"] .gz-knob__dial { box-shadow: 0 0 0 4px var(--gz-ring); }
  .gz-knob[data-disabled="true"] { opacity: 0.55; }
  .gz-knob[data-disabled="true"] .gz-knob__dial { cursor: not-allowed; }
  .gz-knob[data-pending="true"] .gz-knob__dial { cursor: progress; }
  .gz-knob[data-error="true"] .gz-knob__dial {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--gz-danger) 42%, transparent);
    animation: gz-shake var(--gz-motion-slow) var(--gz-motion-ease-out) 1;
  }
  .gz-knob__ring { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
  .gz-knob__track { fill: none; stroke: var(--gz-surface-sunken); stroke-width: 7; stroke-linecap: round; }
  .gz-knob__arc { fill: none; stroke: var(--tone); stroke-width: 7; stroke-linecap: round; }
  .gz-knob[data-error="true"] .gz-knob__arc { stroke: var(--gz-danger); }
  .gz-knob__tick { stroke: var(--gz-outline-soft); stroke-width: 2; stroke-linecap: round; }
  .gz-knob__tick--lit { stroke: var(--gz-outline); }
  .gz-knob__cap {
    position: relative;
    width: 64%;
    height: 64%;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background:
      radial-gradient(circle at 34% 26%, rgb(255 255 255 / 0.72) 0 18%, transparent 48%),
      var(--gz-shadow-plastic),
      var(--gz-surface);
    box-shadow:
      var(--gz-shadow-rim),
      var(--gz-shadow-bevel),
      0 5px 0 var(--gz-surface-wall),
      0 5px 0 var(--gz-border-thick) var(--gz-outline),
      0 12px 18px -6px var(--gz-contact);
    transition: scale var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  @media (hover: hover) { .gz-knob__dial:hover .gz-knob__cap { scale: 1.04; } }
  .gz-knob[data-dragging="true"] .gz-knob__cap { scale: 0.96; }
  .gz-knob__pointer {
    position: absolute;
    top: 6px;
    left: 50%;
    width: 6px;
    height: 15px;
    translate: -50% 0;
    border: 1.5px solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--tone);
  }
  .gz-knob__spinner { position: absolute; width: 20px; height: 20px; color: var(--gz-text); }
  .gz-knob__meta { display: grid; justify-items: center; gap: 1px; line-height: 1.25; }
  .gz-knob__value { font-size: var(--gz-font-size-sm); font-weight: 700; font-variant-numeric: tabular-nums; color: var(--gz-text); }
  .gz-knob__label { font-size: var(--gz-font-size-xs); color: var(--gz-text-muted); }

  /* ---------- Chat ---------- */
  .gz-messages { position: relative; display: flex; flex-direction: column; min-height: 0; }
  .gz-messages__viewport { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; border-radius: var(--gz-radius-md); scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--gz-outline) 45%, transparent) transparent; }
  .gz-messages__viewport:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -1px; }
  .gz-messages__content { display: flex; flex-direction: column; gap: var(--gz-space-4); min-height: 100%; padding: var(--gz-space-2) var(--gz-space-2) var(--gz-space-3); }
  .gz-messages__latest { position: absolute; bottom: var(--gz-space-2); inset-inline: 0; width: max-content; margin-inline: auto; }
  .gz-message { display: flex; gap: var(--gz-space-2); max-width: 80%; align-self: flex-start; }
  .gz-message[data-from="me"] { flex-direction: row-reverse; align-self: flex-end; }
  .gz-message + .gz-message[data-grouped] { margin-top: calc(var(--gz-space-2) * -1); }
  .gz-message__avatar { display: flex; flex-shrink: 0; align-self: flex-end; margin-bottom: var(--gz-depth-lift-sm); }
  .gz-message[data-grouped] > .gz-message__avatar { visibility: hidden; }
  .gz-message__body { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }
  .gz-message[data-from="me"] > .gz-message__body { align-items: flex-end; }
  .gz-message__meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--gz-space-2); padding-inline: var(--gz-space-1); color: var(--gz-text-muted); font-size: var(--gz-font-size-xs); font-variant-numeric: tabular-nums; }
  .gz-message__meta > :first-child:not(.gz-sr-only) { color: var(--gz-text); font-weight: 700; }
  .gz-message__bubble { max-width: 100%; margin-bottom: var(--gz-depth-lift-sm); padding: var(--gz-space-2) var(--gz-space-4); border: var(--gz-border-thin) solid var(--gz-outline); border-radius: var(--gz-radius-lg); border-end-start-radius: 6px; background: var(--gz-surface-top); box-shadow: 0 var(--gz-depth-lift-sm) 0 var(--gz-outline); color: var(--gz-text); overflow-wrap: anywhere; white-space: pre-wrap; }
  .gz-message[data-from="me"] > .gz-message__body > .gz-message__bubble { border-end-start-radius: var(--gz-radius-lg); border-end-end-radius: 6px; background: color-mix(in srgb, var(--gz-primary) 16%, var(--gz-surface-top)); }
  .gz-message[data-from="assistant"] > .gz-message__body > .gz-message__bubble { background: var(--gz-surface); }
  .gz-message__typing { display: flex; align-items: center; height: 1lh; color: var(--gz-text-muted); }
  .gz-message__typing svg { width: 31px; height: 7px; overflow: visible; fill: currentColor; }
  .gz-message__typing circle:nth-child(2) { animation-delay: 0.15s; }
  .gz-message__typing circle:nth-child(3) { animation-delay: 0.3s; }
  @media (prefers-reduced-motion: reduce) { .gz-message__typing circle { animation: none; } }

  .gz-composer { min-width: 0; }
  .gz-input.gz-input-group.gz-composer__field { flex-direction: column; align-items: stretch; gap: var(--gz-space-1); padding: var(--gz-space-3) var(--gz-space-3) var(--gz-space-2); border-radius: var(--gz-radius-lg); }
  .gz-composer__attachments { display: grid; gap: var(--gz-space-2); cursor: auto; }
  .gz-composer__attachments > .gz-files { margin: 0; }
  .gz-input-group__control.gz-composer__text { flex: none; field-sizing: content; max-height: calc(var(--composer-rows) * 1lh); padding-inline: var(--gz-space-1); overflow-y: auto; resize: none; }
  .gz-composer__bar { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-composer__bar > :last-child { margin-inline-start: auto; }
  .gz-composer__bar > .gz-button svg { width: 20px; height: 20px; }
  .gz-composer__bar > .gz-button--secondary svg { width: 15px; height: 15px; }
  /* nothing but the text and the send key: one row, the key stays by the last line */
  .gz-input.gz-input-group.gz-composer__field:not(:has(.gz-composer__attachments, input[type="file"])) { flex-direction: row; align-items: flex-end; padding-block: var(--gz-space-2); }
  .gz-composer__field:not(:has(.gz-composer__attachments, input[type="file"])) > .gz-composer__text { flex: 1; align-self: center; margin-bottom: var(--gz-space-1); }
  [dir="rtl"] .gz-composer__bar > [type="submit"] svg { scale: -1 1; }

  .gz-trace { min-width: 0; }
  .gz-trace .gz-accordion__trigger { justify-content: flex-start; }
  .gz-trace .gz-accordion__trigger > svg { margin-inline-start: auto; }
  .gz-trace__summary { display: grid; min-width: 0; line-height: 1.3; }
  .gz-trace__summary > :first-child { font-weight: 700; }
  .gz-trace__summary > :last-child { overflow: hidden; color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); text-overflow: ellipsis; white-space: nowrap; }
  .gz-trace__mark { display: grid; place-items: center; flex-shrink: 0; width: 18px; height: 1lh; color: var(--gz-text-muted); }
  .gz-trace__mark[data-status="running"] { color: var(--gz-text); }
  .gz-trace__mark[data-status="done"] { color: color-mix(in srgb, var(--gz-success) 70%, var(--gz-text)); }
  .gz-trace__mark[data-status="failed"] { color: var(--gz-danger-ink); }
  .gz-trace .gz-trace__mark > svg { width: 16px; height: 16px; rotate: none; }
  .gz-trace__steps { display: grid; gap: var(--gz-space-3); margin: 0; padding: 0; list-style: none; }
  .gz-trace__step { display: grid; grid-template-columns: 18px minmax(0, 1fr) auto; column-gap: var(--gz-space-3); color: var(--gz-text); overflow-wrap: anywhere; }
  .gz-trace__step[data-status="pending"] { color: var(--gz-text-muted); }
  .gz-trace__time { grid-column: 3; color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-trace__detail { grid-column: 2 / -1; color: var(--gz-text-muted); }
  .gz-trace__step[data-status="failed"] > .gz-trace__detail { color: var(--gz-danger-ink); }

  /* ---------- Swatch picker and tool dock ---------- */
  .gz-swatch { width: 44px; min-width: 44px; height: 44px; min-height: 44px; padding: 0; }
  .gz-swatch > i { flex: none; width: 28px; height: 28px; border-radius: var(--gz-radius-sm); box-shadow: inset 0 0 0 1px rgb(59 38 24 / .3); }
  .gz-swatch[data-state="on"] > i { outline: 2px solid var(--gz-text); outline-offset: 3px; }
  .gz-tool-dock { display: inline-flex; align-items: center; gap: 14px; max-width: 100%; color: var(--gz-text); font-family: var(--gz-font-family); }
  .gz-tool-dock__tool { display: inline-flex; flex-direction: column; justify-content: center; gap: 0; width: 76px; height: 68px; padding: 2px; }
  .gz-tool-dock__art { display: grid; place-items: center; min-height: 0; flex: 0 1 42px; }
  .gz-tool-dock__art > :is(svg, img) { width: 46px; height: 100%; object-fit: contain; }
  .gz-tool-dock__label { max-width: 100%; overflow: hidden; font-size: .84rem; line-height: 1.25; white-space: nowrap; text-overflow: ellipsis; }
  @media (max-width: 699px) {
    .gz-tool-dock { flex-direction: column; gap: 6px; }
    .gz-tool-dock__tools { justify-content: center; }
    .gz-tool-dock__tool { width: 58px; }
  }

  /* ---------- Cart ---------- */
  .gz-cart { min-width: 0; }
  .gz-cart__title:focus-visible { outline: var(--gz-border-thick) solid var(--gz-ring); outline-offset: 4px; }
  .gz-cart__empty { margin: 0; color: var(--gz-text-muted); }
  .gz-cart__lines { display: grid; gap: var(--gz-space-3); margin: 0; padding: 0; list-style: none; }
  .gz-cart__line { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gz-space-3); }
  .gz-cart__line > .gz-separator { margin-block-end: var(--gz-space-1); }
  .gz-cart__image { display: grid; place-items: center; flex: none; width: 44px; height: 44px; }
  .gz-cart__image > * { max-width: 100%; max-height: 100%; }
  .gz-cart__image > svg { width: 32px; height: 32px; }
  .gz-cart__info { display: grid; flex: 1 1 0; min-width: 0; overflow-wrap: anywhere; }
  .gz-cart__name { font-weight: 700; }
  .gz-cart__description, .gz-cart__price { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); }
  .gz-cart__actions { display: flex; flex: 1 1 100%; flex-wrap: wrap; align-items: center; gap: var(--gz-space-2); min-width: 0; }
  .gz-cart__quantity { width: 10.5rem; max-width: 100%; }
  .gz-cart__amount { margin-inline-start: auto; font-weight: 700; }
  .gz-cart__price, .gz-cart__amount, .gz-cart__row dd { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .gz-cart__remove { flex: none; margin-inline-end: calc(-1 * var(--gz-space-3)); }
  .gz-cart__totals { display: grid; gap: var(--gz-space-2); margin: 0; }
  .gz-cart__row { display: flex; justify-content: space-between; gap: var(--gz-space-3); }
  .gz-cart__row dd { margin: 0; }
  .gz-cart__total { padding-block-start: var(--gz-space-2); font-size: var(--gz-font-size-lg); font-weight: 700; }
  .gz-cart__checkout { width: 100%; }

  /* ---------- Time slots ---------- */
  .gz-times { display: grid; gap: var(--gz-space-4); min-width: 0; }
  .gz-times__group { display: grid; gap: var(--gz-space-2); }
  .gz-times__title { color: var(--gz-text-muted); font-size: var(--gz-font-size-sm); font-weight: 700; }
  .gz-times__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr)); column-gap: var(--gz-space-2); row-gap: var(--gz-space-1); }
  .gz-times__slot.gz-button { min-width: 0; min-height: var(--gz-size-touch); gap: var(--gz-space-1); padding-inline: var(--gz-space-1); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .gz-times__slot:disabled .gz-times__time { text-decoration: line-through; }
  .gz-times__empty { margin: 0; color: var(--gz-text-muted); }

  /* ---------- Gauge: radial, semi-circle & linear simulation meter ---------- */
  .gz-gauge {
    --gauge-tone: var(--gz-primary);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--gz-space-2);
    padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 45%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 86%, #fff),
      inset 0 -5px 0 rgb(0 0 0 / 0.06),
      0 var(--gz-depth-lift-sm) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift-sm) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--gz-depth-lift-sm) + 10px) 20px -8px var(--gz-contact);
    transition: box-shadow var(--gz-motion-fast) ease-out, translate var(--gz-motion-fast) var(--gz-motion-ease-bounce);
  }
  .gz-gauge[data-tone="success"] { --gauge-tone: var(--gz-success-bright); }
  .gz-gauge[data-tone="warning"] { --gauge-tone: var(--gz-reward); }
  .gz-gauge[data-tone="danger"] { --gauge-tone: var(--gz-danger); }
  .gz-gauge[data-tone="info"] { --gauge-tone: var(--gz-info); }
  .gz-gauge[data-tone="primary"] { --gauge-tone: var(--gz-primary); }
  .gz-gauge[data-selected="true"] {
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 86%, #fff),
      0 var(--gz-depth-lift-sm) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift-sm) 0 var(--gz-border-thick) var(--gz-outline),
      0 0 0 4px var(--gz-ring);
  }
  .gz-gauge[data-error="true"] { border-color: var(--gz-danger); }
  .gz-gauge__svg { width: 100%; max-width: 210px; height: auto; overflow: visible; }
  .gz-gauge__track { fill: none; stroke: var(--gz-surface-sunken); stroke-width: 14; stroke-linecap: round; }
  .gz-gauge__zone { fill: none; stroke-width: 14; stroke-linecap: butt; opacity: 0.42; }
  .gz-gauge__tone--success { stroke: var(--gz-success-bright); background: var(--gz-success-bright); }
  .gz-gauge__tone--warning { stroke: var(--gz-reward); background: var(--gz-reward); }
  .gz-gauge__tone--danger { stroke: var(--gz-danger); background: var(--gz-danger); }
  .gz-gauge__tone--info { stroke: var(--gz-info); background: var(--gz-info); }
  .gz-gauge__tone--primary { stroke: var(--gz-primary); background: var(--gz-primary); }
  .gz-gauge__value-arc { fill: none; stroke: var(--gauge-tone); stroke-width: 8; stroke-linecap: round; }
  .gz-gauge__tick { stroke: var(--gz-outline); stroke-width: 2; stroke-linecap: round; }
  .gz-gauge__tick-text { fill: var(--gz-text-muted); font-size: 10px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .gz-gauge__needle { transition: rotate var(--gz-motion-slow) var(--gz-motion-ease-bounce); }
  .gz-gauge__needle-blade { fill: var(--gz-danger); stroke: var(--gz-outline); stroke-width: 1.5; stroke-linejoin: round; }
  .gz-gauge__hub { fill: var(--gz-surface-top); stroke: var(--gz-outline); stroke-width: 2.5; }
  .gz-gauge__hub-dot { fill: var(--gz-outline); }
  .gz-gauge__foot { display: grid; justify-items: center; gap: 2px; margin-top: -6px; }
  .gz-gauge__readout { display: inline-flex; align-items: baseline; gap: 4px; font-size: var(--gz-font-size-xl); font-variant-numeric: tabular-nums; line-height: 1.1; }
  .gz-gauge__unit { font-size: var(--gz-font-size-xs); color: var(--gz-text-muted); }
  .gz-gauge__label { font-size: var(--gz-font-size-sm); color: var(--gz-text-muted); }
  .gz-gauge__spinner { width: 16px; height: 16px; }

  .gz-gauge--linear { align-items: stretch; width: 100%; }
  .gz-gauge__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-gauge__bar {
    position: relative;
    height: 20px;
    overflow: hidden;
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
  }
  .gz-gauge__zone-bar { position: absolute; top: 0; bottom: 0; opacity: 0.34; }
  .gz-gauge__bar-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    background: var(--gz-shadow-plastic), var(--gauge-tone);
    transition: width var(--gz-motion-base) var(--gz-motion-ease-out);
  }
  .gz-gauge__bar-marker {
    position: absolute;
    top: -2px;
    bottom: -2px;
    width: 4px;
    translate: -50% 0;
    background: var(--gz-outline);
  }
  .gz-gauge__bounds { display: flex; justify-content: space-between; font-size: var(--gz-font-size-xs); color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }

  /* ---------- StatusIndicator: jewel lamp + pill ---------- */
  .gz-status {
    --lamp: var(--gz-success-bright);
    display: inline-flex;
    align-items: center;
    align-self: start;
    justify-self: start;
    width: fit-content;
    gap: var(--gz-space-2);
    font-size: var(--gz-font-size-sm);
    line-height: 1.25;
    color: var(--gz-text);
  }
  .gz-status--online { --lamp: var(--gz-success-bright); }
  .gz-status--idle { --lamp: var(--gz-info); }
  .gz-status--pending { --lamp: var(--gz-reward); }
  .gz-status--warning { --lamp: var(--gz-reward); }
  .gz-status--error { --lamp: var(--gz-danger); }
  .gz-status--offline { --lamp: var(--gz-outline-soft); }
  .gz-status--pill {
    padding: 4px var(--gz-space-3);
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: var(--gz-shadow-plastic), var(--gz-surface);
    box-shadow: var(--gz-shadow-rim), 0 3px 0 var(--gz-surface-wall), 0 3px 0 1.5px var(--gz-outline);
  }
  .gz-status[data-selected="true"] { box-shadow: 0 0 0 3px var(--gz-ring); }
  .gz-status__lamp {
    position: relative;
    display: inline-grid;
    place-items: center;
    width: 12px;
    height: 12px;
    flex-shrink: 0;
    border: 2px solid var(--gz-outline);
    border-radius: var(--gz-radius-full);
    background: radial-gradient(circle at 35% 30%, #fff 0 18%, var(--lamp) 55%);
    box-shadow: 0 0 8px color-mix(in srgb, var(--lamp) 65%, transparent);
  }
  .gz-status--warning .gz-status__lamp { border-radius: 3px; rotate: 45deg; }
  .gz-status--error .gz-status__lamp { border-radius: 3px; }
  .gz-status--offline .gz-status__lamp { box-shadow: none; background: var(--gz-surface-sunken); }
  .gz-status[data-pulse="true"] .gz-status__lamp::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: inherit;
    border: 2px solid var(--lamp);
    opacity: 0;
    animation: gz-status-ring 1.8s ease-out infinite;
  }
  .gz-status__spin {
    width: 8px;
    height: 8px;
    border: 2px solid var(--gz-outline);
    border-right-color: transparent;
    border-radius: 50%;
    animation: gz-spin var(--gz-motion-spin) linear infinite;
  }
  .gz-status__label { font-weight: 600; white-space: nowrap; }

  /* ---------- TimeSeriesChart: native SVG telemetry board ---------- */
  .gz-chart {
    display: grid;
    gap: var(--gz-space-3);
    width: 100%;
    padding: var(--gz-space-4);
    border: var(--gz-border-thick) solid var(--gz-outline);
    border-radius: var(--gz-radius-lg);
    background: linear-gradient(180deg, var(--gz-surface-top) 0%, var(--gz-surface) 45%, var(--gz-surface-bottom) 100%);
    color: var(--gz-text);
    box-shadow:
      inset 0 3px 0 color-mix(in srgb, var(--gz-surface-top) 86%, #fff),
      inset 0 -5px 0 rgb(0 0 0 / 0.06),
      0 var(--gz-depth-lift-sm) 0 var(--gz-surface-wall),
      0 var(--gz-depth-lift-sm) 0 var(--gz-border-thick) var(--gz-outline),
      0 calc(var(--gz-depth-lift-sm) + 10px) 20px -8px var(--gz-contact);
  }
  .gz-chart[data-error="true"] { border-color: var(--gz-danger); }
  .gz-chart__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gz-space-2); }
  .gz-chart__titles { display: inline-flex; align-items: center; gap: var(--gz-space-2); }
  .gz-chart__title { margin: 0; font-size: var(--gz-font-size-md); line-height: 1.3; }
  .gz-chart__spinner { width: 16px; height: 16px; }
  .gz-chart__legend { display: flex; flex-wrap: wrap; gap: 6px; }
  .gz-chart__pill {
    --line: var(--gz-primary);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 2px 10px;
    border: var(--gz-border-thin) solid var(--gz-outline-soft);
    border-radius: var(--gz-radius-full);
    background: var(--gz-surface-top);
    color: var(--gz-text);
    font: inherit;
    font-size: var(--gz-font-size-xs);
    cursor: pointer;
    transition: translate var(--gz-motion-fast) var(--gz-motion-ease-bounce), border-color var(--gz-motion-fast);
  }
  @media (hover: hover) { .gz-chart__pill:hover { translate: 0 -1px; border-color: var(--gz-outline); } }
  .gz-chart__pill[data-selected="true"] { border-color: var(--gz-outline); box-shadow: 0 3px 0 var(--gz-outline), 0 0 0 3px var(--gz-ring); }
  .gz-chart__pill-val { font-variant-numeric: tabular-nums; }
  .gz-chart__swatch { width: 10px; height: 10px; border-radius: var(--gz-radius-full); border: 1.5px solid var(--gz-outline); background: var(--line); flex-shrink: 0; }

  .gz-chart__tone--primary { --line: var(--gz-primary); }
  .gz-chart__tone--success { --line: var(--gz-success-bright); }
  .gz-chart__tone--reward { --line: var(--gz-reward); }
  .gz-chart__tone--warning { --line: var(--gz-reward); }
  .gz-chart__tone--danger { --line: var(--gz-danger); }
  .gz-chart__tone--info { --line: var(--gz-info); }

  .gz-chart__plot {
    position: relative;
    width: 100%;
    padding: var(--gz-space-2);
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-md);
    background: var(--gz-surface-sunken);
    box-shadow: var(--gz-shadow-well);
    outline: none;
  }
  .gz-chart__plot:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
  .gz-chart__svg { width: 100%; height: 100%; display: block; overflow: visible; touch-action: none; }
  .gz-chart__grid { stroke: color-mix(in srgb, var(--gz-outline) 14%, transparent); stroke-width: 1; }
  .gz-chart__axis { fill: var(--gz-text-muted); font-size: 10px; font-variant-numeric: tabular-nums; }
  .gz-chart__threshold-line { stroke: var(--line); stroke-width: 1.8; stroke-dasharray: 5 4; }
  .gz-chart__threshold-label { fill: var(--gz-text); font-size: 10px; font-weight: 700; }
  .gz-chart__series { cursor: pointer; transition: opacity var(--gz-motion-fast) ease-out; }
  .gz-chart__series[data-dimmed="true"] { opacity: 0.32; }
  .gz-chart__line { fill: none; stroke: var(--line); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
  .gz-chart__series[data-selected="true"] .gz-chart__line { stroke-width: 4; }
  .gz-chart__area { fill: var(--line); opacity: 0.16; }
  .gz-chart__dot { fill: var(--line); stroke: var(--gz-outline); stroke-width: 2; vector-effect: non-scaling-stroke; }
  .gz-chart__cursor-line { stroke: var(--gz-outline); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .gz-chart__tooltip {
    position: absolute;
    top: var(--gz-space-2);
    right: var(--gz-space-2);
    display: grid;
    gap: 3px;
    padding: 6px 10px;
    border: var(--gz-border-thin) solid var(--gz-outline);
    border-radius: var(--gz-radius-sm);
    background: var(--gz-surface-top);
    color: var(--gz-text);
    font-size: var(--gz-font-size-xs);
    box-shadow: 0 4px 0 var(--gz-outline), 0 10px 14px -6px var(--gz-contact);
    pointer-events: none;
  }
  .gz-chart__tooltip-time { color: var(--gz-text-muted); font-variant-numeric: tabular-nums; }
  .gz-chart__tooltip-row { display: flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  .gz-chart__state {
    display: grid;
    place-items: center;
    min-height: 150px;
    padding: var(--gz-space-4);
    border: var(--gz-border-thin) dashed var(--gz-outline-soft);
    border-radius: var(--gz-radius-md);
    color: var(--gz-text-muted);
    font-size: var(--gz-font-size-sm);
    text-align: center;
  }
  .gz-chart__state--error { border-color: var(--gz-danger); color: var(--gz-danger-ink); }

  @media (prefers-reduced-motion: reduce) {
    .gz-gauge__needle, .gz-knob__cap, .gz-chart__pill { transition: none; }
    .gz-status__lamp::after, .gz-status__spin { animation: none !important; }
  }
}

/* Goozz Icons: a loader turns by class (SpinnerGlyph, LoaderCircle), so reduced motion can hold it still. */
.gz-icon-spin { animation: gz-spin 0.9s linear infinite; }
@media (prefers-reduced-motion: reduce) { .gz-icon-spin { animation: none; } }

/* Keyframes animate the individual translate / scale / rotate properties so they
   never fight a component's own transform (Radix and sonner position with transform). */
@keyframes gz-spin { to { rotate: 360deg; } }
@keyframes gz-fade-in { from { opacity: 0; } }
@keyframes gz-fade-out { to { opacity: 0; } }
@keyframes gz-pop { 0% { opacity: 0; scale: 0.6; } 60% { opacity: 1; scale: 1.08; } 100% { scale: 1; } }
@keyframes gz-toast-in { 0% { opacity: 0; scale: 0.6 1; } 60% { opacity: 1; scale: 1.08 1; } 100% { scale: 1; } }
@keyframes gz-stamp { 0% { opacity: 0; scale: 1.8; rotate: -12deg; } 100% { opacity: 1; scale: 1; rotate: 0deg; } }
@keyframes gz-jelly { 0% { scale: 1; } 30% { scale: 1.18 0.86; } 50% { scale: 0.9 1.1; } 70% { scale: 1.05 0.96; } 100% { scale: 1; } }
@keyframes gz-wiggle { 0%, 100% { rotate: 0deg; } 20% { rotate: -9deg; } 40% { rotate: 7deg; } 60% { rotate: -4deg; } 80% { rotate: 2deg; } }
@keyframes gz-shake { 0%, 100% { translate: 0 0; } 20% { translate: -6px 0; } 40% { translate: 5px 0; } 60% { translate: -3px 0; } 80% { translate: 2px 0; } }
@keyframes gz-swing { 0% { opacity: 0; rotate: 14deg; } 35% { opacity: 1; rotate: -8deg; } 60% { rotate: 4deg; } 80% { rotate: -2deg; } 100% { rotate: 0deg; } }
@keyframes gz-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
@keyframes gz-rise { from { opacity: 0; translate: 0 8px; } }
@keyframes gz-bounce-in { 0% { opacity: 0; scale: 0.7; } 55% { opacity: 1; scale: 1.05; } 75% { scale: 0.98; } 100% { scale: 1; } }
@keyframes gz-bounce-in-up { 0% { opacity: 0; scale: 0.7; translate: 0 12px; } 55% { opacity: 1; scale: 1.05; translate: 0 0; } 75% { scale: 0.98; } 100% { scale: 1; } }
@keyframes gz-drop-out { to { opacity: 0; scale: 0.9; } }
@keyframes gz-squish { 0% { scale: 1; } 40% { scale: 1.35 0.8; } 100% { scale: 1; } }
@keyframes gz-squish-2 { 0% { scale: 1; } 40% { scale: 1.35 0.8; } 100% { scale: 1; } }
@keyframes gz-stripes { to { background-position: 0 0, 22.63px 0, 0 0; } }
@keyframes gz-glint { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.18); } }

@keyframes gz-unfold { from { height: 0; opacity: 0; } to { height: var(--radix-accordion-content-height); opacity: 1; } }
@keyframes gz-fold { from { height: var(--radix-accordion-content-height); } to { height: 0; opacity: 0; } }
@keyframes gz-slide-r { from { translate: 110% 0; } }
@keyframes gz-slide-l { from { translate: -110% 0; } }
@keyframes gz-slide-t { from { translate: 0 -110%; } }
@keyframes gz-slide-b { from { translate: 0 110%; } }
@keyframes gz-slide-r-out { to { translate: 110% 0; } }
@keyframes gz-slide-l-out { to { translate: -110% 0; } }
@keyframes gz-slide-t-out { to { translate: 0 -110%; } }
@keyframes gz-slide-b-out { to { translate: 0 110%; } }
@keyframes gz-sheen { from { background-position: 100% 0, 0 0; } to { background-position: -50% 0, 0 0; } }
@keyframes gz-indeterminate { 0% { translate: -110% 0; } 100% { translate: 240% 0; } }
@keyframes gz-pulse-soft { 0%, 100% { scale: 1; } 50% { scale: 0.92; } }
@keyframes gz-status-ring { 0% { scale: 0.85; opacity: 0.75; } 100% { scale: 1.9; opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .gz-button, .gz-card, .gz-switch__thumb, .gz-slider__thumb, .gz-tabs__indicator, .gz-avatar, .gz-progress__fill, .gz-toggle, .gz-select, .gz-menu__item, .gz-slot, .gz-gallery__card, .gz-statbar__fill, .gz-tcard, .gz-tcard__inner, .gz-tcard__glare, .gz-tcard__face, .gz-hand__slot, .gz-map__world, .gz-minimap__world, .gz-minimap__north, .gz-map__pin, .gz-map__panel, .gz-map__controls, .gz-map__scale-wrap { transition-duration: 1ms !important; }
  .gz-map__panel { animation: none !important; }
  .gz-map__player-ring, .gz-map__path { animation: none !important; }
  .gz-tcard__foil { animation: none !important; }
  [class*="gz-"], [class*="gz-"]::before { animation-duration: 1ms !important; animation-iteration-count: 1 !important; }
}

/* Tabs on a phone: icon above label, triggers share the width instead of scrolling. */
@media (max-width: 520px) {
  .gz-tabs__list { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; }
  .gz-tabs__trigger { flex-direction: column; justify-content: center; gap: 2px; min-width: 0; padding: var(--gz-space-1); font-size: var(--gz-font-size-xs); line-height: 1.2; text-align: center; white-space: normal; overflow-wrap: anywhere; }
}
.gz-dialog:focus, .gz-sheet:focus { outline: none; }

@layer components {
  /* App kit. Respond to the host panel, including embedded previews. */
  .gz-app-shell {
    container: gz-app / inline-size;
    inline-size: 100%;
    min-inline-size: 0;
    box-sizing: border-box;
    overflow-wrap: anywhere;
    padding: clamp(var(--gz-space-3), 2vw, var(--gz-space-5));
  }
  .gz-app-shell__bar, .gz-onboarding > div:last-child, .gz-inbox li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--gz-space-3);
  }
  .gz-app-shell__bar > * { min-inline-size: 0; }
  .gz-app-shell__bar { border-bottom: 1px solid var(--gz-outline-soft); padding-bottom: var(--gz-space-4); }
  .gz-app-shell__layout { display: flex; gap: var(--gz-space-4); }
  .gz-app-shell__nav { flex: 0 0 clamp(8rem, 21%, 15rem); }
  .gz-app-shell__body { flex: 1; min-width: 0; }
  .gz-app-shell .gz-app-shell__toggle { display: none; }
  .gz-sidebar, .gz-workspace, .gz-inspector, .gz-onboarding, .gz-onboarding > div:first-child {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--gz-space-4);
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }
  .gz-sidebar { gap: var(--gz-space-3); }
  .gz-sidebar > .gz-button { justify-content: start; white-space: normal; height: auto; min-height: var(--gz-space-10); }
  .gz-inspector, .gz-empty-state {
    padding: var(--gz-space-4);
    background: var(--gz-surface-sunken);
    color: var(--gz-text);
    box-shadow: var(--gz-shadow-well);
    border-radius: var(--gz-radius-md);
  }
  .gz-property-grid { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: var(--gz-space-3); margin: 0; align-items: center; overflow-wrap: anywhere; }
  .gz-property-grid dd { margin: 0; }
  .gz-property-grid dd > * { max-inline-size: 100%; }
  @container gz-app (max-width: 40rem) {
    .gz-app-shell__layout { flex-direction: column; }
    .gz-app-shell__nav { flex: none; }
    .gz-app-shell__nav[data-open="false"] { display: none; }
    .gz-app-shell .gz-app-shell__toggle { display: inline-flex; }
  }
  .gz-split-pane { container: gz-split / inline-size; min-width: 0; width: 100%; }
  .gz-split-pane__row { display: flex; }
  .gz-split-pane__row > div { min-width: 0; flex-basis: 0; overflow-wrap: anywhere; }
  .gz-split-pane__row > .gz-split-pane__handle {
    flex: 0 0 var(--gz-space-8);
    cursor: col-resize;
    touch-action: none;
    user-select: none;
    display: grid;
    place-items: center;
    border-radius: var(--gz-radius-md);
  }
  .gz-split-pane__handle::after { content: ""; width: var(--gz-space-1); height: var(--gz-space-12); background: var(--gz-outline-soft); border-radius: var(--gz-radius-md); }
  .gz-split-pane__handle:focus-visible { outline: 1px solid var(--gz-text); outline-offset: -3px; }
  .gz-split-pane__handle:active::after { background: var(--gz-primary); }
  @media (hover: hover) { .gz-split-pane__handle:hover::after { background: var(--gz-primary); } }
  @container gz-split (max-width: 32rem) {
    .gz-split-pane__row { display: grid; gap: var(--gz-space-4); grid-template-columns: minmax(0, 1fr); }
    .gz-split-pane__row > .gz-split-pane__handle { display: none; }
  }
  .gz-command-palette { max-height: 90dvh; overflow: auto; overflow-wrap: anywhere; }
  .gz-command-palette .gz-dialog__title { padding-inline-end: var(--gz-space-12); }
  .gz-command-palette [role="listbox"] { max-height: 45dvh; overflow: auto; overscroll-behavior: contain; }
  .gz-command-palette [role="option"] { cursor: pointer; display: flex; gap: var(--gz-space-2); align-items: center; border-radius: var(--gz-radius-md); padding: var(--gz-space-3); }
  .gz-command-palette [role="option"][aria-selected="true"] { background: var(--gz-primary); color: var(--gz-primary-text); }
  .gz-dashboard { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); gap: var(--gz-space-5); }
  .gz-dashboard > * { min-width: 0; }
  .gz-metric-card { gap: var(--gz-space-2); padding: var(--gz-space-3); font-size: var(--gz-font-size-sm); overflow-wrap: anywhere; }
  .gz-metric-card > span { align-self: start; height: var(--gz-space-10); }
  .gz-metric-card strong { display: block; font-size: var(--gz-font-size-xl); font-variant-numeric: tabular-nums; }
  .gz-empty-state__art { display: grid; place-items: center; }
  .gz-empty-state__art :is(svg, img) { width: 56px; height: 56px; }
  .gz-empty-state { display: grid; justify-items: center; text-align: center; gap: var(--gz-space-3); overflow-wrap: anywhere; }
  @container gz-app (max-width: 23rem) {
    .gz-dashboard > .gz-metric-card { flex-direction: row; align-items: center; gap: var(--gz-space-4); }
    .gz-dashboard > .gz-metric-card > span { align-self: center; }
  }
  .gz-bar-chart { container: gz-bars / inline-size; }
  .gz-bar-chart, .gz-inbox { margin: 0; overflow-wrap: anywhere; }
  .gz-bar-chart figcaption { font-weight: var(--gz-font-weight-strong); }
  .gz-bar-chart ul, .gz-inbox ul { display: grid; gap: var(--gz-space-2); padding: 0; margin: var(--gz-space-3) 0 0; list-style: none; }
  .gz-bar-chart li { display: grid; gap: var(--gz-space-3); align-items: center; grid-template-columns: minmax(0, 6.5rem) minmax(0, 1fr) minmax(0, 4.5rem); }
  .gz-bar-chart b { text-align: end; font-variant-numeric: tabular-nums; }
  .gz-bar-chart__track { position: relative; height: var(--gz-space-4); background: var(--gz-surface-sunken); border-radius: var(--gz-radius-md); box-shadow: var(--gz-shadow-well); }
  .gz-bar-chart__track i { position: absolute; height: 100%; border-radius: inherit; }
  @container gz-bars (max-width: 20rem) {
    .gz-bar-chart li { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--gz-space-1); }
    .gz-bar-chart__track { grid-area: 2 / 1 / 3 / -1; height: var(--gz-space-3); }
  }
  .gz-inbox li > div { flex: 1; }
  .gz-inbox li > [role="img"] { width: var(--gz-space-3); height: var(--gz-space-3); background: var(--gz-primary); border-radius: 50%; }
}

@layer components {
  /* Scene kit. Keep visual overlays outside pointer and keyboard routing. */
  .gz-scene {
    position: relative;
    isolation: isolate;
    container-type: inline-size;
    width: 100%;
    overflow: hidden;
    border-radius: var(--gz-radius-lg);
    background: var(--gz-page-sky);
  }
  .gz-scene > .gz-parallax, .gz-backdrop, .gz-scene__bleed, .gz-light-rig,
  .gz-atmosphere, .gz-emitter, .gz-scene__hud { position: absolute; inset: 0; }
  .gz-scene > .gz-parallax { height: 100%; aspect-ratio: auto; border-radius: inherit; }
  .gz-scene__bleed > :is(img, svg, video, canvas) { display: block; width: 100%; height: 100%; object-fit: cover; }
  .gz-scene__hud, .gz-light-rig, .gz-atmosphere, .gz-emitter { pointer-events: none; }
  .gz-parallax__layer > :is(.gz-emitter,.gz-atmosphere,.gz-light-rig) { pointer-events: none; }
  .gz-scene__hud > * { pointer-events: auto; }
  .gz-backdrop { background: linear-gradient(var(--gz-page-sky),var(--gz-surface-top)); }
  .gz-light-rig {
    background:
      radial-gradient(ellipse at var(--gz-scene-x) var(--gz-scene-y), var(--gz-scene-glow),transparent 62%),
      linear-gradient(to top,var(--gz-contact),transparent var(--gz-scene-fill));
  }
  .gz-light-rig[data-light="moonlight"] { background-color: color-mix(in srgb, var(--gz-outline) 42%, var(--gz-accent)); mix-blend-mode: multiply; }
  .gz-atmosphere { background: linear-gradient(transparent 10%, var(--gz-surface-top) 55%, transparent 90%); }
  .gz-contact-shadow { display: inline-grid; position: relative; isolation: isolate; }
  .gz-contact-shadow::before { content: ""; position: absolute; inset: 86% 3% -5%; z-index: -1; background: radial-gradient(ellipse,var(--gz-contact),transparent 70%); pointer-events: none; }
  .gz-emitter { color: var(--gz-reward); overflow: hidden; }
  .gz-emitter i { position: absolute; width: clamp(3px, 1cqw, 14px); aspect-ratio: 1; background-color: currentColor; border-radius: 50%; translate: -50% -50%; }
  .gz-emitter[data-kind="fireflies"] i { box-shadow: 0 0 14px var(--gz-reward); background: var(--gz-surface-top); }
  .gz-emitter[data-kind="leaves"] i { aspect-ratio: 1.6; border-radius: 100% 0; }
  .gz-emitter[data-kind="leaves"] i:nth-child(3n) { color: var(--gz-success-bright); }
  .gz-emitter[data-kind="leaves"] i:nth-child(3n+1) { color: var(--gz-primary); }
  .gz-emitter[data-kind="snow"] { color: var(--gz-surface-top); }
  .gz-emitter[data-kind="rain"] { color: var(--gz-accent); }
  .gz-emitter[data-kind="rain"] i { width: clamp(1px, .23cqw, 4px); aspect-ratio: .08; }
  .gz-emitter[data-kind="burst"] i { border-radius: 0; clip-path: polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%); width: clamp(6px, 2cqw, 32px); }
  .gz-scene-transition { display: grid; grid-template-columns: minmax(0,1fr); isolation: isolate; }
  .gz-scene-transition > div { grid-area: 1 / 1; }
}

@layer components {
  .gz-motion-enter { animation: gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out) both; }
  .gz-motion-exit { animation: gz-fade-out var(--gz-motion-exit) ease-in forwards; }
  .gz-motion-stagger > * {
    animation: gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out) both;
    animation-delay: calc(min(var(--gz-index, 0), 8) * var(--gz-motion-stagger));
  }
  [data-motion-profile="game"] :is(.gz-motion-enter,.gz-motion-stagger > *) { animation-name: gz-pop; }
  [data-motion-profile="spatial"] :is(.gz-motion-enter,.gz-motion-stagger > *) { animation-name: gz-fade-in; }
  .gz-bar-chart__track i { transition: width var(--gz-motion-layout) var(--gz-motion-ease-out), left var(--gz-motion-layout) var(--gz-motion-ease-out); }
  .gz-app-shell__nav[data-open="true"] { animation: gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out); }
  :is(.gz-menu,.gz-popover,.gz-dialog,.gz-overlay,.gz-tooltip)[data-state="closed"] { animation-duration:var(--gz-motion-exit); }
  @scope ([data-material="business"],[data-motion-profile="business"]) to ([data-material]:not([data-material="business"])) {
    :is(.gz-motion-enter,.gz-motion-stagger > *,.gz-table__body .gz-table__row,.gz-input[aria-invalid="true"]) {
      animation-name: gz-fade-in;
      animation-duration: var(--gz-motion-enter);
      animation-timing-function: ease-out;
    }
    :is(.gz-dialog,.gz-menu,.gz-popover,.gz-tooltip,.gz-sheet):not([data-state="closed"]):not(.gz-dialog--static) {
      animation: gz-fade-in var(--gz-motion-enter) ease-out;
    }
    :is(.gz-dialog,.gz-menu,.gz-popover,.gz-tooltip,.gz-sheet)[data-state="closed"] {
      animation: gz-fade-out var(--gz-motion-exit) ease-in forwards;
    }
  }
}
:is([data-motion="reduced"],[data-motion="reduced"] *),
:is([data-motion="reduced"],[data-motion="reduced"] *)::before,
:is([data-motion="reduced"],[data-motion="reduced"] *)::after {
  animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important;
  transition-duration: 0ms !important; transition-delay: 0ms !important; scroll-behavior: auto !important;
}
/* No exit at all, not a very short one: Safari can hold a 0.01ms animation at its start, and the closed dialog stays over the page. */
:is([data-motion="reduced"],[data-motion="reduced"] *)[data-state="closed"] { animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  [class*="gz-"][data-state="closed"] { animation: none !important; }
  :is([class*="gz-"],.gz-motion-stagger > *,[data-motion-profile] *), [class*="gz-"]::before, [class*="gz-"]::after {
    animation-delay: 0ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0ms !important; transition-delay: 0ms !important;
  }
}

@layer components {
  :root {
    --gz-game-health:var(--gz-success); --gz-game-mana:var(--gz-info); --gz-game-shield:var(--gz-secondary);
    --gz-game-stamina:var(--gz-reward); --gz-game-cooldown:var(--gz-text-muted); --gz-game-ready:var(--gz-reward); --gz-game-low:var(--gz-danger); --gz-game-damage:var(--gz-danger-ink);
    --gz-game-fire:var(--gz-danger); --gz-game-water:var(--gz-info); --gz-game-buff:var(--gz-success);
    --gz-game-debuff:var(--gz-danger); --gz-game-ally:var(--gz-info); --gz-game-enemy:var(--gz-danger);
    --gz-game-feedback:var(--gz-motion-enter);
    --gz-hud-gap:var(--gz-space-2); --gz-hud-scale:1;
  }
  .gz-gameshell[data-cinematic] > :is(.gz-gameshell__hud,.gz-gameshell__actionbar) { display:none; }
  .gz-gameshell__hud:not([data-docked]) { gap:var(--gz-hud-gap); zoom:var(--gz-hud-scale); max-width:100%; box-sizing:border-box; }
  .gz-gameshell__hud--top-center,.gz-gameshell__hud--bottom-center { left:50%; translate:-50% 0; }
  .gz-gameshell__hud--top-center { top:0; }
  .gz-gameshell__hud--bottom-center { bottom:0; }
  .gz-gameshell__hud--center { left:50%;top:50%;translate:-50% -50%; }
  .gz-gameshell__hud--center-left,.gz-gameshell__hud--center-right { top:50%;translate:0 -50%; }
  .gz-gameshell__hud--center-left { left:0; }
  .gz-gameshell__hud--center-right { right:0; }
  .gz-gameshell[data-game-skin] .gz-gameshell__hud:not([data-docked]) {
    padding:max(10px,var(--gz-safe-top,env(safe-area-inset-top))) max(10px,var(--gz-safe-right,env(safe-area-inset-right))) max(10px,var(--gz-safe-bottom,env(safe-area-inset-bottom))) max(10px,var(--gz-safe-left,env(safe-area-inset-left)));
  }
  [data-game-skin] { --gz-game-edge:var(--gz-outline); --gz-game-radius:18px; --gz-game-shadow:0 4px var(--gz-game-edge); }
  [data-game-skin="fantasy"] { --gz-game-edge:#a6772b;--gz-game-radius:20px 4px;--gz-game-shadow:0 0 0 3px #563520; }
  [data-game-skin="arcade"] { --gz-game-edge:#ad227a;--gz-game-shadow:4px 4px #673ac2;--gz-game-radius:24px; }
  [data-game-skin="sci-fi"] { --gz-game-edge:#0789a4;--gz-game-radius:2px 16px;--gz-game-shadow:0 0 12px #00c8ff80; }
  [data-game-skin="dark"] { --gz-game-edge:#746389;--gz-game-radius:6px;--gz-game-shadow:0 6px 16px #07061999; }
  [data-game-skin="pixel"] { --gz-game-radius:0;--gz-game-shadow:4px 4px var(--gz-outline);font-family:monospace; }
  [data-game-skin="minimal"] { --gz-game-radius:4px;--gz-game-shadow:none;--gz-game-edge:var(--gz-text-muted); }
  [data-game-skin] :is(.gz-card,.gz-button,.gz-game-panel) { border-color:var(--gz-game-edge);border-radius:var(--gz-game-radius); }
  [data-game-skin] :is(.gz-card,.gz-game-panel) { box-shadow:var(--gz-game-shadow, none); }
  .gz-game-actions { display:flex;flex-wrap:wrap;align-items:center;gap:var(--gz-hud-gap); }
  .gz-game-actions button { min-height:44px; }
  .gz-game-title { margin:0;font-size:22px;font-weight:800;line-height:1.2; }
  .gz-game-list { display:grid;align-content:start;gap:8px;min-width:0;margin:0;padding:0;list-style:none; }
  .gz-game-list > li { display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;min-width:0;padding:6px 10px;border-radius:var(--gz-radius-sm);background:var(--gz-surface-sunken);color:var(--gz-text);font-size:14px;overflow-wrap:anywhere; }
  .gz-game-stats { display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;margin:0; }
  .gz-game-stats > div { padding:8px 10px;border-radius:var(--gz-radius-sm);background:var(--gz-surface-sunken);text-align:center; }
  .gz-game-stats dt { color:var(--gz-text-muted);font-size:13px;font-weight:700; }
  .gz-game-stats dd { margin:2px 0 0;font-size:20px;font-weight:800;font-variant-numeric:tabular-nums; }
  /* A floated legend is laid out as a row of the fieldset instead of sitting on its border. */
  .gz-game-fields { display:flex;flex-direction:column;gap:10px;min-width:0;margin:0; }
  .gz-game-fields:not(.gz-card) { padding:0;border:0; }
  .gz-game-fields > legend { float:left;width:100%;padding:0;color:var(--gz-text);font-size:15px;font-weight:800; }
  .gz-game-setting { display:grid;grid-template-columns:minmax(0,1fr) minmax(90px,1.2fr) 3ch;align-items:center;gap:4px 14px;min-height:44px;font-size:14px;font-weight:700; }
  .gz-game-setting > .gz-switch { grid-column:2 / -1;justify-self:end; }
  .gz-game-setting > output { text-align:right;font-variant-numeric:tabular-nums; }
  .gz-game-chat-log > li { justify-content:flex-start; }
  .gz-game-chat { display:flex;align-items:center;gap:8px; }
  .gz-game-chat .gz-input { flex:1;min-width:0; }
  .gz-game-choice { --choice:var(--gz-reward); }
  .gz-game-choice[aria-pressed="true"] { --face:color-mix(in srgb,var(--choice) 35%,var(--gz-surface-top));outline:3px solid var(--choice);outline-offset:3px; }
  .gz-game-choice[aria-pressed="true"]:focus-visible { outline-color:var(--gz-ring); }
  /* A choice with an icon is a card: picture, name, detail and stars. */
  .gz-game-actions[data-cards] { display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:12px; }
  .gz-game-choice[data-card] { flex-direction:column;gap:2px;height:auto;min-width:0;padding:10px 8px 12px;white-space:normal; }
  .gz-game-choice__art { display:grid;place-items:center;width:100%;height:76px;margin-bottom:6px;overflow:hidden;border:2px solid var(--gz-outline);border-radius:var(--gz-radius-sm);background:color-mix(in srgb,var(--choice) 22%,var(--gz-surface-sunken)); }
  .gz-game-choice__art > svg { width:60px;height:60px; }
  .gz-game-choice__art > img { width:100%;height:100%;object-fit:cover; }
  .gz-game-choice[data-card] strong { font-size:15px;font-weight:800; }
  .gz-game-choice[data-card] small { color:var(--gz-text-muted);font-size:13px; }
  .gz-game-stars { display:flex;gap:2px;margin-top:4px;color:var(--gz-text); }
  .gz-game-stars > svg { width:18px;height:18px; }
  .gz-game-stars > svg[data-off] { opacity:.28; }

  .gz-teams { display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));align-items:start;gap:16px; }
  .gz-team { --choice:var(--gz-game-ally);position:relative;min-width:0;border:3px solid var(--gz-outline);border-radius:var(--gz-radius-lg);background:var(--gz-surface-top);color:var(--gz-text);box-shadow:0 4px 0 var(--gz-outline),0 14px 20px -12px var(--gz-contact); }
  .gz-team[data-selected] { outline:4px solid var(--choice);outline-offset:0; }
  .gz-team__head { display:flex;align-items:center;gap:8px;width:100%;min-height:48px;padding:0 14px;border:0;border-bottom:3px solid var(--gz-outline);border-radius:calc(var(--gz-radius-lg) - 3px) calc(var(--gz-radius-lg) - 3px) 0 0;background:linear-gradient(180deg,rgb(255 255 255 / .1),transparent 50%),color-mix(in srgb,var(--choice) 72%,#000);color:#fff;font:inherit;font-weight:800;text-align:left;cursor:pointer; }
  .gz-team__head:disabled { cursor:not-allowed;filter:saturate(.4); }
  .gz-team__head:focus-visible { outline:3px solid var(--gz-ring);outline-offset:3px; }
  .gz-team__head > svg { width:20px;height:20px;flex:none; }
  .gz-team__head > span:last-child { margin-left:auto;font-size:14px;font-variant-numeric:tabular-nums; }
  .gz-team .gz-game-list { padding:12px; }
  .gz-team__seat { display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;border:2px dashed var(--gz-text-muted);border-radius:var(--gz-radius-sm);background:none;color:var(--gz-text-muted);font:inherit;font-size:14px;font-weight:700; }
  button.gz-team__seat { cursor:pointer; }
  @media (hover: hover) { button.gz-team__seat:hover { border-color:var(--gz-outline);background:var(--gz-surface-sunken);color:var(--gz-text); } }
  button.gz-team__seat:focus-visible { outline:3px solid var(--gz-ring);outline-offset:2px; }
  .gz-team__seat > svg { width:18px;height:18px; }
  .gz-game-list > li[data-bare] { padding:0;background:none; }
  .gz-player { display:flex;flex:1;align-items:center;gap:10px;min-width:0;min-height:36px; }
  .gz-player[data-offline] { color:var(--gz-text-muted); }
  .gz-player[data-offline] .gz-player__face { filter:grayscale(1);opacity:.6; }
  .gz-player__face { display:grid;place-items:center;flex:none;width:36px;height:36px;overflow:hidden;border:2px solid var(--gz-outline);border-radius:50%;background:var(--gz-surface-top); }
  .gz-player__face > :is(svg,img) { width:82%;height:82%;object-fit:contain; }
  .gz-player > strong { flex:1;min-width:0;overflow:hidden;font-weight:800;text-overflow:ellipsis;white-space:nowrap; }
  .gz-player__state { font-size:13px; }
  .gz-player__ready { display:grid;place-items:center;flex:none;width:24px;height:24px;border:2px dashed var(--gz-text-muted);border-radius:50%; }
  .gz-player__ready[data-on] { border:2px solid var(--gz-outline);background:var(--gz-success);color:var(--gz-success-text); }
  .gz-friends .gz-player__ready { display:none; }
  .gz-player__ready > svg { width:14px;height:14px; }
  .gz-ping { --bar:var(--gz-success);display:inline-flex;align-items:center;gap:6px;color:var(--gz-text-muted);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap; }
  .gz-ping[data-level="2"] { --bar:var(--gz-reward); }
  .gz-ping[data-level="1"] { --bar:var(--gz-danger); }
  .gz-ping__bars { display:flex;align-items:flex-end;gap:2px;height:14px; }
  .gz-ping__bars > i { width:4px;height:5px;border-radius:1px;background:color-mix(in srgb,var(--gz-text) 22%,transparent); }
  .gz-ping__bars > i:nth-child(2) { height:9px; }
  .gz-ping__bars > i:nth-child(3) { height:14px; }
  .gz-ping__bars > i[data-on] { background:var(--bar); }

  .gz-save { display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;padding:10px;border-radius:var(--gz-radius-md);background:var(--gz-surface-sunken);color:var(--gz-text); }
  .gz-save[data-current] { outline:3px solid var(--gz-reward); }
  .gz-save__thumb { display:grid;place-items:center;flex:none;width:84px;height:60px;box-sizing:border-box;overflow:hidden;border:2px solid var(--gz-outline);border-radius:var(--gz-radius-sm);background:var(--gz-surface-top); }
  .gz-save__thumb > :is(img,svg,picture) { width:100%;height:100%;object-fit:cover; }
  .gz-save[data-empty] .gz-save__thumb { border:2px dashed var(--gz-text-muted);background:none;color:var(--gz-text-muted); }
  .gz-save[data-empty] .gz-save__thumb > svg { width:22px;height:22px; }
  .gz-save__text { display:grid;flex:1 1 130px;min-width:0;line-height:1.3; }
  .gz-save__text strong { font-weight:800; }
  .gz-save__text span { color:var(--gz-text-muted);font-size:13px; }
  .gz-save__actions { display:flex;gap:8px;margin-left:auto; }
  .gz-save__actions button { min-height:44px; }
  .gz-game-setting__name { display:flex;align-items:center;gap:10px;min-width:0; }
  .gz-game-setting__name > svg { width:22px;height:22px;flex:none; }

  /* Season pass: a row of reward tiles over a level line. It scrolls sideways when it does not fit. */
  .gz-pass { --node:30px;position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(104px,1fr);margin:0;padding:6px 0 8px;overflow-x:auto;list-style:none;color:var(--gz-text); }
  .gz-pass:focus-visible { outline:3px solid var(--gz-ring);outline-offset:2px;border-radius:var(--gz-radius-sm); }
  .gz-pass > li { position:relative;display:grid;grid-template-rows:84px var(--node) auto auto;align-content:start;justify-items:center;gap:8px;min-width:0;padding:0 7px;text-align:center; }
  .gz-pass__tile { position:relative;display:grid;place-items:center;width:100%;height:84px;border:3px solid var(--rarity,var(--gz-outline));border-radius:var(--gz-radius-md);background:var(--gz-surface-top); }
  .gz-pass__tile > :is(svg,img) { width:48px;height:48px;object-fit:contain; }
  .gz-pass__tile > .gz-pass__lock { position:absolute;right:6px;top:6px;width:16px;height:16px; }
  .gz-pass > li[data-state="claimed"] .gz-pass__tile { background:var(--gz-surface-sunken); }
  .gz-pass > li[data-state="claimed"] .gz-pass__tile > svg { opacity:.55; }
  .gz-pass > li[data-state="locked"] .gz-pass__tile { background:var(--gz-surface-sunken); }
  .gz-pass > li[data-state="locked"] .gz-pass__tile > :not(.gz-pass__lock) { filter:grayscale(.75);opacity:.6; }
  .gz-pass > li[data-state="ready"] .gz-pass__tile { outline:4px solid var(--gz-reward); }
  .gz-pass__node { position:relative;z-index:1;display:grid;place-items:center;width:var(--node);height:var(--node);border:3px solid var(--gz-outline);border-radius:50%;background:var(--gz-surface-top);font-size:13px;font-weight:800;font-variant-numeric:tabular-nums; }
  .gz-pass__node > svg { width:16px;height:16px; }
  .gz-pass > li[data-state="claimed"] .gz-pass__node { background:var(--gz-success);color:var(--gz-success-text); }
  .gz-pass > li[data-state="ready"] .gz-pass__node { background:var(--gz-reward);color:var(--gz-reward-text); }
  .gz-pass > li:not(:last-child)::after { content:"";position:absolute;left:50%;top:calc(84px + 8px + var(--node) / 2 - 6px);width:100%;height:12px;box-sizing:border-box;border:3px solid var(--gz-outline);border-inline:0;background:linear-gradient(90deg,var(--gz-reward) var(--fill,0%),var(--gz-surface-sunken) 0); }
  .gz-pass__name { font-size:13px;font-weight:700;line-height:1.25;overflow-wrap:anywhere; }
  .gz-pass .gz-button { min-height:44px; }

  .gz-loot > li { position:relative;isolation:isolate;overflow:hidden; }
  .gz-loot > li::before { content:"";position:absolute;z-index:-1;inset:0 auto 0 0;width:var(--chance);background:color-mix(in srgb,var(--rarity,var(--gz-reward)) 32%,transparent); }
  .gz-loot__name { display:flex;align-items:center;gap:8px;min-width:0; }
  .gz-loot__name > :is(svg,img) { width:24px;height:24px; }
  .gz-game-bindings { display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px; }
  .gz-game-bindings .gz-button { justify-content:space-between;gap:6px;min-width:0;padding:0 10px;font-size:var(--gz-font-size-sm); }
  .gz-game-key { display:inline-grid;place-items:center;min-width:24px;padding:2px 7px;border:2px solid var(--gz-outline);border-radius:7px;background:var(--gz-surface-top);color:var(--gz-text);font:800 12px/1.35 var(--gz-font-family);box-shadow:0 2px 0 var(--gz-outline); }
  .gz-dpad { display:grid;grid-template-columns:repeat(3,48px);grid-auto-rows:48px;gap:4px; }
  .gz-dpad .gz-button { padding:0; }
  .gz-joystick { touch-action:none;display:grid;place-items:center;width:112px;height:112px;border-radius:50%;background:var(--gz-surface-sunken);border:2px solid var(--gz-outline);box-shadow:inset 0 4px 10px color-mix(in srgb,var(--gz-outline) 22%,transparent),0 3px 0 var(--gz-outline); }
  .gz-joystick[data-run] { outline: 3px solid var(--gz-reward); outline-offset: 3px; }
  .gz-joystick span { width:36px;height:36px;border-radius:50%;background:var(--gz-primary);border:2px solid var(--gz-outline); }
  .gz-health .gz-statbar__track { background:var(--gz-surface-sunken); }
  .gz-health .gz-statbar__track::before { content:""; position:absolute; inset:0 auto 0 0; width:var(--gz-damage-trail); background:color-mix(in srgb,var(--gz-reward) 45%,var(--gz-surface-top)); transition:width var(--gz-motion-slow) ease-out var(--gz-motion-fast); }
  .gz-health .gz-statbar__fill { position:relative; transition:width var(--gz-motion-fast) ease-out; }
  .gz-health[data-low] { --gz-game-health:var(--gz-game-low); }
  .gz-health .gz-statbar__track::after { content:""; position:absolute; inset:0 auto 0 var(--gz-damage-trail); width:var(--gz-shield); background:repeating-linear-gradient(120deg,var(--gz-game-shield) 0 6px,color-mix(in srgb,var(--gz-game-shield) 45%,var(--gz-surface-top)) 6px 12px); transition:left var(--gz-motion-fast) ease-out,width var(--gz-motion-fast) ease-out; }

  /* Name plates: BossBar with an icon, TargetFrame. The value sits on the bar, in white with an outline. */
  .gz-plate { position:relative;flex-flow:row;align-items:center;gap:12px;min-width:0;padding:10px 16px 12px;--side:var(--gz-game-enemy); }
  .gz-plate[data-side="ally"] { --side:var(--gz-game-ally); }
  .gz-plate[data-portrait] { margin-left:14px;padding-left:0; }
  .gz-plate__face { display:grid;place-items:center;flex:none;width:68px;height:68px;margin:-6px 0 -6px -14px;overflow:hidden;border:3px solid var(--gz-outline);border-radius:50%;background:var(--gz-surface-sunken);box-shadow:inset 0 0 0 4px var(--side),0 3px 0 var(--gz-outline); }
  .gz-plate__face > :is(svg,img) { width:74%;height:74%;object-fit:contain; }
  .gz-plate__level { position:absolute;left:34px;bottom:-6px;min-width:26px;padding:1px 7px;border:2px solid var(--gz-outline);border-radius:99px;background:var(--gz-reward);color:var(--gz-reward-text);font-size:13px;font-weight:800;line-height:1.3;text-align:center; }
  .gz-plate:not([data-portrait]) .gz-plate__level { left:auto;right:14px;top:8px;bottom:auto; }
  .gz-plate__body { display:grid;flex:1;gap:6px;min-width:0; }
  .gz-plate__head { display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0;font-size:16px;line-height:1.25; }
  .gz-plate__head > strong { min-width:0;font-weight:800;overflow-wrap:anywhere; }
  .gz-plate__phases { display:flex;gap:7px;padding-right:3px; }
  .gz-plate__phases > i { width:12px;height:12px;border:2px solid var(--gz-outline);border-radius:2px;background:var(--gz-game-enemy);rotate:45deg; }
  .gz-plate__phases > i[data-state="past"] { background:var(--gz-surface-sunken); }
  .gz-plate__phases > i[data-state="now"] { box-shadow:0 0 0 2px color-mix(in srgb,var(--gz-game-enemy) 45%,transparent); }
  .gz-plate .gz-statbar { position:relative; }
  .gz-plate .gz-statbar__track { height:12px; }
  .gz-plate .gz-health .gz-statbar__track { height:22px; }
  .gz-plate .gz-statbar__head { position:absolute;inset:0;z-index:1;justify-content:center;pointer-events:none; }
  .gz-plate :is(.gz-statbar__label,.gz-statbar__icon,.gz-statbar__value) { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%); }
  .gz-plate .gz-health .gz-statbar__value { position:static;width:auto;height:auto;margin:0;clip-path:none;overflow:visible;color:#fff;font-size:13px;font-weight:800;line-height:1; }
  .gz-plate .gz-statbar__value,.gz-damage,.gz-ability__sweep { -webkit-text-stroke:4px #2a1c12;paint-order:stroke fill; }
  .gz-plate[data-boss] .gz-health .gz-statbar__track::after { left:calc(100% / var(--gz-phases));width:auto;right:0;background:repeating-linear-gradient(90deg,var(--gz-outline) 0 3px,transparent 0 calc(100% / (var(--gz-phases) - 1))); }

  .gz-abilities { --gz-ability-size:60px;display:flex;flex-wrap:wrap;gap:12px 10px; }
  .gz-ability { --face:color-mix(in srgb,var(--gz-ability,var(--gz-secondary)) 38%,var(--gz-surface-top));min-height:56px;font-weight:800; }
  .gz-ability[data-icon] { width:var(--gz-ability-size);height:var(--gz-ability-size);min-height:0;padding:0; }
  .gz-ability__art { display:grid;place-items:center;transition:scale var(--gz-motion-base) var(--gz-motion-ease-bounce); }
  .gz-ability__art > :is(svg,img) { width:calc(var(--gz-ability-size) * .54);height:calc(var(--gz-ability-size) * .54);object-fit:contain; }
  .gz-ability[data-cooling] .gz-ability__art { scale:.82; }
  .gz-ability[data-cooling]:disabled { border-color:var(--gz-outline);background:var(--face);color:var(--gz-text);filter:none; }
  .gz-ability__sweep { position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;border-radius:inherit;background:conic-gradient(transparent calc(360deg - var(--gz-sweep)),rgb(24 14 10 / .66) 0);color:#fff;font-size:24px;font-variant-numeric:tabular-nums;transition:--gz-sweep 250ms linear; }
  .gz-ability [data-text]::before { content:attr(data-text); }
  .gz-ability__key { position:absolute;left:-7px;top:-8px;min-width:22px;padding:0 5px; }
  .gz-ability__pill { position:absolute;right:-7px;bottom:-7px;min-width:24px;padding:1px 6px;border:2px solid var(--gz-outline);border-radius:99px;background:var(--gz-surface-top);color:var(--gz-text);font-size:12px;font-variant-numeric:tabular-nums;line-height:1.35; }

  .gz-damage { display:inline-grid;justify-items:center;color:#fff;font-size:28px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1; }
  .gz-damage[data-heal] { color:#a5f08a; }
  .gz-damage[data-critical] { color:#ffd34d;font-size:40px;rotate:-6deg; }
  .gz-damage > small { color:#fff;font-size:.42em;letter-spacing:.04em; }
  .gz-combat-log > li { justify-content:flex-start;flex-wrap:nowrap; }
  .gz-combat-log__icon { display:grid;flex:none;width:18px;height:18px; }
  .gz-combat-log__icon > * { width:100%;height:100%; }
  .gz-game-fx { display:inline-block; pointer-events:none; }
  @media(prefers-reduced-motion:no-preference) {
    .gz-damage[data-floating] { animation:gz-damage-rise 1100ms var(--gz-motion-ease-out) forwards; }
    .gz-game-fx:not([data-effect="still"]) { animation-name:gz-pop;animation-duration:var(--gz-game-feedback); }
    .gz-game-fx:is([data-effect="hit"],[data-effect="shake"]) { animation-name:gz-shake; }
    .gz-game-fx:is([data-effect="coin"],[data-effect="xp"]) { animation-name:gz-game-flight;animation-duration:var(--gz-motion-accent); }
    .gz-game-fx[data-effect="flash"] { animation-name:gz-glint; color:var(--gz-game-damage); }
    .gz-game-fx[data-effect="rarity"] { animation-name:gz-glint; filter:drop-shadow(0 0 6px var(--gz-rarity-epic)); }
    .gz-game-fx[data-effect="loot"] { animation-name:gz-reward-pop; }
    .gz-game-fx[data-effect="health-loss"] { animation-name:gz-plot-pop; color:var(--gz-game-damage); }
    .gz-game-fx:is([data-effect="critical"],[data-effect="combo"],[data-effect="level"]) { animation-name:gz-bounce-in-up; }
  }
}
@property --gz-sweep { syntax:"<angle>"; inherits:true; initial-value:0deg; }
@keyframes gz-damage-rise { 0% { scale:.4;opacity:0; } 14% { scale:1.25;opacity:1; } 28% { scale:1;translate:0 -6px; } 70% { opacity:1;translate:0 -30px; } 100% { opacity:0;translate:0 -44px; } }
@keyframes gz-game-flight { to { translate:var(--gz-game-flight-x,24px) var(--gz-game-flight-y,-32px);opacity:0; } }
@layer components {
  .gz-game-demo { container:game-demo / inline-size; display:grid; gap:16px;grid-template-columns:minmax(0,1fr);padding:12px;background:var(--gz-page);color:var(--gz-text);border-radius:18px; }
  .gz-game-demo:fullscreen { overflow:auto;align-content:center; }
  .gz-game-demo .gz-gameshell { height:var(--gz-preview-height,360px);border-radius:16px;container-type:inline-size; }
  .gz-game-demo .gz-game-scene { display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;padding:12px;box-sizing:border-box;
    background:linear-gradient(160deg,var(--gz-surface),var(--gz-surface-sunken)); }
  .gz-game-scene strong { font-size:clamp(20px,5cqw,34px); }
  .gz-game-demo .gz-statbar { min-width:140px; }
  .gz-game-panel { padding:8px;background:var(--gz-surface);border:2px solid var(--gz-outline);user-select:none; }
  .gz-game-demo .gz-game-actions { justify-content:center; }
  @container game-demo (max-width: 600px) {
    .gz-game-demo > .gz-game-actions { justify-content:flex-start; column-gap:12px; row-gap:16px; }
  }
  .gz-game-demo .gz-game-actions .gz-button { white-space:normal; overflow-wrap:anywhere; }
  .gz-game-demo .gz-gameshell[data-game-skin="dark"] .gz-game-scene { background:#201d34;color:#fff; }
  .gz-game-demo .gz-gameshell[data-game-skin="sci-fi"] .gz-game-scene { background:repeating-linear-gradient(0deg,#103043 0 22px,#164a58 22px 23px);color:#ebffff; }
}

@media (forced-colors: active) {
  .gz-button, .gz-input, .gz-select, .gz-badge {
    border: 1px solid ButtonText !important;
    box-shadow: none !important;
    color: ButtonText !important;
    background: ButtonFace !important;
  }
  .gz-site-header__link[aria-current] { border-color: Highlight !important; }
  .gz-button:is(:disabled, [aria-disabled="true"]) {
    color: GrayText !important;
    border-color: GrayText !important;
  }
  .gz-times__slot[aria-checked="true"] { outline: 2px solid Highlight !important; outline-offset: 2px; }
  .gz-swatch > i { forced-color-adjust: none; } /* the colour is the content */
  .gz-button[data-pending="true"]:has(> .gz-spinner) { forced-color-adjust: none; color: transparent !important; }
  .gz-button[data-pending="true"] > .gz-spinner { color: GrayText; }
  .gz-button[aria-pressed="true"], .gz-button:focus-visible, .gz-input:focus-visible {
    outline: 2px solid Highlight !important;
    outline-offset: 2px;
  }
  .gz-board__drop { background: Highlight; }
  .gz-board__column[data-over] { outline-color: Highlight; }
  .gz-carousel__dot::before { border-color: CanvasText; }
  .gz-carousel__dot[aria-current]::before { background: Highlight; }
  .gz-radial__item[data-highlighted] { outline: 2px solid Highlight !important; }
  .gz-craft__ready, .gz-perks__level, .gz-shop__badge, .gz-shop__discount,
  .gz-shop__deal > span, .gz-shop__bonus, .gz-ranks__you, .gz-calendar__day[data-outside] {
    color: CanvasText !important;
    background: Canvas !important;
  }
}

/* ==========================================================================
   Goozz UI: Liquid Glass material, after Apple's guidance:
   - Glass is a functional layer that floats over content: buttons, toggles,
     tabs, thumbs, menus, popovers, dialogs, sheets and toasts. Panels (cards,
     gauges, alerts, tables, calendar) and fields are regular glass too.
   - Controls use "clear" glass: almost no tint, light blur, a bright thin rim,
     a soft floating shadow and capsule shapes. Prominent actions (primary,
     success, destructive, reward) are tinted glass.
   - Boards use "regular" glass: stronger blur and luminosity so text reads.
   - prefers-reduced-transparency and prefers-contrast: more fill, less blur.
   Turn on with data-material="glass" on <html> or a section;
   data-material="plastic" switches a nested area back.
   ========================================================================== */

@layer components {
  [data-material="glass"] {
    /* The numbers behind Liquid Glass live in tokens.json (base.glass) so Goozz Spatial paints the same ones. */
    --gz-glass-fill: light-dark(rgb(255 255 255 / var(--gz-glass-fill-alpha)), rgb(12 10 20 / var(--gz-glass-fill-alpha-dark))); /* dark palettes dim instead (Apple: dimming layer) */
    --gz-glass-fill-hover: light-dark(rgb(255 255 255 / var(--gz-glass-fill-hover-alpha)), rgb(255 255 255 / var(--gz-glass-fill-hover-alpha-dark)));
    --gz-glass-control-filter: blur(3px) saturate(1.8) brightness(1.06);
    --gz-glass-board-filter: blur(22px) saturate(1.8) brightness(1.04);
    --gz-glass-sheen: linear-gradient(180deg, rgb(255 255 255 / var(--gz-glass-sheen-alpha)), rgb(255 255 255 / 0) var(--gz-glass-sheen-fade));
    --gz-glass-rim:
      inset 0 1px 0 rgb(255 255 255 / 0.85),
      inset 0 -1px 0 rgb(255 255 255 / 0.3),
      inset 1px 0 0 rgb(255 255 255 / 0.35),
      inset -1px 0 0 rgb(255 255 255 / 0.35),
      0 0 0 1px color-mix(in srgb, var(--gz-outline) 18%, transparent);
    --gz-glass-float: 0 8px 22px -8px rgb(0 0 0 / 0.28), 0 2px 5px rgb(0 0 0 / 0.08);
  }

  @scope ([data-material="glass"]) to ([data-material]:not([data-material="glass"])) {
    /* ---------- Controls: clear glass capsules ---------- */
    .gz-button:where(:not(.gz-button--ghost, :is(:disabled, [aria-disabled="true"]):not([data-pending="true"]))) {
      --face-glass: var(--gz-glass-fill);
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: var(--gz-glass-sheen), var(--face-glass);
      color: var(--gz-text);
      text-shadow: none;
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
      transition:
        scale var(--gz-motion-base) var(--gz-motion-ease-bounce),
        translate var(--gz-motion-base) var(--gz-motion-ease-bounce),
        box-shadow var(--gz-motion-fast) ease-out,
        filter var(--gz-motion-fast) ease-out;
    }
    .gz-button::before { display: none; }
    /* disabled: the same capsule, sunk into the surface: no variant tint, no sheen, muted text and only glass's own rim */
    .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"]):not(.gz-button--ghost) {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: color-mix(in srgb, var(--gz-surface-sunken) 62%, transparent);
      color: var(--gz-text-muted);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim);
    }
    /* prominent actions are tinted glass; light text gets a deeper tint so it stays AA */
    .gz-button--primary, .gz-button--success, .gz-button--destructive {
      --face-glass: color-mix(in srgb, color-mix(in srgb, var(--face) var(--gz-glass-deepen), var(--gz-text)) var(--gz-glass-tint), transparent);
      color: var(--fg);
    }
    .gz-button--reward, .gz-button--secondary {
      --face-glass: color-mix(in srgb, var(--face) var(--gz-glass-tint-soft), transparent);
      color: var(--fg);
    }
    /* over a photo or a 3D picture there is no light page behind the glass, so the tint carries the text */
    [data-on-picture] :is(.gz-button--reward, .gz-button--secondary) { --face-glass: color-mix(in srgb, var(--face) 86%, transparent); }
    /* liquid feel: hover brightens, press swells like a drop instead of sinking */
    /* box-shadow is restated: the plastic hover draws a wall and an outline under the face, which glass has none of */
    .gz-button[data-force="hover"] { translate: 0 0; filter: brightness(var(--gz-glass-hover-brightness)) saturate(var(--gz-glass-hover-saturate)); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    @media (hover: hover) { .gz-button:hover:not(:disabled) { translate: 0 0; filter: brightness(var(--gz-glass-hover-brightness)) saturate(var(--gz-glass-hover-saturate)); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); } }
    @media (hover: hover) { .gz-button:hover:not(:disabled, .gz-button--primary, .gz-button--success, .gz-button--destructive, .gz-button--reward, .gz-button--secondary, .gz-button--ghost) { --face-glass: var(--gz-glass-fill-hover); } }
    .gz-button:active:not(:disabled), .gz-button[data-force="active"] {
      translate: 0 0;
      scale: var(--gz-glass-press-scale);
      filter: brightness(var(--gz-glass-press-brightness)) saturate(var(--gz-glass-press-saturate));
      box-shadow: var(--gz-glass-rim), 0 12px 28px -8px rgb(0 0 0 / 0.3), 0 2px 5px rgb(0 0 0 / 0.08);
    }
    @media (hover: hover) { .gz-button--ghost:hover:not(:disabled) { background: var(--gz-glass-fill); box-shadow: var(--gz-glass-rim); border-radius: var(--gz-radius-full); } }

    /* tabs and toggles: the active pill is glass floating in the track */
    .gz-tabs__indicator, .gz-toggle[data-state="on"] {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: var(--gz-glass-sheen), var(--gz-glass-fill-hover);
      color: var(--gz-text);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), 0 4px 12px -4px rgb(0 0 0 / 0.25);
      translate: 0 0;
    }
    /* the track is a glass capsule too (a segmented control) */
    .gz-tabs__list, .gz-toggle-group {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: color-mix(in srgb, var(--gz-surface-sunken) var(--gz-glass-track), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.1);
    }
    .gz-toggle { border-radius: var(--gz-radius-full); }

    /* thumbs: clear glass marbles that bend the track behind them */
    .gz-switch__thumb, .gz-slider__thumb {
      border-width: 0;
      background: radial-gradient(circle at 35% 28%, rgb(255 255 255 / 0.9) 0 14%, rgb(255 255 255 / 0) 42%), var(--gz-glass-fill-hover);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), 0 4px 10px -2px rgb(0 0 0 / 0.3);
    }

    /* ---------- Boards: regular glass ---------- */
    .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-toast {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--tone, var(--gz-surface)) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 24px 48px -16px rgb(0 0 0 / 0.35), 0 4px 10px rgb(0 0 0 / 0.08);
    }
    .gz-menu__item[data-highlighted] { border-width: 0; border-radius: var(--gz-radius-full); color: var(--gz-text); box-shadow: none; } /* the fill is the plain rule's ink tint: white on a pale frosted board cannot be seen */
    .gz-menu__item--danger[data-highlighted] { color: var(--gz-danger); }
    .gz-overlay { background: color-mix(in srgb, var(--gz-overlay) 70%, transparent); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
    .gz-tooltip { border-width: 0; border-radius: var(--gz-radius-full); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-popover__arrow, .gz-tooltip__arrow { opacity: 0; }

    /* ---------- Panels: cards, alerts, accordions, tables, calendar (regular glass) ---------- */
    .gz-card, .gz-gauge, .gz-alert, .gz-accordion__item, .gz-table-wrap, .gz-dt__board, .gz-calendar {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--tone, var(--gz-surface)) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3), 0 2px 6px rgb(0 0 0 / 0.06);
    }
    .gz-card { border-radius: calc(var(--gz-radius-lg) + var(--gz-glass-board-radius-extra)); }
    /* the panel rule drops border and shadow, which carried the gauge's two states */
    .gz-gauge[data-error="true"] { box-shadow: var(--gz-glass-rim), 0 0 0 2px var(--gz-danger); }
    .gz-gauge[data-selected="true"] { box-shadow: var(--gz-glass-rim), 0 0 0 4px var(--gz-ring); }
    @media (hover: hover) { .gz-card--interactive:hover { translate: 0 -2px; filter: brightness(1.03); box-shadow: var(--gz-glass-rim), 0 22px 40px -16px rgb(0 0 0 / 0.32), 0 3px 8px rgb(0 0 0 / 0.07); } }
    .gz-card--interactive:active { translate: 0 0; scale: 1.015; }
    .gz-accordion__trigger { background: transparent; }
    @media (hover: hover) { .gz-accordion__trigger:hover { background: transparent; } }
    @media (hover: hover) { .gz-accordion__trigger:hover { background: var(--gz-glass-fill); } }
    .gz-table__header, .gz-table__head { background: transparent; }
    .gz-table__head { border-bottom-color: color-mix(in srgb, var(--gz-outline) 25%, transparent); }
    .gz-table__footer { background: var(--gz-glass-fill); box-shadow: inset 0 1px 0 color-mix(in srgb, var(--gz-outline) 20%, transparent); }
    .gz-separator { background: color-mix(in srgb, var(--gz-outline) 18%, transparent); box-shadow: 0 1px 0 rgb(255 255 255 / 0.45); }

    /* ---------- Fields: inputs, selects, search, facets ---------- */
    .gz-input:where(:not(:disabled)), .gz-menu__search, .gz-dt__facet {
      border-color: transparent;
      background: color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.08);
    }
    /* disabled: the same glass well, faded (not plastic's dashed sunken box, which read as a dark hole on dark palettes) */
    .gz-input:disabled {
      border-style: solid;
      border-color: transparent;
      background: color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim);
      opacity: 0.6;
    }
    .gz-dropzone { border-width: 2px; }
    .gz-input:where(:focus-visible, [data-force="focus"]), .gz-menu__search:focus-within { border-color: var(--gz-text); background: color-mix(in srgb, var(--gz-surface-top) 88%, transparent); }
    .gz-select {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
      translate: 0 0;
    }
    .gz-menu__search-wrap { background: transparent; }

    /* ---------- Choice controls: checkbox, radio, radio cards, switch, slider ---------- */
    .gz-checkbox, .gz-radio {
      border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent);
      background: var(--gz-glass-sheen), var(--gz-glass-fill);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25);
    }
    .gz-checkbox[data-state="checked"] { border-color: transparent; background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--gz-success) var(--gz-glass-deepen), var(--gz-text)) var(--gz-glass-tint), transparent); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); }
    .gz-radio__dot { box-shadow: var(--gz-glass-rim), 0 2px 4px rgb(0 0 0 / 0.25); }
    .gz-radio-card {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-radio-card:has([data-state="checked"]) { box-shadow: var(--gz-glass-rim), 0 0 0 3px color-mix(in srgb, var(--gz-reward) 70%, transparent), var(--gz-glass-float); }
    .gz-switch, .gz-slider__track, .gz-progress { border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.12); }
    .gz-switch[data-state="checked"] { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-success) 80%, transparent); }
    .gz-slider__range, .gz-progress__fill { box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.6); }

    /* ---------- Small pieces: badges, avatars, toggles, skeletons, calendar days ---------- */
    .gz-badge:where(:not(.gz-badge--outline)) {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--face) var(--gz-glass-tint-soft), transparent);
      color: var(--fg);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25);
    }
    .gz-badge--primary, .gz-badge--success, .gz-badge--info, .gz-badge--destructive {
      background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--face) var(--gz-glass-deepen), var(--gz-text)) var(--gz-glass-tint), transparent);
    }
    .gz-badge--info { --gz-glass-tint: var(--gz-glass-tint-info); } /* the info hue needs more colour to keep AA */
    .gz-badge--outline { border-width: 0; border-radius: var(--gz-radius-full); background: var(--gz-glass-fill); box-shadow: var(--gz-glass-rim); }
    .gz-avatar { border-color: rgb(255 255 255 / 0.7); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-toggle { border-width: 0; background: transparent; box-shadow: none; }
    @media (hover: hover) { .gz-toggle:hover:not([data-state="on"]) { background: var(--gz-glass-fill); } }
    .gz-skeleton { background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / 0.45) 50%, transparent 70%) 0 0 / 300% 100%, var(--gz-glass-fill); box-shadow: var(--gz-glass-rim); }
    .gz-calendar__nav { border-width: 0; border-radius: var(--gz-radius-full); background: var(--gz-glass-sheen), var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); margin-bottom: 0; }
    @media (hover: hover) { .gz-calendar__day:hover:not(:disabled) { border-color: transparent; border-radius: var(--gz-radius-full); background: var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim); translate: 0 0; } }
    .gz-calendar__day[data-selected] { border-width: 0; border-radius: var(--gz-radius-full); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 62%, transparent); box-shadow: var(--gz-glass-rim), 0 4px 10px -3px color-mix(in srgb, var(--gz-reward) 60%, transparent); translate: 0 0; }
    .gz-calendar__day[data-today] { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); box-shadow: none; }
    .gz-calendar__cell[data-in-range], .gz-calendar__cell[data-range-start], .gz-calendar__cell[data-range-end] { background: color-mix(in srgb, var(--gz-reward) 22%, transparent); }
    @media (hover: hover) { .gz-breadcrumb__link:hover { background: var(--gz-glass-fill); border-radius: var(--gz-radius-full); } }
    .gz-dt__select-bar { background: color-mix(in srgb, var(--gz-reward) 24%, transparent); }

    /* ---------- Site header: regular glass only when it floats over the page ---------- */
    .gz-site-header[data-sticky] {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }

    /* ---------- Chat ---------- */
    .gz-message__bubble {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim);
    }
    [data-from="me"] > * > .gz-message__bubble { border-color: color-mix(in srgb, var(--gz-primary) 65%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-primary) 16%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); }
    [data-from="assistant"] > * > .gz-message__bubble { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent); }

    .gz-board__column { border-color: color-mix(in srgb, var(--gz-outline) 40%, transparent); background: color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent); box-shadow: var(--gz-glass-rim); }
    .gz-timeline__marker { border-color: color-mix(in srgb, var(--gz-outline) 55%, transparent); box-shadow: var(--gz-glass-rim); }

    /* ---------- Game components ---------- */
    .gz-inventory, .gz-character, .gz-gallery, .gz-iteminfo:not([data-variant="compact"]) {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3), 0 2px 6px rgb(0 0 0 / 0.06);
    }
    .gz-iteminfo { box-shadow: var(--gz-glass-rim), inset 0 4px 0 color-mix(in srgb, var(--rarity, transparent) 60%, transparent), 0 18px 36px -16px rgb(0 0 0 / 0.3); }
    .gz-iteminfo[data-variant="compact"] { border-width: 0; background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent); -webkit-backdrop-filter: var(--gz-glass-board-filter); backdrop-filter: var(--gz-glass-board-filter); }
    .gz-slot {
      border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 55%, transparent);
      border-radius: calc(var(--gz-radius-md) + 4px);
      background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--rarity, transparent) 26%, transparent), transparent 70%), var(--gz-glass-fill);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.08);
    }
    .gz-slot[data-selected] { border-color: var(--gz-reward); box-shadow: var(--gz-glass-rim), 0 0 0 3px color-mix(in srgb, var(--gz-reward) 55%, transparent), var(--gz-glass-float); }
    .gz-photos__thumb { border: var(--gz-border-thin) solid color-mix(in srgb, var(--gz-outline) 30%, transparent); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-gallery__card:where(:not([data-locked])) {
      border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 50%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-surface)) 12%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-inventory__tabs { border-radius: var(--gz-radius-full); background: color-mix(in srgb, var(--gz-surface-sunken) var(--gz-glass-track), transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.1); }
    .gz-inventory__tab[aria-selected="true"], .gz-inventory__sort { border-color: transparent; border-radius: var(--gz-radius-full); background: var(--gz-glass-sheen), var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); }
    .gz-statbar__track { border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 46%, transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.12); }
    .gz-character__portrait { border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 60%, transparent); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-character__attr, .gz-iteminfo__stats, .gz-inventory__cap { background: color-mix(in srgb, var(--gz-surface-sunken) 50%, transparent); box-shadow: var(--gz-glass-rim); }

    /* ---------- Item cards: a glass frame with a rarity rim, frosted panels ---------- */
    .gz-tcard__front {
      border-color: color-mix(in srgb, var(--rarity, var(--gz-outline)) 55%, transparent);
      background:
        var(--gz-glass-sheen),
        linear-gradient(160deg, color-mix(in srgb, var(--element) 42%, transparent), color-mix(in srgb, var(--element) 22%, transparent)),
        color-mix(in srgb, var(--gz-surface) 62%, transparent);
      /* no backdrop-filter on the faces: it flattens the 3D flip in every engine and the back would show */
      box-shadow: var(--gz-glass-rim), inset 0 0 0 1.2cqw color-mix(in srgb, var(--rarity, transparent) 45%, transparent), 0 6cqw 12cqw -5cqw rgb(0 0 0 / 0.35);
    }
    .gz-tcard__head, .gz-tcard__body, .gz-tcard__type {
      border-color: color-mix(in srgb, var(--gz-outline) 22%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      box-shadow: var(--gz-glass-rim);
    }
    .gz-tcard__art { border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent); box-shadow: var(--gz-glass-rim), inset 0 -1.6cqw 0 color-mix(in srgb, var(--element) 20%, transparent); }
    .gz-tcard__element, .gz-tcard__cost, .gz-tcard__badge { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-tcard__back { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-primary) var(--gz-glass-tint), transparent); box-shadow: var(--gz-glass-rim), 0 6cqw 12cqw -5cqw rgb(0 0 0 / 0.35); }
    .gz-tcard[data-unowned] .gz-tcard__front { border-color: color-mix(in srgb, var(--gz-outline) 40%, transparent); background: var(--gz-glass-fill); box-shadow: var(--gz-glass-rim); }
    .gz-tcard[data-selected] .gz-tcard__front { box-shadow: var(--gz-glass-rim), 0 0 0 1.6cqw color-mix(in srgb, var(--gz-reward) 70%, transparent), 0 6cqw 12cqw -5cqw rgb(0 0 0 / 0.35); }

    /* ---------- Radial menu and carousel dots: each floats on its own ---------- */
    .gz-radial__item {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-radial__item[data-highlighted] { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-secondary) 85%, transparent); }
    .gz-carousel__dot::before { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); box-shadow: var(--gz-glass-rim); }

    /* ---------- Game map: the sheet is content; the Index and the place sheet float over it as glass ---------- */
    .gz-map { box-shadow: 0 18px 36px -16px rgb(0 0 0 / 0.4); }
    .gz-map__panel {
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
    }
    .gz-map__panel-close { border-color: transparent; box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-map__panel-icon, .gz-map__results-icon { border-color: color-mix(in srgb, var(--gz-outline) 40%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-minimap__view { box-shadow: 0 14px 26px -10px rgb(0 0 0 / 0.4); }
    .gz-minimap__zoom button {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }

    /* ---------- Economy: wallet chips float as glass; shop cards and the purchase panels are frosted ---------- */
    .gz-currency:where(:not([data-alert])) {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-shop__item:where(:not([data-sold-out], [data-disabled])) {
      border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 50%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-surface)) 10%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-shop__item:is([data-sold-out], [data-disabled]) { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 70%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-shop__tabs { border-radius: var(--gz-radius-full); background: color-mix(in srgb, var(--gz-surface-sunken) var(--gz-glass-track), transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.1); }
    .gz-shop__tab[aria-selected="true"] { border-color: transparent; border-radius: var(--gz-radius-full); background: var(--gz-glass-sheen), var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); }
    .gz-shop__state, .gz-shop__ribbon, .gz-shop__badge { box-shadow: var(--gz-glass-rim); }
    .gz-purchase__item, .gz-purchase__total {
      border-color: color-mix(in srgb, var(--rarity, var(--gz-outline)) 40%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      box-shadow: var(--gz-glass-rim);
    }
    .gz-purchase__need { border-color: color-mix(in srgb, var(--gz-danger) 55%, transparent); background: color-mix(in srgb, var(--gz-danger) 14%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); box-shadow: var(--gz-glass-rim); }

    /* ---------- Progression: perk cards are glass tiles with a rarity rim; buffs are little glass lenses ---------- */
    .gz-perks__card:where(:not([data-locked])) {
      border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 55%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-surface)) 12%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-perks__card[data-selected] { box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--gz-reward) 75%, transparent), 0 16px 30px -12px rgb(0 0 0 / 0.35); }
    .gz-perks__card[data-locked] { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 70%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-buffs__buff {
      border-color: color-mix(in srgb, var(--tone, var(--gz-outline)) 45%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-buffs__buff[data-kind="debuff"] { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-danger) 22%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); }
    /* skill tree: glass nodes and panel over the tree */
    .gz-skill__stage {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: color-mix(in srgb, var(--gz-surface-sunken) var(--gz-glass-track), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3);
    }
    .gz-skill__node[data-state="locked"] .gz-skill__face, .gz-skill__node[data-state="available"] .gz-skill__face {
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
    }
    /* available keeps its ring and glow (it says "you can take this"); the plastic outline under the face is dropped */
    .gz-skill__node[data-state="available"] .gz-skill__face { box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--sk) 38%, transparent); }
    .gz-skill__node[data-state="available"][data-learnable] .gz-skill__face { box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--sk) 55%, transparent), 0 0 18px 4px color-mix(in srgb, var(--sk) 55%, transparent); }
    /* nearly solid: the prerequisite lines run to the centre of every node */
    .gz-skill__node:is([data-state="learned"], [data-state="maxed"]) .gz-skill__face { background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--sk) var(--gz-glass-tint-soft), var(--gz-surface-top)) 92%, transparent); }
    /* a plate behind the name shows as a box on the translucent stage; a halo keeps it readable over the lines */
    .gz-skill__name { background: none; text-shadow: 0 0 2px var(--gz-surface-sunken), 0 0 5px var(--gz-surface-sunken), 0 0 8px var(--gz-surface-sunken); }
    .gz-skill__node[data-state="learned"] .gz-skill__face { box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-skill__node[data-state="maxed"] .gz-skill__face { box-shadow: var(--gz-glass-rim), 0 0 0 3px var(--gz-reward), 0 0 0 5.5px color-mix(in srgb, var(--gz-outline) 45%, transparent), var(--gz-glass-float); }
    .gz-skill__legend.gz-skill__legend li { border-color: transparent; background: var(--gz-glass-sheen), var(--gz-glass-fill); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); }
    .gz-skill__points { border-color: transparent; background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) var(--gz-glass-tint-soft), transparent); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-skill__points[data-empty] { background: color-mix(in srgb, var(--gz-surface-sunken) 62%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-skill__zoom {
      border-width: 0;
      border-radius: var(--gz-radius-full);
      background: var(--gz-glass-sheen), var(--gz-glass-fill-hover);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-skill__panel, .gz-skill__sheet {
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
    }

    /* ---------- Game Flow teams: a glass board under a tinted glass banner ---------- */
    .gz-team {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    /* deepened toward black, as Plastic does: the label is white in every palette */
    .gz-team__head { border-bottom-width: 0; background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--choice) var(--gz-glass-deepen), #000) var(--gz-glass-tint), transparent); }
    .gz-team__seat { background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); }

    /* ---------- Season Pass: glass tiles with the rarity rim, control-glass nodes ---------- */
    .gz-pass__tile {
      border-color: color-mix(in srgb, var(--rarity, var(--gz-outline)) 70%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-surface)) 12%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-pass > li:is([data-state="claimed"], [data-state="locked"]) .gz-pass__tile { background: color-mix(in srgb, var(--gz-surface-sunken) 65%, transparent); box-shadow: var(--gz-glass-rim); }
    /* nearly solid: the progress rail runs behind the node */
    .gz-pass__node { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) 92%, transparent); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.3); }

    /* ---------- Crafting (v0.7) ---------- */
    .gz-craft__bench:where(:not([data-empty])), .gz-craft__job {
      border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-craft__recipe:where(:not([data-state="locked"])) {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-craft__recipe[aria-selected="true"] { border-color: color-mix(in srgb, var(--gz-primary) 70%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-primary) 18%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); box-shadow: var(--gz-glass-rim), 0 0 0 3px color-mix(in srgb, var(--gz-primary) 55%, transparent), var(--gz-glass-float); }
    .gz-craft__recipe[data-state="locked"] { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 70%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-craft__tabs, .gz-ranks__tabs { border-radius: var(--gz-radius-full); background: color-mix(in srgb, var(--gz-surface-sunken) var(--gz-glass-track), transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.1); }
    .gz-craft__tab[aria-selected="true"], .gz-ranks__tab[aria-selected="true"] { border-color: transparent; border-radius: var(--gz-radius-full); background: var(--gz-glass-sheen), var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.25); }
    .gz-craft__tab, .gz-ranks__tab { border-radius: var(--gz-radius-full); }
    .gz-craft__ready, .gz-craft__time { box-shadow: var(--gz-glass-rim); }
    .gz-craft__job-bar { border-color: transparent; box-shadow: var(--gz-glass-rim), inset 0 2px 5px rgb(0 0 0 / 0.15); }

    /* ---------- Order Board (v0.7) ---------- */
    .gz-orders__note:where(:not([data-status="delivered"], [data-status="expired"])) {
      border-color: color-mix(in srgb, var(--gz-reward) 55%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 12%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-orders__note[data-ready]:where(:not([data-status="delivered"], [data-status="expired"])) { border-color: color-mix(in srgb, var(--gz-success) 65%, transparent); }
    .gz-orders__note:is([data-status="delivered"], [data-status="expired"]) { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 70%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-orders__pin { box-shadow: var(--gz-glass-rim), 0 3px 6px rgb(0 0 0 / 0.3); }
    .gz-orders__portrait { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-orders__refresh { border-color: transparent; background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent); -webkit-backdrop-filter: var(--gz-glass-control-filter); backdrop-filter: var(--gz-glass-control-filter); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-orders__stamp > span { border-color: color-mix(in srgb, var(--gz-success) 80%, transparent); background: color-mix(in srgb, var(--gz-surface-top) 75%, transparent); -webkit-backdrop-filter: var(--gz-glass-control-filter); backdrop-filter: var(--gz-glass-control-filter); box-shadow: var(--gz-glass-rim); }
    .gz-orders__stamp[data-status="expired"] > span { border-color: color-mix(in srgb, var(--gz-danger) 80%, transparent); }

    /* ---------- Leaderboard (v0.7) ---------- */
    .gz-ranks__step {
      border-color: color-mix(in srgb, var(--medal) 60%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--medal) 22%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-ranks__spot[data-mine] .gz-ranks__step { box-shadow: var(--gz-glass-rim), 0 0 0 3px color-mix(in srgb, var(--gz-primary) 75%, transparent), var(--gz-glass-float); }
    .gz-ranks__crown { border-color: color-mix(in srgb, var(--gz-outline) 40%, transparent); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-ranks__avatar { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-ranks__row, .gz-ranks__skeleton {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim);
    }
    .gz-ranks__row[data-mine] { border-color: color-mix(in srgb, var(--gz-primary) 65%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-primary) 16%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); }
    .gz-ranks__pin .gz-ranks__row { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-primary) 16%, color-mix(in srgb, var(--gz-surface-top) 94%, transparent)); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-ranks__you { border-color: transparent; box-shadow: var(--gz-glass-rim); }

    /* ---------- Dialogue Box (v0.7) ---------- */
    .gz-dialogue {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--speaker) 8%, var(--gz-surface)) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 24px 48px -16px rgb(0 0 0 / 0.35), 0 4px 10px rgb(0 0 0 / 0.08);
    }
    .gz-dialogue__portrait {
      border-width: 0; border-radius: var(--gz-radius-lg);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--speaker) 30%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), 0 0 0 3px color-mix(in srgb, var(--speaker) 45%, transparent), var(--gz-glass-float);
    }
    .gz-dialogue__name {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, color-mix(in srgb, var(--speaker) 45%, var(--gz-surface-top)) var(--gz-glass-tint), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-dialogue__choice {
      border-width: 0; border-radius: var(--gz-radius-full); translate: 0 0;
      background: var(--gz-glass-sheen), var(--gz-glass-fill);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    @media (hover: hover) { .gz-dialogue__choice:hover:not([aria-disabled]) { translate: 0 0; background: var(--gz-glass-sheen), var(--gz-glass-fill-hover); filter: brightness(1.06) saturate(1.1); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); } }
    .gz-dialogue__choice:active:not([aria-disabled]) { translate: 0 0; scale: 1.02; box-shadow: var(--gz-glass-rim), 0 12px 28px -8px rgb(0 0 0 / 0.3); }
    .gz-dialogue__choice[aria-disabled] { background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-dialogue__key { border-width: 0; background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 82%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-dialogue__next { color: var(--gz-text); filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.25)); }

    /* ---------- Reward Reveal (v0.7) ---------- */
    .gz-reward__overlay { background: radial-gradient(60% 50% at 50% 38%, color-mix(in srgb, var(--gz-reward) 34%, transparent), transparent 70%), color-mix(in srgb, var(--gz-overlay) 70%, transparent); -webkit-backdrop-filter: blur(10px) saturate(1.3); backdrop-filter: blur(10px) saturate(1.3); }
    .gz-reward__item {
      border-width: 1.5px; border-color: color-mix(in srgb, var(--rarity) 65%, rgb(255 255 255 / 0.6));
      background: var(--gz-glass-sheen), radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--rarity) 34%, transparent), transparent 72%), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-reward__item[data-rarity="rare"] { box-shadow: var(--gz-glass-rim), var(--gz-glass-float), 0 0 14px color-mix(in srgb, var(--rarity) 45%, transparent); }
    .gz-reward__amount { border-width: 0; background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 82%, transparent); box-shadow: var(--gz-glass-rim), 0 2px 6px rgb(0 0 0 / 0.25); }
    @keyframes gz-reward-glow { 0%, 100% { box-shadow: var(--gz-glass-rim), var(--gz-glass-float), 0 0 10px 0 color-mix(in srgb, var(--rarity) 45%, transparent); } 50% { box-shadow: var(--gz-glass-rim), var(--gz-glass-float), 0 0 26px 6px color-mix(in srgb, var(--rarity) 70%, transparent); } }

    /* ---------- Game Menu (v0.7) ---------- */
    .gz-gamemenu__overlay { background: radial-gradient(70% 60% at 50% 40%, rgb(0 0 0 / 0.1), transparent), color-mix(in srgb, var(--gz-overlay) 60%, transparent); -webkit-backdrop-filter: blur(12px) saturate(1.3); backdrop-filter: blur(12px) saturate(1.3); }
    .gz-gamemenu__panel { padding: 4px 14px; border-radius: var(--gz-radius-lg); background: color-mix(in srgb, var(--gz-surface-sunken) 38%, transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.08); }
    .gz-gamemenu__tabs .gz-gamemenu__panel { padding: 4px 14px 8px; }
    .gz-gamemenu__row { border-bottom-color: color-mix(in srgb, var(--gz-outline) 22%, transparent); }
    .gz-gamemenu__value { padding: 2px 10px; border-radius: var(--gz-radius-full); background: var(--gz-glass-fill-hover); box-shadow: var(--gz-glass-rim); }

    /* ---------- Plot Grid (v0.7) ---------- */
    .gz-plot__grid {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-success) 18%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-plot__tile[data-state="locked"] { border-color: color-mix(in srgb, var(--gz-outline) 40%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-plot__ring { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent); -webkit-backdrop-filter: var(--gz-glass-control-filter); backdrop-filter: var(--gz-glass-control-filter); box-shadow: var(--gz-glass-rim), 0 3px 8px -3px rgb(0 0 0 / 0.3); }

    /* ---------- Growth Timer (v0.7) ---------- */
    .gz-timer__dial, .gz-timer[data-variant="chip"] {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-timer__bar { border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 5px rgb(0 0 0 / 0.18); }
    .gz-timer__fill { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-success) var(--gz-glass-tint), transparent); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.6); }
    .gz-timer[data-done] .gz-timer__fill { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) var(--gz-glass-tint), transparent); }

    /* ---------- Day Clock and Season Calendar (v0.7) ---------- */
    .gz-clock__sky { border-color: color-mix(in srgb, var(--gz-outline) 25%, transparent); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-clock__tag, .gz-clock[data-variant="chip"] {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-cal {
      border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-cal__day { border-color: color-mix(in srgb, var(--gz-outline) 25%, transparent); background: var(--gz-glass-sheen), var(--gz-glass-fill); box-shadow: var(--gz-glass-rim); -webkit-backdrop-filter: var(--gz-glass-control-filter); backdrop-filter: var(--gz-glass-control-filter); }
    @media (hover: hover) { .gz-cal__day:hover { box-shadow: var(--gz-glass-rim), 0 4px 10px -4px rgb(0 0 0 / 0.3); } }
    .gz-cal__day[data-past] { background: color-mix(in srgb, var(--gz-surface-sunken) 35%, transparent); box-shadow: none; }
    .gz-cal__day[data-today] { border-color: color-mix(in srgb, var(--gz-reward) 70%, transparent); background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 40%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-cal__day[data-selected] { box-shadow: var(--gz-glass-rim), 0 0 0 3px var(--gz-ring); }
    .gz-cal__list { background: color-mix(in srgb, var(--gz-surface-sunken) 50%, transparent); box-shadow: var(--gz-glass-rim), inset 0 2px 6px rgb(0 0 0 / 0.12); }
    .gz-cal__item { background: color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent); box-shadow: var(--gz-glass-rim); }

    /* ---------- Quest Log (v0.7): glass quest cards, a frosted details board, a floating tracker ---------- */
    .gz-quests__row:where(:not([data-status="claimed"], [data-status="failed"])) {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-quests__row[data-selected]:where(:not([data-status="claimed"], [data-status="failed"])) { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 28%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); }
    .gz-quests__row:is([data-status="claimed"], [data-status="failed"]) { border-color: transparent; background: color-mix(in srgb, var(--gz-surface-sunken) 70%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-quests__detail:where(:not([data-empty])), .gz-qtrack {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3);
    }
    .gz-qtrack { box-shadow: var(--gz-glass-rim), var(--gz-glass-float); }
    .gz-quests__detail[data-empty] { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); }
    .gz-quests__giver, .gz-quests__tag, .gz-rwd { border-color: transparent; box-shadow: var(--gz-glass-rim); }
    .gz-quests__tag[data-status="complete"], .gz-qtrack__ready { border-color: transparent; background: color-mix(in srgb, var(--gz-reward) var(--gz-glass-tint), transparent); box-shadow: var(--gz-glass-rim); }
    .gz-quests__tag[data-status="failed"] { background: color-mix(in srgb, var(--gz-danger) var(--gz-glass-tint), transparent); }
    .gz-rwd { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-sunken) 60%, transparent); }
    .gz-rwd[data-layout="stack"] { background: none; box-shadow: none; }
    .gz-quests__bar, .gz-ach__meter, .gz-ach__prog { border-color: color-mix(in srgb, var(--gz-outline) 45%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.14); }
    .gz-quests__check { border-color: color-mix(in srgb, var(--gz-outline) 55%, transparent); }
    @media (hover: hover) { .gz-quests__back:hover { background: var(--gz-glass-fill-hover); } }

    /* ---------- Achievements (v0.7): glass medals on frosted tiles ---------- */
    .gz-ach__badge[data-state="unlocked"] {
      border-color: color-mix(in srgb, var(--rarity, rgb(255 255 255)) 55%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-surface)) 10%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent));
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-ach__badge[data-state="unlocked"][data-selected] { box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--rarity, var(--gz-reward)) 70%, transparent), 0 16px 30px -12px rgb(0 0 0 / 0.35); }
    .gz-ach__badge[data-state="locked"] { border-color: color-mix(in srgb, var(--gz-outline) 30%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 65%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-ach__badge[data-state="locked"][data-selected] { box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--gz-text-muted) 55%, transparent); }
    .gz-ach__medal, .gz-ach-toast__medal {
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--rarity, var(--gz-reward)) 32%, color-mix(in srgb, var(--gz-surface-top) 55%, transparent));
      box-shadow: var(--gz-glass-rim), 0 4px 10px -3px rgb(0 0 0 / 0.3);
    }
    .gz-ach__badge[data-state="locked"] .gz-ach__medal { border-color: color-mix(in srgb, var(--gz-text-muted) 45%, transparent); background: color-mix(in srgb, var(--gz-surface) 40%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-ach__detail:where(:not([data-empty])) {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-ach__detail[data-empty] { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 55%, transparent); }
    .gz-ach__pts { border-color: transparent; background: color-mix(in srgb, var(--gz-reward) var(--gz-glass-tint), transparent); box-shadow: var(--gz-glass-rim); }
    .gz-ach__meter > span { box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.55); }

    /* ---------- Daily Reward (v0.7): a glass board, tinted glass for today ---------- */
    .gz-daily:where(:not([data-bare])) {
      border-color: transparent;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3);
    }
    .gz-daily__streak, .gz-daily__pill, .gz-daily__done { border-color: transparent; box-shadow: var(--gz-glass-rim); }
    .gz-daily__streak { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 32%, color-mix(in srgb, var(--gz-surface-top) var(--gz-glass-board), transparent)); }
    .gz-daily__pill { background: color-mix(in srgb, var(--gz-reward) var(--gz-glass-tint), transparent); }
    .gz-daily__tile:where(:not([data-state="claimed"], [data-state="missed"])) {
      border-color: color-mix(in srgb, var(--gz-outline) 20%, transparent);
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
    .gz-daily__tile[data-big]:where(:not([data-state="claimed"], [data-state="missed"])) { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 18%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent)); }
    .gz-daily__tile[data-state="today"] { background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-reward) 40%, color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent)); border-color: color-mix(in srgb, var(--gz-reward) 70%, transparent); box-shadow: var(--gz-glass-rim), 0 0 0 4px color-mix(in srgb, var(--gz-reward) 55%, transparent), 0 14px 26px -12px rgb(0 0 0 / 0.35); }
    .gz-daily__tile[data-state="claimed"] { border-color: transparent; background: color-mix(in srgb, var(--gz-surface-sunken) 65%, transparent); box-shadow: var(--gz-glass-rim); }
    .gz-daily__tile[data-state="missed"] { border-color: color-mix(in srgb, var(--gz-outline) 35%, transparent); background: color-mix(in srgb, var(--gz-surface-sunken) 50%, transparent); box-shadow: none; }

    /* ---------- GameShell: glass panels and overlays float over the stage ---------- */
    .gz-gameshell__panel, .gz-gameshell__overlay, .gz-gameshell__menu--card {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-board-filter);
      backdrop-filter: var(--gz-glass-board-filter);
      box-shadow: var(--gz-glass-rim), 0 22px 44px -14px rgb(0 0 0 / 0.34);
    }

    /* ---------- Simulation controls: glass status pill & chart tooltip ---------- */
    .gz-status--pill, .gz-chart__tooltip {
      border-width: 0;
      background: var(--gz-glass-sheen), color-mix(in srgb, var(--gz-surface) var(--gz-glass-board), transparent);
      -webkit-backdrop-filter: var(--gz-glass-control-filter);
      backdrop-filter: var(--gz-glass-control-filter);
      box-shadow: var(--gz-glass-rim), var(--gz-glass-float);
    }
  }

  /* ---------- A soft colour backdrop, so the glass has something to show ---------- */
  /* White and Black have no tint: their pools are grey. A palette nested in them gets its own colours back. */
  [data-palette] { --gz-glass-pool: initial; }
  [data-palette="white"] { --gz-glass-pool: var(--gz-secondary-wall); }
  [data-palette="black"] { --gz-glass-pool: var(--gz-outline-soft); }
  :root, [data-palette], [data-material], [data-theme] {
    --gz-glass-backdrop:
      radial-gradient(30% 40% at 12% 16%, color-mix(in srgb, var(--gz-glass-pool, var(--gz-reward)) 40%, transparent), transparent 70%),
      radial-gradient(28% 38% at 88% 22%, color-mix(in srgb, var(--gz-glass-pool, var(--gz-primary)) 40%, transparent), transparent 70%),
      radial-gradient(34% 44% at 72% 90%, color-mix(in srgb, var(--gz-glass-pool, var(--gz-success)) 40%, transparent), transparent 70%),
      radial-gradient(26% 36% at 24% 86%, color-mix(in srgb, var(--gz-glass-pool, var(--gz-info)) 36%, transparent), transparent 70%);
  }
  .gz-glass-backdrop { background: var(--gz-glass-backdrop), var(--gz-page); }

  /* ---------- Accessibility ---------- */
  @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
    [data-material="glass"] {
      --gz-glass-fill: var(--gz-surface);
      --gz-glass-fill-hover: var(--gz-surface-top);
      --gz-glass-tint: 100%;
      --gz-glass-board: 100%;
      --gz-glass-control-filter: none;
      --gz-glass-board-filter: none;
    }
  }
}

/* ==========================================================================
   Goozz UI — Paper material: one quiet torn sheet, and flat ink on it.
   <html data-material="paper">  (or any section)
   - The outer container is the sheet and the only part with an edge. A sheet inside a sheet becomes a patch.
   - A control with no sheet under it is its own paper: a torn scrap (button) or a torn slip (field, tabs, toggles).
   - On a sheet things are told apart by space, a hairline or a warmer patch; colour is for content and the one main action.
   CSS only. The pictures (--gz-paper-*) are drawn by scripts/build-paper.mjs.
   ========================================================================== */
[data-material="paper"] {
  /* a sheet under 200px is drawn with its corners alone: an edge squeezed into a few pixels comes out sharp */
  --gz-paper-corner: min(50%, max(56px, (200px - 100%) * 99));
  --gz-paper-sheet: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='316' height='316'%3E%3Cfilter id='s' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeGaussianBlur stdDeviation='2.6'/%3E%3C/filter%3E%3Cpath d='M48 5.4C52.3 5.4 56.5 4.8 60.8 4.7C65 4.6 69.3 5 73.5 5.5C77.8 6 82 6.4 86.3 5.7C90.5 5 94.8 3.4 99 2C103.3 0.5 107.5 -0.3 111.8 0C116 0.4 120.3 1.9 124.5 3.3C128.8 4.8 133 6 137.3 6.4C141.5 6.8 145.8 6.6 150 6.2C154.3 5.8 158.5 5.2 162.8 4.5C167 3.9 171.3 3.2 175.5 2.9C179.8 2.6 184 2.8 188.3 3.3C192.5 3.9 196.8 4.7 201 4.8C205.3 5 209.5 4.4 213.8 3.6C218 2.7 222.3 1.8 226.5 1.9C230.8 1.9 235 2.8 239.3 3.8C243.5 4.7 247.8 5.4 252 5.4C280.8 5.4 293.7 19.2 293.7 48C293.7 52.3 294.1 56.5 294.6 60.8C295 65 295.4 69.3 295.8 73.5C296.1 77.8 296.6 82 297 86.3C297.4 90.5 297.6 94.8 297.5 99C297.3 103.3 296.6 107.5 296.1 111.8C295.6 116 295.4 120.3 295.8 124.5C296.1 128.8 297 133 297.4 137.3C297.7 141.5 297.4 145.8 296.5 150C295.6 154.3 294.1 158.5 293.4 162.8C292.7 167 292.7 171.3 293.4 175.5C294.2 179.8 295.4 184 296.2 188.3C297.1 192.5 297.7 196.8 297.9 201C298.2 205.3 298.4 209.5 298.3 213.8C298.3 218 298.1 222.3 297.4 226.5C296.8 230.8 295.8 235 295 239.3C294.2 243.5 293.7 247.8 293.7 252C293.7 276 276 296 252 296C247.8 296 243.5 295.3 239.3 294.8C235 294.3 230.8 294.3 226.5 295.1C222.3 295.8 218 297.3 213.8 298.3C209.5 299.3 205.3 299.7 201 299.2C196.8 298.7 192.5 297.4 188.3 296.2C184 295 179.8 294 175.5 293.4C171.3 292.8 167 292.7 162.8 293.2C158.5 293.6 154.3 294.7 150 295.8C145.8 296.9 141.5 297.9 137.3 298.1C133 298.3 128.8 297.6 124.5 296.7C120.3 295.9 116 295.2 111.8 295.3C107.5 295.4 103.3 296.4 99 297C94.8 297.7 90.5 297.9 86.3 297.3C82 296.6 77.8 295.4 73.5 294.8C69.3 294.2 65 294.3 60.8 294.8C56.5 295.3 52.3 296 48 296C17.3 296 3.9 282.7 3.9 252C3.9 247.8 3.9 243.5 4.3 239.3C4.7 235 5.3 230.8 5.5 226.5C5.6 222.3 5.3 218 4.9 213.8C4.4 209.5 4 205.3 4 201C3.9 196.8 4.3 192.5 4.4 188.3C4.5 184 4.3 179.8 3.8 175.5C3.3 171.3 2.7 167 2.6 162.8C2.4 158.5 2.7 154.3 2.9 150C3.1 145.8 3.1 141.5 3.2 137.3C3.2 133 3.4 128.8 4.1 124.5C4.9 120.3 6.2 116 7 111.8C7.8 107.5 7.9 103.3 6.8 99C5.8 94.8 3.8 90.5 2.5 86.3C1.2 82 0.6 77.8 1 73.5C1.4 69.3 2.5 65 3.1 60.8C3.8 56.5 3.9 52.3 3.9 48C3.9 22.1 22.1 5.4 48 5.4Z' transform='translate(8 12)' opacity='.34' filter='url(%23s)'/%3E%3Cpath d='M48 5.4C52.3 5.4 56.5 4.8 60.8 4.7C65 4.6 69.3 5 73.5 5.5C77.8 6 82 6.4 86.3 5.7C90.5 5 94.8 3.4 99 2C103.3 0.5 107.5 -0.3 111.8 0C116 0.4 120.3 1.9 124.5 3.3C128.8 4.8 133 6 137.3 6.4C141.5 6.8 145.8 6.6 150 6.2C154.3 5.8 158.5 5.2 162.8 4.5C167 3.9 171.3 3.2 175.5 2.9C179.8 2.6 184 2.8 188.3 3.3C192.5 3.9 196.8 4.7 201 4.8C205.3 5 209.5 4.4 213.8 3.6C218 2.7 222.3 1.8 226.5 1.9C230.8 1.9 235 2.8 239.3 3.8C243.5 4.7 247.8 5.4 252 5.4C280.8 5.4 293.7 19.2 293.7 48C293.7 52.3 294.1 56.5 294.6 60.8C295 65 295.4 69.3 295.8 73.5C296.1 77.8 296.6 82 297 86.3C297.4 90.5 297.6 94.8 297.5 99C297.3 103.3 296.6 107.5 296.1 111.8C295.6 116 295.4 120.3 295.8 124.5C296.1 128.8 297 133 297.4 137.3C297.7 141.5 297.4 145.8 296.5 150C295.6 154.3 294.1 158.5 293.4 162.8C292.7 167 292.7 171.3 293.4 175.5C294.2 179.8 295.4 184 296.2 188.3C297.1 192.5 297.7 196.8 297.9 201C298.2 205.3 298.4 209.5 298.3 213.8C298.3 218 298.1 222.3 297.4 226.5C296.8 230.8 295.8 235 295 239.3C294.2 243.5 293.7 247.8 293.7 252C293.7 276 276 296 252 296C247.8 296 243.5 295.3 239.3 294.8C235 294.3 230.8 294.3 226.5 295.1C222.3 295.8 218 297.3 213.8 298.3C209.5 299.3 205.3 299.7 201 299.2C196.8 298.7 192.5 297.4 188.3 296.2C184 295 179.8 294 175.5 293.4C171.3 292.8 167 292.7 162.8 293.2C158.5 293.6 154.3 294.7 150 295.8C145.8 296.9 141.5 297.9 137.3 298.1C133 298.3 128.8 297.6 124.5 296.7C120.3 295.9 116 295.2 111.8 295.3C107.5 295.4 103.3 296.4 99 297C94.8 297.7 90.5 297.9 86.3 297.3C82 296.6 77.8 295.4 73.5 294.8C69.3 294.2 65 294.3 60.8 294.8C56.5 295.3 52.3 296 48 296C17.3 296 3.9 282.7 3.9 252C3.9 247.8 3.9 243.5 4.3 239.3C4.7 235 5.3 230.8 5.5 226.5C5.6 222.3 5.3 218 4.9 213.8C4.4 209.5 4 205.3 4 201C3.9 196.8 4.3 192.5 4.4 188.3C4.5 184 4.3 179.8 3.8 175.5C3.3 171.3 2.7 167 2.6 162.8C2.4 158.5 2.7 154.3 2.9 150C3.1 145.8 3.1 141.5 3.2 137.3C3.2 133 3.4 128.8 4.1 124.5C4.9 120.3 6.2 116 7 111.8C7.8 107.5 7.9 103.3 6.8 99C5.8 94.8 3.8 90.5 2.5 86.3C1.2 82 0.6 77.8 1 73.5C1.4 69.3 2.5 65 3.1 60.8C3.8 56.5 3.9 52.3 3.9 48C3.9 22.1 22.1 5.4 48 5.4Z' transform='translate(8 8)'/%3E%3C/svg%3E");
  --gz-paper-rim: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='316' height='316'%3E%3Cfilter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeGaussianBlur stdDeviation='4.5'/%3E%3C/filter%3E%3Cpath fill='%234a2c14' fill-rule='evenodd' d='M-6-6H306V306H-6ZM48 5.4C52.3 5.4 56.5 4.8 60.8 4.7C65 4.6 69.3 5 73.5 5.5C77.8 6 82 6.4 86.3 5.7C90.5 5 94.8 3.4 99 2C103.3 0.5 107.5 -0.3 111.8 0C116 0.4 120.3 1.9 124.5 3.3C128.8 4.8 133 6 137.3 6.4C141.5 6.8 145.8 6.6 150 6.2C154.3 5.8 158.5 5.2 162.8 4.5C167 3.9 171.3 3.2 175.5 2.9C179.8 2.6 184 2.8 188.3 3.3C192.5 3.9 196.8 4.7 201 4.8C205.3 5 209.5 4.4 213.8 3.6C218 2.7 222.3 1.8 226.5 1.9C230.8 1.9 235 2.8 239.3 3.8C243.5 4.7 247.8 5.4 252 5.4C280.8 5.4 293.7 19.2 293.7 48C293.7 52.3 294.1 56.5 294.6 60.8C295 65 295.4 69.3 295.8 73.5C296.1 77.8 296.6 82 297 86.3C297.4 90.5 297.6 94.8 297.5 99C297.3 103.3 296.6 107.5 296.1 111.8C295.6 116 295.4 120.3 295.8 124.5C296.1 128.8 297 133 297.4 137.3C297.7 141.5 297.4 145.8 296.5 150C295.6 154.3 294.1 158.5 293.4 162.8C292.7 167 292.7 171.3 293.4 175.5C294.2 179.8 295.4 184 296.2 188.3C297.1 192.5 297.7 196.8 297.9 201C298.2 205.3 298.4 209.5 298.3 213.8C298.3 218 298.1 222.3 297.4 226.5C296.8 230.8 295.8 235 295 239.3C294.2 243.5 293.7 247.8 293.7 252C293.7 276 276 296 252 296C247.8 296 243.5 295.3 239.3 294.8C235 294.3 230.8 294.3 226.5 295.1C222.3 295.8 218 297.3 213.8 298.3C209.5 299.3 205.3 299.7 201 299.2C196.8 298.7 192.5 297.4 188.3 296.2C184 295 179.8 294 175.5 293.4C171.3 292.8 167 292.7 162.8 293.2C158.5 293.6 154.3 294.7 150 295.8C145.8 296.9 141.5 297.9 137.3 298.1C133 298.3 128.8 297.6 124.5 296.7C120.3 295.9 116 295.2 111.8 295.3C107.5 295.4 103.3 296.4 99 297C94.8 297.7 90.5 297.9 86.3 297.3C82 296.6 77.8 295.4 73.5 294.8C69.3 294.2 65 294.3 60.8 294.8C56.5 295.3 52.3 296 48 296C17.3 296 3.9 282.7 3.9 252C3.9 247.8 3.9 243.5 4.3 239.3C4.7 235 5.3 230.8 5.5 226.5C5.6 222.3 5.3 218 4.9 213.8C4.4 209.5 4 205.3 4 201C3.9 196.8 4.3 192.5 4.4 188.3C4.5 184 4.3 179.8 3.8 175.5C3.3 171.3 2.7 167 2.6 162.8C2.4 158.5 2.7 154.3 2.9 150C3.1 145.8 3.1 141.5 3.2 137.3C3.2 133 3.4 128.8 4.1 124.5C4.9 120.3 6.2 116 7 111.8C7.8 107.5 7.9 103.3 6.8 99C5.8 94.8 3.8 90.5 2.5 86.3C1.2 82 0.6 77.8 1 73.5C1.4 69.3 2.5 65 3.1 60.8C3.8 56.5 3.9 52.3 3.9 48C3.9 22.1 22.1 5.4 48 5.4Z' transform='translate(8 8)'/%3E%3Cg fill='none' stroke='%238a4f1c'%3E%3Cpath d='M48 5.4C52.3 5.4 56.5 4.8 60.8 4.7C65 4.6 69.3 5 73.5 5.5C77.8 6 82 6.4 86.3 5.7C90.5 5 94.8 3.4 99 2C103.3 0.5 107.5 -0.3 111.8 0C116 0.4 120.3 1.9 124.5 3.3C128.8 4.8 133 6 137.3 6.4C141.5 6.8 145.8 6.6 150 6.2C154.3 5.8 158.5 5.2 162.8 4.5C167 3.9 171.3 3.2 175.5 2.9C179.8 2.6 184 2.8 188.3 3.3C192.5 3.9 196.8 4.7 201 4.8C205.3 5 209.5 4.4 213.8 3.6C218 2.7 222.3 1.8 226.5 1.9C230.8 1.9 235 2.8 239.3 3.8C243.5 4.7 247.8 5.4 252 5.4C280.8 5.4 293.7 19.2 293.7 48C293.7 52.3 294.1 56.5 294.6 60.8C295 65 295.4 69.3 295.8 73.5C296.1 77.8 296.6 82 297 86.3C297.4 90.5 297.6 94.8 297.5 99C297.3 103.3 296.6 107.5 296.1 111.8C295.6 116 295.4 120.3 295.8 124.5C296.1 128.8 297 133 297.4 137.3C297.7 141.5 297.4 145.8 296.5 150C295.6 154.3 294.1 158.5 293.4 162.8C292.7 167 292.7 171.3 293.4 175.5C294.2 179.8 295.4 184 296.2 188.3C297.1 192.5 297.7 196.8 297.9 201C298.2 205.3 298.4 209.5 298.3 213.8C298.3 218 298.1 222.3 297.4 226.5C296.8 230.8 295.8 235 295 239.3C294.2 243.5 293.7 247.8 293.7 252C293.7 276 276 296 252 296C247.8 296 243.5 295.3 239.3 294.8C235 294.3 230.8 294.3 226.5 295.1C222.3 295.8 218 297.3 213.8 298.3C209.5 299.3 205.3 299.7 201 299.2C196.8 298.7 192.5 297.4 188.3 296.2C184 295 179.8 294 175.5 293.4C171.3 292.8 167 292.7 162.8 293.2C158.5 293.6 154.3 294.7 150 295.8C145.8 296.9 141.5 297.9 137.3 298.1C133 298.3 128.8 297.6 124.5 296.7C120.3 295.9 116 295.2 111.8 295.3C107.5 295.4 103.3 296.4 99 297C94.8 297.7 90.5 297.9 86.3 297.3C82 296.6 77.8 295.4 73.5 294.8C69.3 294.2 65 294.3 60.8 294.8C56.5 295.3 52.3 296 48 296C17.3 296 3.9 282.7 3.9 252C3.9 247.8 3.9 243.5 4.3 239.3C4.7 235 5.3 230.8 5.5 226.5C5.6 222.3 5.3 218 4.9 213.8C4.4 209.5 4 205.3 4 201C3.9 196.8 4.3 192.5 4.4 188.3C4.5 184 4.3 179.8 3.8 175.5C3.3 171.3 2.7 167 2.6 162.8C2.4 158.5 2.7 154.3 2.9 150C3.1 145.8 3.1 141.5 3.2 137.3C3.2 133 3.4 128.8 4.1 124.5C4.9 120.3 6.2 116 7 111.8C7.8 107.5 7.9 103.3 6.8 99C5.8 94.8 3.8 90.5 2.5 86.3C1.2 82 0.6 77.8 1 73.5C1.4 69.3 2.5 65 3.1 60.8C3.8 56.5 3.9 52.3 3.9 48C3.9 22.1 22.1 5.4 48 5.4Z' transform='translate(8 8)' stroke-width='11' opacity='.36' filter='url(%23b)'/%3E%3Cpath d='M48 5.4C52.3 5.4 56.5 4.8 60.8 4.7C65 4.6 69.3 5 73.5 5.5C77.8 6 82 6.4 86.3 5.7C90.5 5 94.8 3.4 99 2C103.3 0.5 107.5 -0.3 111.8 0C116 0.4 120.3 1.9 124.5 3.3C128.8 4.8 133 6 137.3 6.4C141.5 6.8 145.8 6.6 150 6.2C154.3 5.8 158.5 5.2 162.8 4.5C167 3.9 171.3 3.2 175.5 2.9C179.8 2.6 184 2.8 188.3 3.3C192.5 3.9 196.8 4.7 201 4.8C205.3 5 209.5 4.4 213.8 3.6C218 2.7 222.3 1.8 226.5 1.9C230.8 1.9 235 2.8 239.3 3.8C243.5 4.7 247.8 5.4 252 5.4C280.8 5.4 293.7 19.2 293.7 48C293.7 52.3 294.1 56.5 294.6 60.8C295 65 295.4 69.3 295.8 73.5C296.1 77.8 296.6 82 297 86.3C297.4 90.5 297.6 94.8 297.5 99C297.3 103.3 296.6 107.5 296.1 111.8C295.6 116 295.4 120.3 295.8 124.5C296.1 128.8 297 133 297.4 137.3C297.7 141.5 297.4 145.8 296.5 150C295.6 154.3 294.1 158.5 293.4 162.8C292.7 167 292.7 171.3 293.4 175.5C294.2 179.8 295.4 184 296.2 188.3C297.1 192.5 297.7 196.8 297.9 201C298.2 205.3 298.4 209.5 298.3 213.8C298.3 218 298.1 222.3 297.4 226.5C296.8 230.8 295.8 235 295 239.3C294.2 243.5 293.7 247.8 293.7 252C293.7 276 276 296 252 296C247.8 296 243.5 295.3 239.3 294.8C235 294.3 230.8 294.3 226.5 295.1C222.3 295.8 218 297.3 213.8 298.3C209.5 299.3 205.3 299.7 201 299.2C196.8 298.7 192.5 297.4 188.3 296.2C184 295 179.8 294 175.5 293.4C171.3 292.8 167 292.7 162.8 293.2C158.5 293.6 154.3 294.7 150 295.8C145.8 296.9 141.5 297.9 137.3 298.1C133 298.3 128.8 297.6 124.5 296.7C120.3 295.9 116 295.2 111.8 295.3C107.5 295.4 103.3 296.4 99 297C94.8 297.7 90.5 297.9 86.3 297.3C82 296.6 77.8 295.4 73.5 294.8C69.3 294.2 65 294.3 60.8 294.8C56.5 295.3 52.3 296 48 296C17.3 296 3.9 282.7 3.9 252C3.9 247.8 3.9 243.5 4.3 239.3C4.7 235 5.3 230.8 5.5 226.5C5.6 222.3 5.3 218 4.9 213.8C4.4 209.5 4 205.3 4 201C3.9 196.8 4.3 192.5 4.4 188.3C4.5 184 4.3 179.8 3.8 175.5C3.3 171.3 2.7 167 2.6 162.8C2.4 158.5 2.7 154.3 2.9 150C3.1 145.8 3.1 141.5 3.2 137.3C3.2 133 3.4 128.8 4.1 124.5C4.9 120.3 6.2 116 7 111.8C7.8 107.5 7.9 103.3 6.8 99C5.8 94.8 3.8 90.5 2.5 86.3C1.2 82 0.6 77.8 1 73.5C1.4 69.3 2.5 65 3.1 60.8C3.8 56.5 3.9 52.3 3.9 48C3.9 22.1 22.1 5.4 48 5.4Z' transform='translate(8 8)' stroke-width='2' opacity='.16'/%3E%3C/g%3E%3C/svg%3E");
  --gz-paper-fold: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='f' filterUnits='userSpaceOnUse' x='-40' y='-40' width='480' height='480' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.02' numOctaves='1' seed='21' stitchTiles='stitch' x='0' y='0' width='400' height='400'/%3E%3CfeTile/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1' result='h'/%3E%3CfeOffset dx='6' dy='7'/%3E%3CfeComposite in2='h' operator='arithmetic' k2='-1.5' k3='2.4' k4='.03'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23f)'/%3E%3C/svg%3E");
  --gz-paper-fibre: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.09 .55' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .34 0 0 0 0 .18 0 0 0 .16 -.07'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23f)'/%3E%3C/svg%3E");
  --gz-paper-scrap: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='152' height='152'%3E%3Cfilter id='s' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeGaussianBlur stdDeviation='1.7'/%3E%3C/filter%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 8.5)' opacity='.42' filter='url(%23s)'/%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)'/%3E%3C/svg%3E");
  --gz-paper-scrap-rim: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='152' height='152'%3E%3Cfilter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeGaussianBlur stdDeviation='2.6'/%3E%3C/filter%3E%3Cpath fill='%234a2c14' fill-rule='evenodd' d='M-4-4H144V144H-4ZM30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)'/%3E%3Cg fill='none' stroke='%238a4f1c'%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)' stroke-width='7' opacity='.42' filter='url(%23b)'/%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)' stroke-width='1.6' opacity='.3'/%3E%3C/g%3E%3C/svg%3E");
  --gz-paper-dyed-rim: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='152' height='152'%3E%3Cfilter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeGaussianBlur stdDeviation='2.6'/%3E%3C/filter%3E%3Cpath fill='%234a2c14' fill-rule='evenodd' d='M-4-4H144V144H-4ZM30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)'/%3E%3Cg fill='none'%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)' stroke='%232a1408' stroke-width='8' opacity='.2' filter='url(%23b)'/%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6.7 5.1)' stroke='%23fff3da' stroke-width='3.6' opacity='.5'/%3E%3Cpath d='M30 2.9C32.7 2.9 35.3 3.1 38 3.4C40.7 3.7 43.3 4.1 46 4.3C48.7 4.6 51.3 4.7 54 4.5C56.7 4.3 59.3 3.8 62 3.3C64.7 2.7 67.3 2.1 70 1.7C72.7 1.3 75.3 1.2 78 1.3C80.7 1.5 83.3 1.9 86 2.3C88.7 2.6 91.3 3 94 3.2C96.7 3.3 99.3 3.3 102 3.2C104.7 3.1 107.3 2.9 110 2.9C128.6 2.9 136 11.4 136 30C136 32.7 136.2 35.3 136.5 38C136.9 40.7 137.4 43.3 137.8 46C138.2 48.7 138.5 51.3 138.6 54C138.6 56.7 138.4 59.3 138.1 62C137.8 64.7 137.3 67.3 137 70C136.7 72.7 136.4 75.3 136.4 78C136.3 80.7 136.5 83.3 136.6 86C136.7 88.7 136.8 91.3 136.7 94C136.7 96.7 136.5 99.3 136.4 102C136.2 104.7 136 107.3 136 110C136 125 125 137.1 110 137.1C107.3 137.1 104.7 137.2 102 137.3C99.3 137.3 96.7 137.3 94 137.1C91.3 136.9 88.7 136.5 86 136.1C83.3 135.8 80.7 135.4 78 135.3C75.3 135.2 72.7 135.3 70 135.7C67.3 136.1 64.7 136.7 62 137.2C59.3 137.7 56.7 138.2 54 138.4C51.3 138.6 48.7 138.5 46 138.3C43.3 138.1 40.7 137.7 38 137.5C35.3 137.2 32.7 137.1 30 137.1C10.2 137.1 3.1 129.8 3.1 110C3.1 107.3 3.2 104.7 3.4 102C3.6 99.3 3.9 96.7 4.1 94C4.3 91.3 4.4 88.7 4.2 86C4.1 83.3 3.7 80.7 3.2 78C2.8 75.3 2.2 72.7 1.9 70C1.6 67.3 1.4 64.7 1.5 62C1.6 59.3 1.9 56.7 2.2 54C2.5 51.3 2.9 48.7 3.1 46C3.2 43.3 3.3 40.7 3.2 38C3.2 35.3 3.1 32.7 3.1 30C3.1 13.8 13.8 2.9 30 2.9Z' transform='translate(6 6)' stroke='%23fff3da' stroke-width='2.2' opacity='.5'/%3E%3C/g%3E%3C/svg%3E");
}
/* mixed from the palette, so written again where a section changes it */
[data-material="paper"], [data-material="paper"] [data-palette] {
  --gz-paper-veil: linear-gradient(transparent 0 0);
  --gz-sheet: color-mix(in srgb, var(--gz-surface-top) 84%, var(--gz-secondary));
  --gz-sheet-ink: color-mix(in srgb, var(--gz-text) 26%, transparent);                  /* hairlines */
  --gz-sheet-edge: color-mix(in srgb, var(--gz-text) 62%, transparent);                 /* a control's rim, 3:1 */
  --gz-sheet-wash: color-mix(in srgb, var(--gz-secondary) 24%, transparent);            /* fields, nested boards */
  --gz-sheet-patch: color-mix(in srgb, var(--gz-secondary) 46%, var(--gz-surface-top)); /* the chosen scrap */
  --gz-sheet-shadow: 0 9px 8px -3px var(--gz-contact);
  --gz-scrap-veil: 70%;
  --gz-slip-veil: 20%;
  /* a slip: a torn strip, for a control that stands on its own */
  --gz-slip: var(--gz-paper-fibre), linear-gradient(color-mix(in srgb, var(--gz-sheet) var(--gz-slip-veil), transparent) 0 0), var(--gz-paper-fold) 0 0 / 260px, var(--gz-sheet);
  --gz-slip-shadow: inset 0 0 0 1px rgb(138 79 28 / .26), inset 0 0 8px rgb(138 79 28 / .28), 0 2px 3px var(--gz-contact);
  --gz-dyed-shadow: inset 0 0 0 1.5px rgb(255 243 218 / .42), inset 0 0 6px rgb(42 20 8 / .22), 0 1px 2px var(--gz-contact);
  --gz-slip-round: 15px 12px 16px 13px / 13px 16px 12px 15px;
}
/* soft light is far stronger on a dark sheet, so most of the folds are covered there; the deeper sheet keeps red words readable */
[data-material="paper"]:is([data-palette="lantern"], [data-palette="black"]), [data-material="paper"] :is([data-palette="lantern"], [data-palette="black"]),
:is([data-palette="lantern"], [data-palette="black"]) [data-material="paper"]:not([data-palette]) {
  --gz-sheet: var(--gz-surface);
  --gz-scrap-veil: 86%;
  --gz-slip-veil: 80%;
  --gz-paper-veil: linear-gradient(color-mix(in srgb, var(--gz-sheet) 86%, transparent) 0 0);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme], [data-palette])[data-material="paper"], :root:not([data-theme], [data-palette]) [data-material="paper"]:not([data-palette]) { --gz-sheet: var(--gz-surface); --gz-scrap-veil: 86%; --gz-slip-veil: 80%; --gz-paper-veil: linear-gradient(color-mix(in srgb, var(--gz-sheet) 86%, transparent) 0 0); }
}

/* a long button repeats its waves; at 1.25x and 1.5x the joints would show, so there one length is stretched */
@media (resolution: 1dppx), (resolution: 2dppx), (resolution: 3dppx) { [data-material="paper"] { --gz-scrap-run: round stretch; } }

@layer components {
  @scope ([data-material="paper"]) to ([data-material]:not([data-material="paper"])) {
    /* Kept on each part, so a nested material gets its own depth back. */
    :where(:scope, *):where([class^="gz-"], [class*=" gz-"]) {
      --gz-border-frame: 1px;
      --gz-border-thick: 1px;
      --gz-border-thin: 1px;
      --gz-depth-lift: 0px;
      --gz-depth-lift-sm: 0px;
      --gz-depth-lift-hover: 0px;
      --gz-depth-press: 0px;
      --gz-feedback-hover-rise: 0px;
      --gz-shadow-plastic: none;
      --gz-shadow-specular: none;
      --gz-shadow-rim: 0 0 transparent;
      --gz-shadow-bevel: 0 0 transparent;
      --gz-shadow-well: 0 0 transparent;
      --gz-outline: color-mix(in srgb, var(--gz-text) 42%, var(--gz-surface-top));
    }

    /* ---- The sheet. Its picture hangs 8px outside the box, so the waves never reach the words. ---- */
    :where(:scope, *):is(.gz-card, .gz-popover, .gz-toast, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory,
        .gz-character, .gz-gallery, .gz-iteminfo, .gz-qtrack, .gz-daily, .gz-dialogue, .gz-cal, .gz-scoreboard, .gz-team,
        .gz-gameshell__menu--card, .gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-perks__card, .gz-orders__note, .gz-board__column, .gz-message__bubble, .gz-tool-dock, .gz-accordion, .gz-site-header, .gz-site-footer, .gz-clock[data-variant="chip"], .gz-button--sheet) {
      isolation: isolate;
      margin-bottom: 0;
      border: 0;
      border-radius: 32px;
      background: var(--sheet, var(--gz-sheet));
      box-shadow: var(--gz-sheet-shadow);
    }
    :where(.gz-card, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory, .gz-character, .gz-gallery, .gz-iteminfo,
        .gz-qtrack, .gz-daily, .gz-cal, .gz-scoreboard, .gz-team, .gz-message__bubble, .gz-tool-dock, .gz-accordion, .gz-clock, .gz-button--sheet, .gz-popover, .gz-toast,
        .gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-board__column) { position: relative; }
    /* A sheet that scrolls would cut its picture off, so it carries the picture itself, shadow included. */
    :where(:scope, *):is(.gz-dialog, .gz-menu, .gz-sheet, .gz-table-wrap, .gz-dt__board) {
      margin-bottom: 0;
      border: 16px solid transparent;
      border-radius: 32px;
      background: var(--gz-paper-fibre), var(--gz-paper-veil), var(--gz-paper-fold), var(--gz-sheet) border-box;
      background-blend-mode: normal, normal, soft-light;
      box-shadow: var(--gz-sheet-shadow);
    }
    /* A browser that cannot cut by a nine-part picture (Firefox) keeps the plain round sheet. */
    @supports (-webkit-mask-box-image: none) {
      :where(:scope, *):is(.gz-card, .gz-popover, .gz-toast, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory,
          .gz-character, .gz-gallery, .gz-iteminfo, .gz-qtrack, .gz-daily, .gz-dialogue, .gz-cal, .gz-scoreboard, .gz-team,
          .gz-gameshell__menu--card, .gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-perks__card, .gz-orders__note, .gz-board__column, .gz-message__bubble, .gz-tool-dock, .gz-accordion, .gz-site-header, .gz-site-footer, .gz-clock[data-variant="chip"], .gz-button--sheet) { background: none; box-shadow: none; }
      :where(:scope, *):is(.gz-card, .gz-popover, .gz-toast, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory,
          .gz-character, .gz-gallery, .gz-iteminfo, .gz-qtrack, .gz-daily, .gz-dialogue, .gz-cal, .gz-scoreboard, .gz-team,
          .gz-gameshell__menu--card, .gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-perks__card, .gz-orders__note, .gz-board__column, .gz-message__bubble, .gz-tool-dock, .gz-accordion, .gz-site-header, .gz-site-footer, .gz-clock[data-variant="chip"], .gz-button--sheet)::before {
        content: "";
        display: block;
        position: absolute;
        inset: calc(-1 * var(--sheet-out, 15px));
        z-index: -1;
        width: auto;
        height: auto;
        margin: 0;
        border: 1px solid transparent;
        pointer-events: none;
      }
      :where(:scope, *):is(.gz-card, .gz-popover, .gz-toast, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory,
          .gz-character, .gz-gallery, .gz-iteminfo, .gz-qtrack, .gz-daily, .gz-dialogue, .gz-cal, .gz-scoreboard, .gz-team,
          .gz-gameshell__menu--card, .gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-perks__card, .gz-orders__note, .gz-board__column, .gz-message__bubble, .gz-tool-dock, .gz-accordion, .gz-site-header, .gz-site-footer, .gz-clock[data-variant="chip"], .gz-button--sheet)::before,
      :where(:scope, *):is(.gz-dialog, .gz-menu, .gz-sheet, .gz-table-wrap, .gz-dt__board) {
        border-radius: 0;
        border-image: var(--gz-paper-rim) 56 / var(--gz-paper-corner) / 0 var(--sheet-edge, round);
        background: var(--gz-paper-fibre), var(--gz-paper-veil), var(--gz-paper-fold), var(--sheet, var(--gz-sheet)) border-box;
        background-blend-mode: normal, normal, soft-light;
        --long: calc(100% - .61 * var(--gz-paper-corner));
        --short: calc(100% - 1.9 * var(--gz-paper-corner));
        /* the two bars cover the hairlines where the nine parts of the picture meet */
        -webkit-mask: linear-gradient(#000 0 0) center / var(--long) var(--short) no-repeat, linear-gradient(#000 0 0) center / var(--short) var(--long) no-repeat;
        -webkit-mask-box-image: var(--gz-paper-sheet) 56 fill / var(--gz-paper-corner) / 0 var(--sheet-edge, round);
        clip-path: inset(2px); /* and the same line on the outside of the picture */
        box-shadow: none;
      }
    }
    /* small sheets need one length of edge: stretched, it has no seam at 1.25x and 1.5x screens */
    :is(.gz-tool-dock, .gz-popover, .gz-toast, .gz-message__bubble, .gz-scoreboard, .gz-iteminfo, .gz-character, .gz-perks__card, .gz-orders__note, .gz-clock, .gz-button--sheet) { --sheet-edge: stretch; }
    .gz-dialog { padding: 18px 16px 14px; }
    .gz-dialog.gz-photos__view, .gz-dialog:has(> .gz-media) { border-width: 16px; }
    .gz-sheet { padding-inline: 14px; }
    .gz-sheet--bottom::before { border: 0; height: 5px; background: var(--gz-sheet-ink); }
    .gz-menu { padding: 6px; }
    .gz-popover__arrow { fill: none; }
    :is(.gz-table-wrap, .gz-dt__board) { border-width: 20px; }
    .gz-dt__board .gz-table-wrap { border: 0; }
    /* tones, and small scraps */
    :where(:scope, *):is(.gz-toast, .gz-alert) { --sheet: var(--tone, var(--gz-sheet)); --sheet-out: 13px; border-radius: 28px; padding: 12px 18px; }
    
    .gz-message__bubble { --sheet-out: 12px; border-radius: 22px; }
    .gz-message[data-from] > .gz-message__body > .gz-message__bubble { border-radius: 22px; background: none; }
    .gz-message[data-from="me"] .gz-message__bubble { --sheet: var(--gz-sheet-patch); }

    /* ---- A sheet inside a sheet is a patch on it ---- */
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-toast, .gz-inventory, .gz-gameshell__menu--card, .gz-board__column)
      :is(.gz-card, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-iteminfo, .gz-table-wrap, .gz-dt__board, .gz-daily, .gz-cal, .gz-scoreboard),
    .gz-dt__board .gz-table-wrap {
      border: 0;
      border-image: none;
      border-radius: 16px;
      background: var(--tone, var(--gz-sheet-wash));
      box-shadow: none;
      -webkit-mask: none;
      -webkit-mask-box-image: none;
      clip-path: none;
    }
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-toast, .gz-inventory, .gz-gameshell__menu--card, .gz-board__column)
      :is(.gz-card, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-iteminfo, .gz-daily, .gz-cal, .gz-scoreboard, .gz-accordion)::before { display: none; }
    :is(.gz-popover .gz-calendar, .gz-dt__board .gz-table-wrap, .gz-card .gz-table-wrap) { background: none; }
    .gz-popover .gz-calendar { padding: 0; }

    .gz-card--interactive:is(:hover, :active) { translate: none; box-shadow: var(--gz-sheet-shadow); }
    .gz-card--interactive:is([aria-checked="true"], [aria-pressed="true"], [aria-selected="true"]) { --sheet: var(--gz-sheet-patch); outline: 2px solid var(--gz-text); outline-offset: -8px; }

    /* ---- Voice: names, places and times are written, not labelled ---- */
    :is(.gz-card__title, .gz-dialog__title, .gz-calendar__title, .gz-chart__title, .gz-clock__time, .gz-clock__day) { font-style: italic; font-weight: 600; }
    .gz-display { font-style: italic; font-weight: 600; color: var(--gz-text); -webkit-text-stroke-width: 0; text-shadow: none; }

    /* ---- On a sheet a field is written on the sheet itself: a wash over one ruled line ---- */
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-inventory, .gz-gameshell__menu--card, .gz-board__column, .gz-dt__board, .gz-shop, .gz-craft, .gz-quests, .gz-skill, .gz-ranks, .gz-ach, .gz-gallery, .gz-tool-dock, .gz-accordion, .gz-message__bubble, .gz-toast, .gz-alert, .gz-chart, .gz-gauge) {
      --gz-slip: var(--gz-sheet-wash);
      --gz-slip-shadow: 0 0 transparent;
      --gz-slip-round: 12px;
      --gz-slip-out: 0px;
      --gz-slip-tear: none;
      --gz-slip-rim: none;
      --gz-slip-bars: none;
    }

    /* ---- Buttons: scraps of paper, dyed for the actions that carry colour. Hover lifts a scrap, a press lays it flat ---- */
    .gz-button { border: 0; margin-bottom: 0; border-radius: 22px 19px 24px 20px / 21px 24px 20px 22px; background: var(--gz-paper-fibre), var(--face); box-shadow: var(--gz-dyed-shadow); text-shadow: none; }
    .gz-button:not(.gz-button--sheet)::before { display: none; }
    .gz-button:is(.gz-button--secondary, .gz-button--outline) { --rim: var(--gz-paper-scrap-rim); --fg: var(--gz-text); }
    .gz-button--secondary { --face: var(--gz-sheet-patch); }
    .gz-button--outline { --face: var(--gz-sheet); }
    @supports (-webkit-mask-box-image: none) {
      .gz-button:not(.gz-button--sheet, .gz-button--ghost) { background: none; box-shadow: none; }
      .gz-button:not(.gz-button--sheet, .gz-button--ghost)::before {
        --corner: min(50%, max(36px, (97px - 100%) * 99)); /* a very short edge has no waves: squeezed, they come out as spikes */
        display: block;
        inset: -9px;
        width: auto;
        height: auto;
        border: 1px solid transparent;
        border-radius: 0;
        border-image: var(--rim, var(--gz-paper-dyed-rim)) 36 / var(--corner) / 0 var(--gz-scrap-run, stretch);
        background: var(--gz-paper-fibre) 0 0 / 190px, linear-gradient(color-mix(in srgb, var(--face) var(--gz-scrap-veil), transparent) 0 0), var(--gz-paper-fold) 0 0 / 260px, var(--face) border-box;
        background-blend-mode: normal, normal, soft-light;
        filter: none;
        opacity: 1;
        -webkit-mask: linear-gradient(#000 0 0) center / calc(100% - .7 * var(--corner)) calc(100% - 1.9 * var(--corner)) no-repeat, linear-gradient(#000 0 0) center / calc(100% - 1.9 * var(--corner)) calc(100% - .7 * var(--corner)) no-repeat;
        -webkit-mask-box-image: var(--gz-paper-scrap) 36 fill / var(--corner) / 0 var(--gz-scrap-run, stretch);
        clip-path: inset(2px);
      }
    }
    .gz-button--ghost { background: transparent; box-shadow: none; }
    .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"]) { --face: color-mix(in srgb, var(--gz-text) 12%, var(--gz-sheet)); --rim: var(--gz-paper-scrap-rim); border: 0; color: var(--gz-text-muted); box-shadow: none; filter: none; }
    .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"], .gz-button--sheet, .gz-button--ghost) { background: var(--gz-paper-fibre), var(--face); }
    .gz-button--ghost:is(:disabled, [aria-disabled="true"]) { background: none; }
    @supports (-webkit-mask-box-image: none) { .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"], .gz-button--sheet, .gz-button--ghost) { background: none; } }
    .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"], .gz-button--ghost)::before { display: block; opacity: .7; }
    .gz-button[data-error="true"] { outline: 2px solid var(--gz-danger); outline-offset: 3px; }
    @media (hover: hover) {
      .gz-button:hover:not(:disabled, [aria-disabled="true"]) { translate: 0 -2px; box-shadow: none; filter: drop-shadow(0 4px 4px var(--gz-contact)); }
      .gz-button--ghost:hover:not(:disabled, [aria-disabled="true"]) { background: var(--gz-sheet-wash); filter: none; }
    }
    .gz-button[data-force="hover"] { translate: 0 -2px; box-shadow: none; filter: drop-shadow(0 4px 4px var(--gz-contact)); }
    .gz-button:is(:active:not(:disabled, [aria-disabled="true"]), [data-force="active"]) { translate: 0 1px; scale: 1; box-shadow: none; filter: brightness(.92); }
    /* a round tool on its own scrap of paper */
    .gz-button.gz-button--sheet { --fg: var(--gz-text); --sheet-out: 9px; width: 44px; min-width: 44px; height: 44px; min-height: 44px; padding: 0; border-radius: var(--gz-radius-full); background: var(--gz-sheet); box-shadow: var(--gz-sheet-shadow); }
    .gz-button.gz-button--sheet:disabled:not([data-pending="true"])::before { display: block; }
    .gz-button--sheet svg { width: 24px; height: 24px; }
    .gz-button--sheet:disabled svg { opacity: .55; }

    /* ---- Fields: a light wash over one ruled line ---- */
    :is(.gz-input, .gz-textarea, .gz-select, .gz-dt__facet) {
      --line: var(--gz-sheet-edge);
      margin-bottom: 0;
      border: 0;
      border-radius: var(--gz-slip-round);
      background: linear-gradient(var(--line) 0 0) 50% calc(100% - 8px) / calc(100% - 28px) 1.5px no-repeat, var(--gz-slip);
      background-blend-mode: normal, normal, normal, soft-light;
      box-shadow: var(--gz-slip-shadow);
      translate: none;
    }
    .gz-select[data-state="open"] { --line: var(--gz-text); translate: none; box-shadow: var(--gz-slip-shadow); }
    .gz-select::before, .gz-card--interactive::after { display: none; }
    @media (hover: hover) { :is(.gz-input, .gz-textarea, .gz-select, .gz-dt__facet):hover:not(:disabled) { --line: var(--gz-text); translate: none; background: linear-gradient(var(--line) 0 0) 50% calc(100% - 8px) / calc(100% - 28px) 1.5px no-repeat, var(--gz-slip); box-shadow: var(--gz-slip-shadow); } }
    :scope :is(.gz-input, .gz-textarea, .gz-select):is(:focus, [data-force="focus"]), .gz-input-group:has(.gz-input-group__control:focus) {
      outline: 2px solid var(--gz-text);
      outline-offset: 1px;
      background: var(--gz-surface-top);
      box-shadow: var(--gz-slip-shadow);
    }
    :scope :is(.gz-input, .gz-textarea, .gz-select)[aria-invalid="true"], .gz-input-group:has(.gz-input-group__control[aria-invalid="true"]) { --line: var(--gz-danger); box-shadow: inset 0 0 0 2px var(--gz-danger), var(--gz-slip-shadow); }
    :is(.gz-input, .gz-textarea, .gz-select):disabled { background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); color: var(--gz-text-muted); opacity: .75; }
    .gz-input-group .gz-input-group__control { background: none; box-shadow: none; outline: 0; }
    .gz-number > .gz-button { border-radius: 12px; }
    .gz-input.gz-dropzone { --line: transparent; border: 0; outline: 1.5px dashed var(--gz-sheet-edge); outline-offset: -9px; border-radius: 22px; }
    :scope .gz-input.gz-dropzone:is([data-over], :has(:focus-visible)) { --slip-face: var(--gz-sheet-patch); outline: 2px solid var(--gz-text); outline-offset: -9px; background: var(--gz-sheet-patch); }
    .gz-input.gz-dropzone:has([aria-invalid="true"]) { outline-color: var(--gz-danger); }
    .gz-composer .gz-composer__field.gz-composer__field.gz-composer__field { --line: transparent; padding: 12px 14px; border-radius: 22px; } /* the send button sits where the line would run */
    .gz-files__item + .gz-files__item { border-top: 1px solid var(--gz-sheet-ink); }
    /* a print: the picture with its pale paper border */
    .gz-photos__thumb { border: 5px solid var(--gz-sheet); border-radius: 9px 7px 10px 8px; background: var(--gz-paper-fibre), var(--gz-sheet-patch); box-shadow: 0 0 0 1px rgb(138 79 28 / .22), 0 2px 4px var(--gz-contact); }
    .gz-photos__thumb > img { border-radius: 4px; }

    /* ---- Choices ---- */
    .gz-checkbox, .gz-radio { border: 1.5px solid var(--gz-sheet-edge); background: var(--gz-paper-fibre), var(--gz-sheet); box-shadow: 0 1px 2px var(--gz-contact); }
    .gz-checkbox { border-radius: 9px 7px 10px 8px / 8px 10px 7px 9px; }
    .gz-radio { border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; }
    .gz-checkbox[data-state="checked"] { border-color: transparent; background: var(--gz-paper-fibre), var(--gz-success); color: var(--gz-success-text); box-shadow: var(--gz-dyed-shadow); }
    .gz-radio[data-state="checked"] { border-color: var(--gz-success); }
    .gz-radio__dot { border: 0; border-radius: 48% 52% 50% 50% / 52% 48% 52% 48%; background: var(--gz-paper-fibre), var(--gz-success); box-shadow: 0 1px 1px var(--gz-contact); }
    .gz-radio-card { margin-bottom: 0; border: 0; border-radius: var(--gz-slip-round); background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    @media (hover: hover) { .gz-radio-card:hover { translate: none; box-shadow: inset 0 0 0 1px var(--gz-sheet-ink), var(--gz-slip-shadow); } }
    .gz-radio-card:active { translate: none; }
    .gz-radio-card:has([data-state="checked"]) { background: var(--gz-paper-fibre), var(--gz-sheet-patch); }
    .gz-switch { border: 0; padding: 0 5px; background: var(--gz-paper-fibre), color-mix(in srgb, var(--gz-text) 58%, var(--gz-surface-top)); box-shadow: inset 0 2px 4px rgb(42 20 8 / .38), 0 1px 0 rgb(255 243 218 / .4); }
    .gz-switch[data-state="checked"] { background: var(--gz-paper-fibre), var(--gz-success); }
    .gz-switch:disabled:not([data-pending="true"]) { background-clip: border-box; }
    .gz-switch__thumb { border: 0; border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; background: var(--gz-paper-fibre), var(--gz-surface-top); box-shadow: inset 0 0 4px rgb(138 79 28 / .3), 0 2px 3px rgb(42 20 8 / .4); translate: 0 0; }
    .gz-switch[data-state="checked"] .gz-switch__thumb { translate: 30px 0; background: var(--gz-paper-fibre), var(--gz-success-text); }
    :is(.gz-checkbox, .gz-radio, .gz-switch, .gz-toggle)[data-error="true"] { box-shadow: 0 0 0 2px var(--gz-danger); }

    /* ---- Segments: words between hairlines, the chosen one on a patch ---- */
    .gz-toggle-group, .gz-tabs__list { gap: 0; padding: 4px 10px; border: 0; border-radius: var(--gz-slip-round); background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    .gz-toggle { translate: none; min-height: 44px; margin-bottom: 0; border: 0; border-radius: 12px 10px 13px 11px / 11px 13px 10px 12px; background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    :is(.gz-toggle-group, .gz-tool-dock, .gz-swatches) .gz-toggle { background: none; box-shadow: none; }
    .gz-toggle::after { inset: 0; }
    .gz-toggle-group .gz-toggle + .gz-toggle:not(.gz-swatch) { margin-left: 9px; }
    .gz-toggle-group .gz-toggle + .gz-toggle:not(.gz-swatch)::before { content: ""; position: absolute; left: -5px; top: 22%; bottom: 22%; width: 1px; background: var(--gz-sheet-ink); }
    .gz-toggle[data-state="on"], .gz-toggle:active:not(:disabled), .gz-toggle-group .gz-toggle[data-state="on"]:not(.gz-swatch) { translate: none; background: var(--gz-paper-fibre), var(--gz-sheet-patch); box-shadow: inset 0 0 6px rgb(138 79 28 / .26), 0 1px 2px var(--gz-contact); color: var(--gz-text); }
    .gz-toggle[data-state="on"] { font-style: italic; }
    @media (hover: hover) { .gz-toggle:hover { translate: 0 -1px; } }
    .gz-tabs__trigger { min-height: 44px; border: 0; }
    .gz-tabs__trigger[data-state="active"] { translate: none; font-style: italic; }
    .gz-tabs__indicator, .gz-tabs__list:not([data-measured]) .gz-tabs__trigger[data-state="active"] { border: 0; border-radius: 12px 10px 13px 11px / 11px 13px 10px 12px; background: var(--gz-paper-fibre), var(--gz-sheet-patch); box-shadow: inset 0 0 6px rgb(138 79 28 / .26), 0 1px 2px var(--gz-contact); }

    /* ---- Lists, menus, disclosure ---- */
    .gz-radial__item { background-image: var(--gz-paper-fibre); border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; box-shadow: inset 0 0 8px rgb(138 79 28 / .28), 0 3px 4px var(--gz-contact); }
    .gz-menu__item { border: 0; border-radius: 12px; box-shadow: none; }
    .gz-menu__item:is([data-highlighted], [data-selected="true"], [aria-selected="true"]) { background: var(--gz-sheet-patch); color: var(--gz-text); box-shadow: none; }
    .gz-menu__search { border: 0; border-radius: 10px 10px 0 0; background: var(--gz-sheet-wash); box-shadow: inset 0 -1.5px 0 var(--gz-sheet-edge); }
    .gz-command-palette [role="option"][aria-selected="true"] { background: var(--gz-sheet-patch); color: var(--gz-text); }
    .gz-menu__search-wrap { border-bottom: 1px solid var(--gz-sheet-ink); background: none; }
    .gz-menu__separator, .gz-separator { height: 1px; background: var(--gz-sheet-ink); box-shadow: none; }
    .gz-separator[data-orientation="vertical"] { width: 1px; height: auto; }
    .gz-accordion { gap: 0; padding: 6px 8px; }
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-menu, .gz-toast, .gz-inventory, .gz-gameshell__menu--card, .gz-board__column) .gz-accordion { padding: 0; background: none; box-shadow: none; }
    .gz-accordion__item { margin-bottom: 0; border: 0; border-bottom: 1px solid var(--gz-sheet-ink); border-radius: 0; background: none; box-shadow: none; }
    .gz-accordion__item:last-child { border-bottom: 0; }
    .gz-accordion__trigger, .gz-accordion__trigger:is(:hover, [data-state="open"]) { background: none; box-shadow: none; }
    .gz-accordion__trigger[data-state="open"] { font-style: italic; }
    .gz-sidebar > .gz-button:not([aria-current="page"], :disabled) { background: transparent; box-shadow: none; }
    .gz-sidebar > .gz-button:not([aria-current="page"], :disabled)::before { display: none; }
    .gz-sidebar > .gz-button[aria-current="page"] { --face: var(--gz-sheet-patch); --rim: var(--gz-paper-scrap-rim); --fg: var(--gz-text); font-style: italic; }
    .gz-inspector, .gz-empty-state, .gz-save { border: 0; border-radius: 18px; background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    .gz-app-shell__bar { border-color: var(--gz-sheet-ink); }
    .gz-split-pane__handle::after { width: 2px; background: var(--gz-sheet-ink); }
    :where(:scope, *).gz-tooltip { border: 0; border-radius: 12px 10px 13px 11px / 11px 13px 10px 12px; background: var(--gz-paper-fibre), var(--gz-tooltip); box-shadow: 0 2px 4px var(--gz-contact); }

    /* ---- Notes: badges, meters, lamps ---- */
    .gz-badge { border: 0; border-radius: 9px 7px 10px 8px / 8px 10px 7px 11px; background: var(--gz-paper-fibre), var(--face); box-shadow: var(--gz-dyed-shadow); text-shadow: none; }
    .gz-badge--outline { background: var(--gz-paper-fibre), var(--gz-sheet); box-shadow: var(--gz-slip-shadow); }
    .gz-avatar { border: 3px solid var(--gz-sheet); border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; box-shadow: 0 0 0 1px rgb(138 79 28 / .22), 0 2px 3px var(--gz-contact); }
    .gz-avatar__fallback { background: var(--gz-paper-fibre), var(--gz-sheet-patch); color: var(--gz-text); }
    .gz-game-key { border: 1px solid var(--gz-sheet-edge); border-radius: 9px 7px 10px 8px / 8px 10px 7px 9px; background: var(--gz-paper-fibre), var(--gz-sheet); box-shadow: 0 2px 2px var(--gz-contact); color: var(--gz-text); }
    .gz-carousel__dot::before { border: 1px solid var(--gz-sheet-edge); background: var(--gz-sheet); }
    .gz-rating__star path { fill: var(--gz-sheet); }
    .gz-rating__lit path { fill: var(--gz-reward); }
    .gz-skeleton { border: 0; background-color: var(--gz-sheet-patch); box-shadow: var(--gz-slip-shadow); }
    .gz-progress, .gz-slider__track, .gz-gauge__bar, .gz-statbar__track, .gz-timer__bar, .gz-bar-chart__track {
      border: 0;
      background: color-mix(in srgb, var(--gz-text) 15%, transparent);
      box-shadow: inset 0 1px 3px rgb(42 20 8 / .34), 0 1px 0 rgb(255 243 218 / .3); /* a slot cut in the paper */
    }
    .gz-progress { height: 10px; }
    .gz-slider__track { height: 8px; }
    .gz-progress__fill, .gz-statbar__fill, .gz-timer__fill, .gz-gauge__bar-fill { border: 0; background-image: var(--gz-paper-fibre); box-shadow: inset 0 0 0 1px rgb(255 243 218 / .28); }
    .gz-slider__range { background: var(--gz-paper-fibre), var(--gz-text); }
    .gz-slider__thumb { width: 24px; height: 24px; border: 1.5px solid var(--gz-sheet-edge); border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; background: var(--gz-paper-fibre), var(--gz-surface-top); box-shadow: inset 0 0 5px rgb(138 79 28 / .3), 0 2px 3px var(--gz-contact); }
    .gz-progress[data-error="true"], .gz-slider[data-error="true"] .gz-slider__track { box-shadow: 0 0 0 2px var(--gz-danger); }
    .gz-stepper__marker { border: 1.5px solid var(--gz-sheet-edge); border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; background-image: var(--gz-paper-fibre); box-shadow: 0 1px 2px var(--gz-contact); }
    .gz-stepper__step:is([data-state="done"], [data-state="current"]) .gz-stepper__marker { border: 0; background-image: var(--gz-paper-fibre); box-shadow: var(--gz-dyed-shadow); }
    .gz-stepper__title { font-style: italic; }
    .gz-gauge__track, .gz-knob__track { stroke: color-mix(in srgb, var(--gz-text) 15%, transparent); }
    .gz-knob__cap { border: 0; border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; background: var(--gz-paper-fibre), var(--gz-sheet); box-shadow: inset 0 0 0 1px rgb(138 79 28 / .26), inset 0 0 8px rgb(138 79 28 / .28), 0 3px 4px var(--gz-contact); }
    .gz-chart__plot { border: 0; background: none; box-shadow: none; }
    .gz-chart__grid { stroke: var(--gz-sheet-ink); }
    .gz-chart__tooltip, .gz-chart__pill { border: 0; background: var(--gz-sheet-patch); box-shadow: none; }
    .gz-status--pill { margin-bottom: 0; border: 0; border-radius: 12px 10px 13px 11px / 11px 13px 10px 12px; background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    .gz-status__lamp { box-shadow: none; }

    /* ---- Calendar and tables: ruled paper ---- */
    .gz-calendar__day, .gz-calendar__nav { border: 0; border-radius: 12px; background: none; box-shadow: none; translate: none; }
    @media (hover: hover) { .gz-calendar__day:hover:not(:disabled), .gz-calendar__nav:hover { translate: none; background: var(--gz-sheet-wash); box-shadow: none; } }
    .gz-calendar__cell:is([data-in-range], [data-range-start], [data-range-end]) { background: var(--gz-sheet-patch); }
    .gz-calendar__day[data-selected][data-marked]::after { box-shadow: none; background: currentColor; }
    .gz-calendar__day[data-today]:not([data-selected]) { box-shadow: inset 0 0 0 1.5px var(--gz-sheet-edge); }
    :scope .gz-calendar__day[data-selected]:not(:disabled) { border: 0; background: var(--gz-primary); color: var(--gz-primary-text); box-shadow: none; translate: none; }
    :is(.gz-table__header, .gz-table__head) { background: none; }
    .gz-table__head { font-style: italic; }
    .gz-table--data .gz-table__cell { background: none; }
    .gz-table--data :is(.gz-table__head, .is-pinned) { background: var(--gz-paper-fibre), var(--gz-paper-veil), var(--gz-paper-fold), var(--gz-sheet); background-blend-mode: normal, normal, soft-light; } /* rows pass under these */
    .gz-table :is(.gz-table__head, .gz-table__row, .gz-table__cell) { border-bottom: 1px solid var(--gz-sheet-ink); }
    .gz-table__footer { background: var(--gz-sheet-wash); box-shadow: inset 0 1px 0 var(--gz-sheet-edge); }
    .gz-table--data .gz-table__body .gz-table__row[data-state="selected"] .gz-table__cell { background: var(--gz-sheet-patch); }
    .gz-dt__select-bar { border-bottom: 1px solid var(--gz-sheet-ink); background: var(--gz-sheet-wash); }

    /* ---- Clock chip ---- */
    .gz-clock[data-variant="chip"] { --sheet-out: 12px; min-height: 44px; padding: 4px 22px 4px 12px; border-radius: 24px; gap: 8px; }
    .gz-clock[data-variant="chip"] :is(.gz-clock__time, .gz-clock__day) { font-size: 1.1rem; }
    .gz-clock__chiptext { display: flex; align-items: baseline; gap: 10px; }

    /* ---- Tool dock and its swatches ---- */
    .gz-tool-dock { padding: 8px 24px; }
    .gz-tool-dock :is(.gz-swatches, .gz-tool-dock__tools) { flex-wrap: nowrap; }
    .gz-tool-dock__more { padding-left: 14px; border-left: 1px solid var(--gz-sheet-ink); }
    @media (max-width: 699px) {
      .gz-tool-dock { padding: 10px 14px; }
      .gz-tool-dock__more { padding: 6px 0 0; border: 0; border-top: 1px solid var(--gz-sheet-ink); }
    }
    .gz-swatch > i { width: 30px; height: 30px; border-radius: 9px; box-shadow: inset 0 0 0 1px rgb(59 38 24 / .3), inset 0 0 8px rgb(59 38 24 / .22); }
    .gz-swatch[data-state="on"] { background: none; }

    /* ---- Websites, shops and bookings ---- */
    /* a torn strip laid across the page; its picture stays inside the box, so a full-width one adds no scrollbar */
    :is(.gz-site-header, .gz-site-footer) { --sheet-out: 0px; }
    .gz-site-header { z-index: 40; padding: 12px 16px 14px; }
    .gz-site-footer { position: relative; padding-top: calc(var(--gz-space-8) + 8px); padding-bottom: calc(var(--gz-space-6) + 8px); padding-inline: max(var(--gz-space-8), (100% - var(--gz-site-width, 100%)) / 2); }
    .gz-site-footer__bottom { border-top: 1px solid var(--gz-sheet-ink); }
    :is(.gz-site-header__link, .gz-site-header__item)[aria-current] { font-style: italic; }
    .gz-prose :where(blockquote:not([class])) { padding: var(--gz-space-3) var(--gz-space-4); border: 0; border-radius: var(--gz-slip-round); background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); color: var(--gz-text); font-style: italic; }
    .gz-prose :where(pre) { border: 0; border-radius: var(--gz-slip-round); background: var(--gz-slip); background-blend-mode: normal, normal, soft-light; box-shadow: var(--gz-slip-shadow); }
    .gz-prose :where(:not(pre) > code) { background: var(--gz-sheet-patch); }
    .gz-prose :where(table:not([class]) :is(th, td)) { border: 0; border-bottom: 1px solid var(--gz-sheet-ink); background: none; }
    .gz-prose :where(hr:not([class])) { border-top: 1px solid var(--gz-sheet-ink); }
    .gz-board { grid-auto-columns: minmax(min(16rem, 85%), 1fr); gap: 34px; padding: 22px 20px 26px; }
    .gz-board__column { --sheet-edge: stretch; border: 0; }
    .gz-board__heading { font-style: italic; }
    .gz-board__list { gap: 10px; }
    .gz-board__drop { margin-block: -7px; }
    .gz-timeline__marker { border: 0; border-radius: 52% 48% 50% 50% / 50% 52% 48% 50%; background-image: var(--gz-paper-fibre); box-shadow: var(--gz-dyed-shadow); }
    .gz-timeline__item:not([data-tone]) .gz-timeline__marker[data-icon] { background-color: var(--gz-sheet-patch); }
    .gz-timeline__item:not(:last-child)::before { width: 1px; background: var(--gz-sheet-edge); }
    .gz-timeline__date, .gz-times__title { font-style: italic; }

    /* ---- Game Kit. A board is one sheet; what lies on it is a patch, a hairline row or bare words ---- */
    :is(.gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill) { padding: 20px; }
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-gameshell__menu--card) :is(.gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-inventory, .gz-character, .gz-gallery) {
      padding: 0;
      background: none;
      box-shadow: none;
    }
    :is(.gz-card, .gz-dialog, .gz-sheet, .gz-popover, .gz-gameshell__menu--card) :is(.gz-ranks, .gz-craft, .gz-quests, .gz-ach, .gz-shop, .gz-skill, .gz-inventory, .gz-character, .gz-gallery)::before { display: none; }
    :is(.gz-ranks__title, .gz-craft__name, .gz-quests__name, .gz-shop__title, .gz-perks__title, .gz-orders__title, .gz-inventory__title, .gz-gallery__title, .gz-daily__title, .gz-iteminfo__name, .gz-character__name) { font-style: italic; }
    /* parts that had a wall, a bevel or a stroke of their own */
    :is(.gz-timer__dial, .gz-clock__tag, .gz-price, .gz-rarity, .gz-currency__add, .gz-scoreboard__row, .gz-combo__badge, .gz-tcard__face,
        .gz-portrait__frame, .gz-character__level, .gz-character__attr, .gz-character__portrait, .gz-minimap, .gz-buffs__buff, .gz-reward__item,
        .gz-plot__tile, .gz-cal__day, .gz-gameshell__strip, .gz-clock__sky, .gz-minimap__view, .gz-orders__pin, .gz-perks__check,
        .gz-shop__ribbon, .gz-shop__badge, .gz-shop__discount, .gz-shop__bonus, .gz-shop__deal, .gz-skill__points, .gz-skill__badge, .gz-skill__zoom,
        .gz-skill__face, .gz-skill__side, .gz-skill__stack, .gz-skill__stage, .gz-skill__tile, .gz-ach__medal, .gz-tcard__head, .gz-tcard__art, .gz-craft__recipe-icon, .gz-craft__title-icon, .gz-craft__job-icon) {
      box-shadow: none;
      text-shadow: none;
    }
    /* tabs of a board */
    :is(.gz-inventory__tabs, .gz-shop__tabs, .gz-ranks__tabs, .gz-craft__tabs, .gz-gallery__tabs) { padding: 0; background: none; box-shadow: none; }
    :is(.gz-inventory__tab, .gz-shop__tab, .gz-ranks__tab, .gz-craft__tab, .gz-gallery__tab) { min-height: 44px; border: 0; border-radius: 12px; background: none; color: var(--gz-text); }
    :scope :is(.gz-inventory__tab, .gz-shop__tab, .gz-ranks__tab, .gz-craft__tab, .gz-gallery__tab)[aria-selected="true"] { background: var(--gz-sheet-patch); color: var(--gz-text); font-style: italic; box-shadow: none; }
    .gz-inventory__sort { min-height: 44px; border: 0; border-radius: 99px; background: none; box-shadow: inset 0 0 0 1.5px var(--gz-sheet-edge); }
    /* small facts */
    :is(.gz-inventory__cap, .gz-shop__refresh, .gz-orders__refresh, .gz-daily__streak, .gz-craft__time, .gz-ach__pts, .gz-quests__count-pill, .gz-iteminfo__stats, .gz-character__attr, .gz-clock__tag, .gz-perks__level:not([data-new])) {
      border: 0;
      background: var(--gz-sheet-wash);
      color: var(--gz-text);
    }
    :is(.gz-rarity, .gz-perks__tag) { border: 0; background: color-mix(in srgb, var(--rarity, var(--gz-secondary)) 26%, transparent); color: var(--gz-text); }
    :is(.gz-shop__ribbon, .gz-shop__badge, .gz-shop__discount, .gz-shop__bonus, .gz-shop__deal, .gz-perks__level, .gz-craft__ready, .gz-quests__tag, .gz-qtrack__ready, .gz-ranks__you, .gz-ranks__crown, .gz-daily__pill,
        .gz-daily__done, .gz-gallery__badge, .gz-character__level, .gz-currency__add, .gz-dialogue__key, .gz-orders__pin, .gz-skill__points, .gz-perks__check) { border: 0; }
    /* pictures sit straight on the paper */
    :is(.gz-iteminfo__icon, .gz-craft__recipe-icon, .gz-craft__title-icon, .gz-craft__job-icon, .gz-perks__icon, .gz-skill__tile) { border: 0; background: var(--gz-sheet-wash); }
    :is(.gz-ranks__avatar, .gz-quests__giver, .gz-orders__portrait, .gz-dialogue__portrait, .gz-character__portrait) { border: 0; background: var(--gz-sheet-patch); box-shadow: none; }
    /* bars */
    :is(.gz-quests__bar, .gz-quests__row-bar, .gz-ach__meter, .gz-ach__prog, .gz-craft__job-bar, .gz-currency__cap, .gz-slot__meter) { border: 0; background: color-mix(in srgb, var(--gz-text) 15%, transparent); box-shadow: none; }

    /* slots */
    .gz-slot { border: 0; border-radius: 12px; background: var(--gz-sheet-wash); box-shadow: inset 0 0 0 1px var(--gz-sheet-ink); }
    :scope .gz-slot[data-rarity]:not([data-rarity="common"], [data-selected], [data-drop-target]) { box-shadow: inset 0 0 0 1px var(--gz-sheet-ink), inset 0 -4px 0 var(--rarity); }
    .gz-slot__qty { color: var(--gz-text); font-weight: 700; -webkit-text-stroke: 3px var(--gz-sheet); }
    .gz-slot__corner { background: var(--gz-text); color: var(--gz-surface-top); }
    :scope .gz-slot[data-selected] { translate: none; background: var(--gz-sheet-patch); box-shadow: 0 0 0 2px var(--gz-text); }
    :scope .gz-slot[data-drop-target] { box-shadow: 0 0 0 3px var(--gz-primary); }
    :scope .gz-slot[data-locked] { background: none; box-shadow: inset 0 0 0 1px var(--gz-sheet-ink); opacity: .75; }

    /* rows between hairlines */
    :scope :is(.gz-ranks__row, .gz-craft__recipe, .gz-quests__row, .gz-dialogue__choice, .gz-craft__job, .gz-ranks__skeleton) { margin: 0; translate: none; border: 0; border-bottom: 1px solid var(--gz-sheet-ink); border-radius: 0; background: none; box-shadow: none; }
    :is(.gz-ranks__rows, .gz-craft__list, .gz-quests__list) { gap: 0; }
    :scope :is(.gz-craft__recipe[aria-selected="true"], .gz-quests__row[data-selected], .gz-ranks__row[data-mine]) { border-radius: 14px; border-bottom-color: transparent; background: var(--gz-sheet-patch); box-shadow: none; }
    @media (hover: hover) { :scope :is(.gz-ranks__row, .gz-craft__recipe, .gz-quests__row, .gz-dialogue__choice):hover:not([aria-disabled], [aria-selected="true"], [data-selected], [data-mine]) { translate: none; border-radius: 14px; background: var(--gz-sheet-wash); } }
    .gz-ach__detail[data-empty] { background: none; }
    :scope .gz-ranks__pin .gz-ranks__row { border: 0; border-radius: 14px; background: var(--gz-sheet-patch); box-shadow: 0 -8px 10px -8px var(--gz-contact); }
    :is(.gz-quests__detail, .gz-craft__bench, .gz-ach__detail, .gz-skill__side, .gz-skill__stack, .gz-skill__stage) { border: 0; border-radius: 18px; background: var(--gz-sheet-wash); box-shadow: none; }
    .gz-skill__panel { background: none; }
    .gz-skill .gz-skill__legend li, .gz-skill__zoom { border: 0; background: var(--gz-sheet-patch); }
    .gz-skill__sheet { background: var(--gz-sheet); }

    /* tiles */
    :is(.gz-ranks__step, .gz-ach__badge, .gz-daily__tile, .gz-shop__item, .gz-gallery__card, .gz-reward__item) { translate: none; border: 0; border-radius: 16px; background: var(--gz-sheet-wash); box-shadow: none; }
    :is(.gz-ach__badge[data-state="locked"], .gz-gallery__card[data-locked], .gz-daily__tile:is([data-state="claimed"], [data-state="missed"]), .gz-shop__item:is([data-sold-out], [data-disabled])) { background: none; box-shadow: inset 0 0 0 1px var(--gz-sheet-ink); }
    :is(.gz-daily__tile[data-state="today"], .gz-ach__badge[data-selected], [data-place="1"] > .gz-ranks__step) { background: var(--gz-sheet-patch); box-shadow: inset 0 0 0 1.5px var(--gz-text); }
    @media (hover: hover) { :is(.gz-ach__badge, .gz-gallery__card, .gz-shop__item, .gz-daily__tile):hover { translate: none; } }

    :is(.gz-orders__reward, .gz-skill__desc, .gz-map__index > li + li, .gz-map__panel-desc, .gz-map__steps) { border-top: 1px solid; border-color: var(--gz-sheet-ink); }
    /* loose sheets: a card to pick, a note on the board, a purse */
    :is(.gz-perks__card, .gz-orders__note) { border: 0; }
    :scope .gz-perks__card[data-selected] { --sheet: var(--gz-sheet-patch); translate: 0 -6px; box-shadow: none; }
    .gz-perks__card[data-selected] .gz-perks__check { border: 0; }
    /* a chip is too short for a torn edge: a plain round scrap */
    :is(.gz-currency, .gz-timer[data-variant="chip"]) { border: 0; border-radius: 99px; background: var(--gz-sheet); box-shadow: 0 2px 4px var(--gz-contact); }
    .gz-rwd { border: 0; background: var(--gz-sheet-patch); }
    :scope .gz-currency[data-alert] { background: var(--gz-danger); }
    .gz-gameshell__menu--card .gz-currency, .gz-shop .gz-currency { background: var(--gz-sheet-wash); box-shadow: none; }
    .gz-dialogue__name { border: 0; background: var(--gz-sheet-patch); color: var(--gz-text); box-shadow: none; font-style: italic; }
    /* The tear of a slip is drawn on the element itself, since an <input> has no ::before: the picture hangs 12px outside the box,
       and a plain spread of the same paper gives it something to cut. Focus and error are ruled inside, where the tear cannot cut them. */
    @supports (-webkit-mask-box-image: none) {
      :is(.gz-input, .gz-textarea, .gz-select, .gz-dt__facet, .gz-toggle-group, .gz-tabs__list, .gz-toggle, .gz-radio-card, .gz-inspector, .gz-empty-state, .gz-save), .gz-input.gz-dropzone, .gz-prose :where(blockquote:not([class]), pre) {
        --gz-slip-shadow: 0 0 0 var(--gz-slip-out, 12px) var(--slip-face, var(--gz-sheet));
        border: 1px solid transparent;
        border-radius: 22px;
        border-image: var(--gz-slip-rim, var(--gz-paper-rim) 56 / var(--gz-paper-corner) / 12px stretch);
        -webkit-mask: var(--gz-slip-bars, linear-gradient(#000 0 0) center / calc(100% + 10px - .61 * var(--gz-paper-corner)) calc(100% - 1.9 * var(--gz-paper-corner)) no-repeat border-box, linear-gradient(#000 0 0) center / calc(100% - 1.9 * var(--gz-paper-corner)) calc(100% + 10px - .61 * var(--gz-paper-corner)) no-repeat border-box);
        -webkit-mask-box-image: var(--gz-slip-tear, var(--gz-paper-sheet) 56 fill / var(--gz-paper-corner) / 12px stretch);
      }
      :scope :is(.gz-input, .gz-textarea, .gz-select):is(:focus, [data-force="focus"]), .gz-input-group:has(.gz-input-group__control:focus) { --slip-face: var(--gz-surface-top); outline-offset: -6px; }
      :scope :is(.gz-input, .gz-textarea, .gz-select)[aria-invalid="true"], .gz-input-group:has(.gz-input-group__control[aria-invalid="true"]) { outline: 2px solid var(--gz-danger); outline-offset: -6px; box-shadow: var(--gz-slip-shadow); }
      .gz-radio-card:has([data-state="checked"]), .gz-toggle[data-state="on"] { --slip-face: var(--gz-sheet-patch); }
      .gz-input-group__control:focus { outline: 0; }
      :is(.gz-dt__facet, .gz-toggle) { /* short ones use a button's scrap: a sheet's four waves need 200px */
        --cut: min(50%, max(36px, (97px - 100%) * 99));
        --gz-slip-out: 9px;
        border-image: var(--gz-paper-scrap-rim) 36 / var(--cut) / 9px stretch;
        -webkit-mask: linear-gradient(#000 0 0) center / calc(100% + 10px - .7 * var(--cut)) calc(100% - 1.9 * var(--cut)) no-repeat border-box;
        -webkit-mask-box-image: var(--gz-paper-scrap) 36 fill / var(--cut) / 9px stretch;
      }
      :is(.gz-toggle-group, .gz-tool-dock, .gz-swatches) .gz-toggle, .gz-input-group__control { border-image: none; -webkit-mask: none; -webkit-mask-box-image: none; }
      :is(.gz-toggle-group, .gz-tool-dock, .gz-swatches) .gz-toggle:not(.gz-swatch) { border-radius: 14px 12px 15px 13px / 13px 15px 12px 14px; }
      :is(.gz-toggle, .gz-dt__facet, .gz-select):focus-visible, .gz-radio-card:has(:focus-visible) { outline-offset: -5px; }
      .gz-toggle[data-error="true"] { outline: 2px solid var(--gz-danger); outline-offset: -5px; }
      :is(.gz-textarea, textarea.gz-input:not(.gz-input-group__control)) { padding: 14px 18px; }
      .gz-inspector { padding: 20px; }
      /* the smallest pieces take the corners of a button's scrap, at half its size */
      :is(.gz-status--pill, .gz-badge, .gz-game-key, .gz-otp__slot) {
        --cut: min(50%, 18px);
        --out: 5px;
        border: 1px solid transparent;
        border-image: var(--rim, var(--gz-paper-scrap-rim)) 36 / var(--cut) / var(--out) stretch;
        -webkit-mask: linear-gradient(#000 0 0) center / calc(100% + 6px - .7 * var(--cut)) calc(100% - 1.9 * var(--cut)) no-repeat border-box;
        -webkit-mask-box-image: var(--gz-paper-scrap) 36 fill / var(--cut) / var(--out) stretch;
      }
      .gz-otp__slot { --cut: min(50%, 32px); --out: 8px; }
      .gz-status--pill[data-selected="true"] { outline: 2px solid var(--gz-ring); outline-offset: -3px; }
      :is(.gz-status--pill, .gz-game-key, .gz-badge--outline) { box-shadow: 0 0 0 5px var(--gz-sheet); }
      .gz-badge:not(.gz-badge--outline) { --rim: var(--gz-paper-dyed-rim); box-shadow: 0 0 0 5px var(--face); }
    }

    @media (prefers-reduced-motion: reduce) { .gz-button, .gz-toggle { transition: none; } }
  }
}

/* ==========================================================================
   Goozz UI — Pencil material: every component is drawn in coloured pencil on paper
   <html data-material="pencil">  (or any section; nested data-material="plastic" or "glass" switches back)
   Per component (not an overlay):
   - outline: coloured pencil in the component's own hue, doubled, and hand-wobbled (SVG displacement, ~1px)
   - fill: crayon strokes in the SAME hue (a neutral-grey layer multiplied onto the component colour), paper tooth on pale ones
   - shading: pencil hatching along the bottom edge, like the illustrations
   - wall: smooth clay under the sheet (no hatching)
   Works alone (CSS-only look). The painter (@goozz-ui/ui/pencil) upgrades it: each component gets its own canvas
   drawing in [data-paper-art].
   ========================================================================== */

[data-material="pencil"]:not(#_) {
  --paper-line: color-mix(in srgb, var(--gz-surface-wall) 50%, var(--gz-outline));   /* the pencil of plain parts */
  --gz-paper-sheen: linear-gradient(180deg, rgb(255 255 255 / .34), rgb(255 255 255 / .06) 38%, rgb(255 255 255 / 0) 60%);
  /* three hand-wobble variants: neighbours cycle through them so repeated tiles never share one outline */
  --gz-paper-wobble-a: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='w' x='-4%25' y='-12%25' width='108%25' height='160%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.017' numOctaves='2' seed='3' result='n'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='n' scale='2.2' xChannelSelector='R' yChannelSelector='G'/%3E%3C/filter%3E%3C/svg%3E#w");
  --gz-paper-wobble-b: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='w' x='-4%25' y='-12%25' width='108%25' height='160%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.02' numOctaves='2' seed='11' result='n'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='n' scale='2.2' xChannelSelector='R' yChannelSelector='G'/%3E%3C/filter%3E%3C/svg%3E#w");
  --gz-paper-wobble-c: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='w' x='-4%25' y='-12%25' width='108%25' height='160%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.014' numOctaves='2' seed='23' result='n'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='n' scale='2.2' xChannelSelector='R' yChannelSelector='G'/%3E%3C/filter%3E%3C/svg%3E#w");
  /* pencil outline colour: same family as the palette, never black (hex per palette below, for Goozz Spatial) */
  --gz-outline: color-mix(in srgb, var(--gz-outline-soft) 80%, var(--gz-surface-wall));
  --gz-depth-lift: 6px;
  --gz-depth-lift-hover: 8px;
  /* paper has no gloss: no satin dome, no glint, no rim light, no bevel lip (2D and Goozz Spatial both read these) */
  --gz-shadow-plastic: none;
  --gz-shadow-specular: none;
  --gz-shadow-rim: inset 0 0 0 transparent;
  --gz-shadow-bevel: inset 0 0 0 transparent;
}

/* Static hex pencil colour per palette (= outline-soft 80% + surface-wall 20%). Needed because Goozz Spatial parses token values with THREE.Color, which cannot read color-mix(). */
:is([data-palette="village"] [data-material="pencil"], [data-material="pencil"][data-palette="village"]):not(#_) { --gz-outline: #976B48; }
:is([data-palette="meadow"] [data-material="pencil"], [data-material="pencil"][data-palette="meadow"]):not(#_) { --gz-outline: #778750; }
:is([data-palette="lotus"] [data-material="pencil"], [data-material="pencil"][data-palette="lotus"]):not(#_) { --gz-outline: #9D6975; }
:is([data-palette="river"] [data-material="pencil"], [data-material="pencil"][data-palette="river"]):not(#_) { --gz-outline: #678292; }
:is([data-palette="lantern"] [data-material="pencil"], [data-material="pencil"][data-palette="lantern"]):not(#_) { --gz-outline: #3F3858; }
:is([data-palette="white"] [data-material="pencil"], [data-material="pencil"][data-palette="white"]):not(#_) { --gz-outline: #7F7F7F; }
:is([data-palette="black"] [data-material="pencil"], [data-material="pencil"][data-palette="black"]):not(#_) { --gz-outline: #5F5F5F; }
/* Dark palettes: nothing to lift here. The painter draws dark sheets on a dark paper (sheetFor in src/pencil/contrast.ts), so
   the grain never lights up under the text: --gz-text-muted keeps the palette's own value (checked by scripts/check-paper-pixels.mjs). */

/* A section switched back to plastic or glass inside paper: the paper tokens above are custom properties and inherit, so the
   kit's own values are written again here. Zero specificity (:where): a palette or material rule on the element itself still
   wins; only the inherited paper value loses. The values are tokens.css's :root and per-palette blocks (tests/pencil-css.test.mjs). */
:where([data-material="pencil"] :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) {
  --gz-depth-lift: 7px;
  --gz-depth-lift-hover: 9px;
  --gz-shadow-plastic: linear-gradient(166deg, rgb(255 255 255 / 0.36) 0%, rgb(255 255 255 / 0.14) 32%, rgb(255 255 255 / 0.02) 56%, rgb(0 0 0 / 0.11) 100%);
  --gz-shadow-rim: inset 0 2px 0 rgb(255 255 255 / 0.65), inset 0 6px 10px -4px rgb(255 255 255 / 0.24);
  --gz-shadow-bevel: inset 0 -4px 0 rgb(0 0 0 / 0.18), inset 0 -10px 12px -8px rgb(0 0 0 / 0.14);
  --gz-shadow-specular: linear-gradient(90deg, rgb(255 255 255 / 0.72) 0%, rgb(255 255 255 / 0.36) 72%, transparent 100%);
  --gz-outline: #5A3A28;
}
@media (prefers-color-scheme: dark) { :where(:root:not([data-theme]):not([data-palette]) [data-material="pencil"] :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #0C0A14; } }
:where(:root[data-theme="dark"]:not([data-palette]) [data-material="pencil"] :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #0C0A14; }
:where(:is([data-palette="village"] [data-material="pencil"], [data-material="pencil"][data-palette="village"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #5A3A28; }
:where(:is([data-palette="meadow"] [data-material="pencil"], [data-material="pencil"][data-palette="meadow"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #3B4724; }
:where(:is([data-palette="lotus"] [data-material="pencil"], [data-material="pencil"][data-palette="lotus"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #5B2E3C; }
:where(:is([data-palette="river"] [data-material="pencil"], [data-material="pencil"][data-palette="river"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #2B4150; }
:where(:is([data-palette="lantern"] [data-material="pencil"], [data-material="pencil"][data-palette="lantern"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #0C0A14; }
:where(:is([data-palette="white"] [data-material="pencil"], [data-material="pencil"][data-palette="white"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #1F1F1F; }
:where(:is([data-palette="black"] [data-material="pencil"], [data-material="pencil"][data-palette="black"]) :is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"])) { --gz-outline: #474747; }

@layer components {
  @scope ([data-material="pencil"]) to ([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"]) {

    /* Every component is drawn by the painter (src/pencil/painter.ts: dense pencil fill, a hand-drawn outline, a clay wall) and
       its drawing replaces the face, the border and the wall (see [data-paper-art] below). What is written here is what the
       drawing does not cover: the shape the painter traces (radius), the wobble of an undrawn component, plain paper for the
       small parts that are not components, and the states (hover, press) that move a drawn piece. No crayon tile is laid over a
       component: a tiled PNG repeats and reads as rain. */

    /* ---- wobble: components the painter has not drawn (yet, or without the script) ---- */
    :is(.gz-button:not(.gz-button--ghost), .gz-card, .gz-dialog, .gz-popover, .gz-toast, .gz-menu, .gz-sheet, .gz-alert, .gz-badge,
        .gz-input, .gz-textarea, .gz-select, .gz-iteminfo, .gz-orders__note, .gz-slot, .gz-reward__item, .gz-currency, .gz-daily, .gz-daily__tile,
        .gz-craft__recipe, .gz-quests__row, .gz-ach__badge, .gz-dialogue__choice, .gz-plot__tile, .gz-cal, .gz-qtrack, .gz-gameshell__panel, .gz-gauge) { filter: var(--gz-paper-wobble-a); }
    :is(.gz-button, .gz-card, .gz-slot, .gz-daily__tile, .gz-craft__recipe, .gz-quests__row, .gz-ach__badge, .gz-reward__item, .gz-badge, .gz-plot__tile):nth-child(3n+2) { filter: var(--gz-paper-wobble-b); }
    :is(.gz-button, .gz-card, .gz-slot, .gz-daily__tile, .gz-craft__recipe, .gz-quests__row, .gz-ach__badge, .gz-reward__item, .gz-badge, .gz-plot__tile):nth-child(3n) { filter: var(--gz-paper-wobble-c); }

    /* ---- Button: the painter draws it; undrawn, a pastel sheet with a pencil line and a clay wall ---- */
    .gz-button:where(:not(.gz-button--ghost)) {
      --paper-face: color-mix(in srgb, var(--face) 93%, rgb(255 255 255));
      --paper-line: color-mix(in srgb, var(--face) 56%, var(--gz-outline));
      --paper-wall: color-mix(in srgb, var(--wall) 62%, var(--face));
      border: 2.5px solid var(--paper-line);
      border-radius: 15px;
      background-color: var(--paper-face);
      text-shadow: none;
      box-shadow:
        0 0 0 1.5px color-mix(in srgb, var(--paper-line) 30%, transparent),   /* second pencil line */
        0 var(--lift) 0 var(--paper-wall),
        0 calc(var(--lift) + 10px) 18px -7px var(--gz-contact);
    }
    .gz-button::before { display: none; }
    .gz-button[data-force="hover"] { translate: 0 -2px; rotate: -.5deg; }
    @media (hover: hover) { .gz-button:hover:not(:disabled) { translate: 0 -2px; rotate: -.5deg; } }
    .gz-button:active:not(:disabled), .gz-button[data-force="active"] {
      rotate: 0deg;
      box-shadow: inset 0 3px 6px -2px rgb(120 40 60 / .3), 0 1px 0 var(--paper-wall);
    }

    /* ---- Ghost button: no sheet at rest; hover and press colour a pencil patch under the label, not plastic's flat
       pill with a sunken well (components.css restyles both states, so both are drawn here) ---- */
    .gz-button--ghost[data-force="hover"] {
      border-radius: 15px;
      background-color: color-mix(in srgb, var(--gz-secondary) 32%, transparent);
      background-image: none;
      box-shadow: none;
      rotate: -.5deg;
    }
    @media (hover: hover) {
      .gz-button--ghost:hover:not(:disabled) {
        border-radius: 15px;
        background-color: color-mix(in srgb, var(--gz-secondary) 32%, transparent);
        background-image: none;
        box-shadow: none;
        rotate: -.5deg;
      }
    }
    .gz-button--ghost:active:not(:disabled), .gz-button--ghost[data-force="active"] {
      border-radius: 15px;
      background-color: color-mix(in srgb, var(--gz-secondary) 58%, transparent);
      background-image: none;
      box-shadow: inset 0 2px 5px -2px rgb(120 40 60 / .28);
      translate: 0 1px;
      rotate: 0deg;
    }

    /* ---- Site header and footer: one pencil line, no sheet; prose blocks take the pencil colour ---- */
    .gz-site-header, .gz-site-footer, .gz-site-footer__bottom { border-width: 0; border-color: color-mix(in srgb, var(--gz-text) 30%, var(--paper-line)); }
    .gz-site-header { border-block-end-width: var(--gz-border-thin); }
    .gz-site-footer, .gz-site-footer__bottom { border-block-start-width: var(--gz-border-thin); }
    .gz-prose :where(pre, blockquote:not([class]), hr:not([class])) { border-color: color-mix(in srgb, var(--gz-text) 30%, var(--paper-line)); }

    /* ---- Photo tiles: the frame is drawn around the picture, not over it ---- */
    .gz-photos__thumb { overflow: visible; padding: 6px; }

    /* ---- Carousel dots are too small to draw: a plain pencil ring ---- */
    .gz-carousel__dot::before { border-width: 1.5px; }

    /* ---- The shapes the painter traces: its outline follows the element's own radius ---- */
    :is(.gz-card, .gz-dialog, .gz-popover, .gz-toast, .gz-menu, .gz-sheet, .gz-alert, .gz-select, .gz-iteminfo, .gz-daily, .gz-gauge, .gz-accordion__item) { border-width: 2.5px; border-radius: 19px; }
    :is(.gz-input, .gz-textarea) { border-width: 2px 2px 3px 2px; border-radius: 13px; }
    /* the drawing has no state: focus, invalid and disabled are told by the outline around it */
    .gz-input:focus-visible, .gz-input[data-force="focus"], .gz-textarea:focus-visible { outline: 1px dashed var(--gz-text); outline-offset: -4px; }
    .gz-input-group:has(.gz-input-group__control:focus-visible), .gz-dropzone:is([data-over], :has(:focus-visible)) { outline: 1px dashed var(--gz-text); outline-offset: -4px; }
    /* invalid: one frame. The painter draws the field's pencil line in the danger colour (src/pencil/painter.ts), so no
       outline is added around it (that read as a double border); undrawn, components.css already turns the border red.
       Focus on an invalid field keeps the one dashed ring, in the danger colour, so the states never stack. */
    :is(.gz-input, .gz-textarea)[aria-invalid="true"]:is(:focus-visible, [data-force="focus"]) { outline-color: var(--gz-danger); }
    /* disabled: the drawing is the same as an enabled field's, so the field fades and loses its caret cursor */
    :is(.gz-input, .gz-textarea):disabled { opacity: 0.6; cursor: not-allowed; }
    /* a number field: one number on its own, so Goozz Paper's figures take their natural width ("12", not "1 2") */
    .gz-input[type="number"] { font-variant-numeric: proportional-nums; }
    /* a switch that is on: the painter takes a gradient's stops' average, and plastic's track runs from a near-black green, so
       on a dark palette the drawn track came out olive. Its one colour is the bright success green, as a ticked box's is. */
    .gz-switch[data-state="checked"] { background: var(--gz-success-bright); }
    .gz-orders__note { border-radius: 7px; }
    :is(.gz-slot, .gz-reward__item, .gz-tcard__art) { border-radius: 14px; }
    .gz-badge { border-width: 2px; border-radius: 10px; }
    /* a collectible card's frame is its element's colour (plastic paints it as a gradient into the outline colour: the painter would average that to grey) */
    /* on a dark sheet the full frame colour is too light behind the foot's text */
    .gz-tcard__front { background: light-dark(var(--frame), color-mix(in srgb, var(--element) 30%, var(--gz-surface-top))); }
    .gz-tcard__back { background: var(--gz-primary); }
    .gz-tcard__foil, .gz-tcard__glare { display: none; }   /* foil and glare are plastic gloss and specular */
    .gz-avatar__fallback { background-image: none; }

    /* ---- Plain paper: the small parts of a drawn component are not components. They sit flat on its sheet: no wall, no gloss,
       no well, no tile; only a state (hover, selected, open) is a flat pencil patch. ---- */
    :is(.gz-table__header, .gz-table__head, .gz-table__footer, .gz-table__row, .gz-table--data .gz-table__cell) { background: transparent; box-shadow: none; }
    .gz-table__head, .gz-table__header { border-bottom-color: var(--paper-line); }
    .gz-table__footer { box-shadow: none; border-top: 2px solid var(--paper-line); }
    .gz-table--data :is(.is-pinned-edge-start, .is-pinned-edge-end) { box-shadow: none; }
    @media (hover: hover) { .gz-table__body .gz-table__row:hover, .gz-table--data .gz-table__body .gz-table__row:hover .gz-table__cell { background: color-mix(in srgb, var(--gz-secondary) 30%, transparent); } }
    .gz-table__row[data-state="selected"], .gz-table--data .gz-table__row[data-state="selected"] .gz-table__cell { background: color-mix(in srgb, var(--gz-reward) 28%, transparent); }
    @media (hover: hover) { .gz-calendar__day:hover:not(:disabled) { border-color: transparent; translate: 0 -1px; box-shadow: none; background-color: color-mix(in srgb, var(--gz-secondary) 34%, transparent); } }
    .gz-calendar__day[data-today], .gz-calendar__day[data-selected] { border-color: transparent; box-shadow: none; translate: none; }
    @media (hover: hover) { .gz-select:hover:not(:disabled) { translate: 0 -1px; } }
    .gz-menu__item { background: none; box-shadow: none; }
    .gz-menu__item[data-highlighted] {
      border-color: transparent; border-radius: 10px; translate: none; box-shadow: none; color: var(--gz-text);
      background-color: color-mix(in srgb, var(--gz-text) 10%, transparent);
    }
    @media (hover: hover) {
      .gz-menu__item:hover:not([data-disabled]) {
        border-color: transparent; border-radius: 10px; translate: none; box-shadow: none; color: var(--gz-text);
        background-color: color-mix(in srgb, var(--gz-text) 10%, transparent);
      }
    }
    .gz-menu__item--danger { color: var(--gz-danger-ink); }
    .gz-menu__item--danger[data-highlighted] {
      color: var(--gz-danger-ink); background-color: color-mix(in srgb, var(--gz-danger) 22%, transparent);
    }
    @media (hover: hover) {
      .gz-menu__item--danger:hover:not([data-disabled]) {
        color: var(--gz-danger-ink); background-color: color-mix(in srgb, var(--gz-danger) 22%, transparent);
      }
    }
    .gz-accordion__trigger { background: transparent; box-shadow: none; }
    .gz-accordion__trigger[data-state="open"] { background-image: none; background-color: color-mix(in srgb, var(--gz-secondary) 30%, transparent); }
    @media (hover: hover) { .gz-accordion__trigger:hover { background-image: none; background-color: color-mix(in srgb, var(--gz-secondary) 30%, transparent); } }
    .gz-accordion__trigger[data-state="open"] { box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--gz-outline) 35%, transparent); }
    /* a skill's name is a label, not a surface: a halo keeps it readable over the lines */
    .gz-skill__name { background: none; text-shadow: 0 0 2px var(--gz-surface-sunken), 0 0 3px var(--gz-surface-sunken), 0 0 4px var(--gz-surface-sunken), 0 0 6px var(--gz-surface-sunken); }
    /* a unit plate's side (ally, enemy) is an inset ring the drawing replaces: the drawn disc carries its tint */
    .gz-plate__face { background: color-mix(in srgb, var(--side) 45%, var(--gz-surface-top)); }
    /* a pass tile's rarity is its border colour, which the drawing replaces: the drawn tile carries the tint */
    .gz-pass > li[data-state] .gz-pass__tile { background: color-mix(in srgb, var(--rarity, var(--gz-surface-top)) 30%, var(--gz-surface-top)); }
    /* an ability's key and pill write their text in ::before, which the drawing takes: ::after writes it instead */
    .gz-ability [data-paper-art][data-text]::after { content: attr(data-text); }
    .gz-orders__time[data-urgent] { filter: none !important; }   /* the glint is a gloss on plastic; urgent stays red ink (!important: it beats the animation) */
    .gz-gauge[data-selected="true"] { outline: 3px solid var(--gz-ring); outline-offset: 3px; }
    /* the stage a game draws in is a plain frame: a pencil line, no wall */
    .gz-gameshell { border-color: var(--paper-line); box-shadow: none; }
    .gz-map { box-shadow: none; }   /* the sheet lies flat: no wall */
    .gz-plot__crop--withered { filter: grayscale(.85); }
    .gz-gameshell__panel, .gz-gameshell__menu--card { background-image: linear-gradient(180deg, var(--gz-surface-top), var(--gz-surface)); }
  }
}

@media (prefers-reduced-motion: reduce) { [data-material="pencil"] .gz-button { transition: none; } }

/* ==========================================================================
   JS-painted mode (the painter, @goozz-ui/ui/pencil). Without the script everything above still works as a CSS-only look.
   With it, each component's own canvas drawing (wash + crayon strokes + pencil outline + clay wall) becomes its ::before.
   ========================================================================== */
[data-paper-raw] { transition: none !important; }
[data-material="pencil"] [data-paper-art]:not([data-paper-raw]) {
  background: none !important; box-shadow: none !important; border-color: transparent !important; filter: none !important; text-shadow: none !important; isolation: isolate;
}
/* An input or a textarea cannot hold a ::before: its drawing is its own background (no pad, no lift: the outline sits inside the box) */
[data-material="pencil"] [data-paper-art][data-pp-bg]:not([data-paper-raw]) { background: var(--pp-art, none) 0 0 / 100% 100% no-repeat !important; }
[data-material="pencil"] [data-paper-art][data-pp-bg]::before { display: none !important; }
/* A drawn piece's pencil line and wall lie outside its box: nothing may clip them */
[data-material="pencil"] [data-paper-art]:is(.gz-tcard__face, .gz-gallery__card, .gz-accordion__item, .gz-calendar, .gz-inventory, .gz-character) { overflow: visible; }
/* A track keeps its overflow (its fill slides inside it, out of sight): the drawing then stops at its padding box, so the track's border gives way to the drawn outline */
[data-material="pencil"] [data-paper-art]:is(.gz-progress, .gz-statbar__track, .gz-timer__bar) { border-width: 0; }
[data-material="pencil"] [data-paper-art]::before {
  content: "" !important; display: block !important; position: absolute; z-index: -1; pointer-events: none; width: auto; height: auto; transform: none; border-radius: 0;
  left: calc(var(--pp-pad) * -1); top: calc(var(--pp-pad) * -1); right: calc(var(--pp-pad) * -1); bottom: calc((var(--pp-pad) + var(--pp-lift)) * -1);
  background: var(--pp-art, none) 0 0 / 100% 100% no-repeat !important;   /* the drawing itself: a rule the painter adds (data-pp-a), or --pp-art */
}

/* A bottom sheet draws its handle on ::before: the drawing that takes it over must not keep the handle's place */
[data-material="pencil"] .gz-sheet--bottom[data-paper-art]::before { align-self: stretch; margin: 0; border: 0; }

/* ---- per-component randomness from repetition (no CSS random() needed) -------------------------
   Each element gets its position in four co-prime cycles. Together they only repeat every 2*3*5*7 = 210
   siblings, so neighbours never look alike (the "cicada principle"). The painter turns the combination into
   its own pencil: slightly different hue/chroma, hand pressure and stroke angle.
   Not inherited, so a child never copies its parent's pick.
   Knobs: --pp-ink (0.1-1, how hard the pencil presses; lower = lighter, content stands out)
          --pp-random (0 = identical components, 1 = default, 2 = wilder), --pp-seed (any integer, reshuffle) */
@property --pp-r2 { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --pp-r3 { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --pp-r5 { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --pp-r7 { syntax: "<number>"; inherits: false; initial-value: 0; }
[data-material="pencil"] :nth-child(2n)   { --pp-r2: 1; }
[data-material="pencil"] :nth-child(3n+1) { --pp-r3: 1; }
[data-material="pencil"] :nth-child(3n+2) { --pp-r3: 2; }
[data-material="pencil"] :nth-child(5n+1) { --pp-r5: 1; }
[data-material="pencil"] :nth-child(5n+2) { --pp-r5: 2; }
[data-material="pencil"] :nth-child(5n+3) { --pp-r5: 3; }
[data-material="pencil"] :nth-child(5n+4) { --pp-r5: 4; }
[data-material="pencil"] :nth-child(7n+1) { --pp-r7: 1; }
[data-material="pencil"] :nth-child(7n+2) { --pp-r7: 2; }
[data-material="pencil"] :nth-child(7n+3) { --pp-r7: 3; }
[data-material="pencil"] :nth-child(7n+4) { --pp-r7: 4; }
[data-material="pencil"] :nth-child(7n+5) { --pp-r7: 5; }
[data-material="pencil"] :nth-child(7n+6) { --pp-r7: 6; }

/* ---- motion: components are drawn in front of you (the painter plays the drawing back, see MOTION in src/pencil/grain.ts) -----------
   Off by default (initPaperPencil draws everything at once); opt in with initPaperPencil(root, { motion }) or per area (most specific wins):
     data-pp-motion="cartoon | draw | none"   on the element or any ancestor
     --pp-motion: cartoon | draw | none        in CSS (inherited)
     initPaperPencil(root, { motion: 'cartoon' | 'draw' | 'none' })   the page default
   cartoon = on twos (12 steps a second), a pencil draws, line boil, lands with squash & stretch
   The pencil (cartoon) can be toggled on its own: data-pp-pencil="show | none", --pp-pencil: show | none,
     initPaperPencil(root, { pencil: true | false }); without it the drawing plays the same.
   draw    = same drawing order, smooth, no pencil, no landing
   Works with the kit's own motion: never sets \`animation\`, \`transition\` or \`scale\` on the component (Web Animations,
   composited); follows the kit's --gz-motion-base (slower kit = slower drawing, 0ms = off); off with prefers-reduced-motion.
   --pp-speed: 4 slows it down for review.
   States: data-pp-wait = painted, waiting for its turn (in view, its container mostly drawn); data-pp-drawing = drawing. */
@property --pp-c { syntax: "<number>"; inherits: true; initial-value: 1; }
[data-material="pencil"] [data-pp-wait] { visibility: hidden; }
[data-material="pencil"] :is([data-pp-wait], [data-pp-snap]) { transition: none !important; }   /* one frame: the kit's plastic shadow must not fade out in front of the drawing */
[data-material="pencil"] [data-pp-drawing="enter"] { color: color-mix(in srgb, currentColor calc(var(--pp-c, 1) * 100%), transparent); }
[data-material="pencil"] [data-pp-drawing="enter"] > :not([data-paper-art]):not([data-pp-wait]) {
  clip-path: inset(-30% calc((1 - var(--pp-c, 1)) * 130% - 30%) -30% -30%);
}
@media (prefers-reduced-motion: reduce) { [data-material="pencil"] [data-pp-wait] { visibility: visible; } }

/* No flash of the plain look before the painter runs: put this in <head> (the second half is the fail-safe: if the painter
   never starts, everything shows up after 2.5 s anyway):
     <script>document.documentElement.classList.add('pp-motion');setTimeout(function(){if(!window.__ppReady)document.documentElement.classList.remove('pp-motion')},2500)<\/script>
   A section switched back to plastic or glass inside a paper page is never held.
   Only visibility is touched here: the kit's own entrance animations stay as they are (the painter holds them while a piece
   waits, and plays them together with its drawing). */
:is(.pp-motion[data-material="pencil"], .pp-motion [data-material="pencil"]) :is(.gz-button:not(.gz-button--ghost), .gz-card, .gz-gauge, .gz-dialog, .gz-popover, .gz-toast, .gz-iteminfo, .gz-daily, .gz-menu, .gz-sheet, .gz-alert, .gz-craft__recipe, .gz-quests__row, .gz-ach__badge, .gz-daily__tile, .gz-dialogue__choice, .gz-orders__note, .gz-reward__item, .gz-slot, .gz-currency, .gz-badge, .gz-status--pill, .gz-character__level, .gz-dialogue__name, .gz-timer__fill, .gz-gauge__bar-fill):not([data-paper-art]):not([data-pp-wait]):not(:is([data-material="plastic"], [data-material="glass"], [data-material="business"], [data-material="paper"]) *) { visibility: hidden; }
@media (prefers-reduced-motion: reduce) { :is(.pp-motion[data-material="pencil"], .pp-motion [data-material="pencil"]) :is(.gz-button:not(.gz-button--ghost), .gz-card, .gz-gauge, .gz-dialog, .gz-popover, .gz-toast, .gz-iteminfo, .gz-daily, .gz-menu, .gz-sheet, .gz-alert, .gz-craft__recipe, .gz-quests__row, .gz-ach__badge, .gz-daily__tile, .gz-dialogue__choice, .gz-orders__note, .gz-reward__item, .gz-slot, .gz-currency, .gz-badge, .gz-status--pill, .gz-character__level, .gz-dialogue__name, .gz-timer__fill, .gz-gauge__bar-fill):not([data-paper-art]) { visibility: visible; } }

/* Keep density and elevation local so a nested material gets its own defaults. */
@layer components {
  @scope ([data-material="business"]) to ([data-material]:not([data-material="business"])) {
    .gz-icon[data-gz-glyph]:not([data-gz-glyph="DotsGlyph"]) { stroke-width: 2; } /* the dots are their stroke */
    .gz-select > .gz-icon { width: 16px; height: 16px; }

    :scope { accent-color: var(--gz-primary); }

    /* A portalled panel can itself be the scope root. */
    :where(:scope, *):where([class^="gz-"], [class*=" gz-"]) {
      --gz-radius-sm: 4px;
      --gz-radius-md: 6px;
      --gz-radius-lg: 10px;
      --gz-radius-xl: 12px;
      --gz-border-frame: 1px;
      --gz-depth-lift: 0px;
      --gz-depth-lift-sm: 0px;
      --gz-depth-lift-hover: 0px;
      --gz-depth-press: 0px;
      --gz-feedback-hover-rise: 0px;
      --gz-feedback-press-squash-x: 1;
      --gz-feedback-press-squash-y: 1;
      --gz-motion-ease-spring: ease-out;
      --gz-shadow-plastic: none;
      --gz-shadow-specular: none;
      --gz-shadow-rim: 0 0 transparent;
      --gz-shadow-bevel: 0 0 transparent;
      --gz-shadow-well: 0 0 transparent;
      --gz-border-thick: 1px;
      --gz-border-thin: 1px;
      --gz-motion-ease-bounce: ease-out;
      --gz-business-line: color-mix(in srgb, var(--gz-text) 18%, var(--gz-surface));
      --gz-business-hover: color-mix(in srgb, var(--gz-text) 7%, var(--gz-surface));
      --gz-business-selected: color-mix(in srgb, var(--gz-primary) 12%, var(--gz-surface));
      /* 3:1 for a control's rim, on a card and straight on the page (scripts/check-contrast.mjs) */
      --gz-business-edge: color-mix(in srgb, var(--gz-text) 58%, var(--gz-surface));
      /* washes take the colour of what they lie on, a card or the page */
      --gz-business-track: color-mix(in srgb, var(--gz-text) 15%, transparent);
      --gz-business-wash: color-mix(in srgb, var(--gz-text) 6%, transparent);
      --gz-business-shadow: color-mix(in srgb, var(--gz-contact) 40%, transparent);
      font-variant-numeric: tabular-nums;
    }

    /* Panels share their edge, with extra elevation reserved for overlays. */
    :where(:scope, *):is(.gz-card, .gz-table-wrap, .gz-dt__board, .gz-dialog, .gz-menu, .gz-sheet, .gz-popover,
        .gz-toast, .gz-alert, .gz-calendar, .gz-gauge, .gz-chart, .gz-inventory, .gz-character,
        .gz-gallery, .gz-iteminfo, .gz-shop, .gz-perks, .gz-skill, .gz-craft, .gz-orders, .gz-ranks,
        .gz-quests, .gz-qtrack, .gz-ach, .gz-daily, .gz-dialogue, .gz-cal, .gz-map__panel,
        .gz-gameshell__panel, .gz-gameshell__menu, .gz-scoreboard) {
      margin-bottom: 0;
      border: 1px solid var(--gz-business-line);
      border-radius: 10px;
      background-color: var(--gz-surface);
      background-image: none;
      box-shadow: 0 1px 3px var(--gz-business-shadow);
    }
    :where(:scope, *):is(.gz-dialog, .gz-menu, .gz-sheet, .gz-popover, .gz-toast) {
      box-shadow: 0 8px 24px var(--gz-business-shadow);
    }
    .gz-card--interactive:is(:hover, :active) {
      translate: none;
      border-color: var(--gz-business-edge);
      box-shadow: 0 2px 6px var(--gz-business-shadow);
    }
    .gz-card--interactive:is([aria-checked="true"], [aria-pressed="true"], [aria-selected="true"]) {
      outline: none;
      border-color: var(--gz-business-edge);
      background-color: var(--gz-business-selected);
    }
    .gz-card--interactive:focus-visible { outline: 1px solid var(--gz-text); outline-offset: 2px; }
    .gz-card__title, .gz-dialog__title { font-size: 18px; font-weight: 600; }
    .gz-label, .gz-alert__title, .gz-toast [data-title], .gz-toast__title, .gz-calendar__title { font-size: 14px; font-weight: 600; }
    .gz-hint, .gz-breadcrumb { font-size: 13px; }
    .gz-alert, .gz-toast { background-color: var(--tone, var(--gz-surface)); }
    .gz-alert > :is(svg, img), .gz-toast [data-icon] { width: 18px; height: 18px; }
    :where(:scope, *).gz-tooltip {
      border: 0;
      background: var(--gz-tooltip);
      padding: 6px 10px;
      box-shadow: none;
      font-size: 13px;
      animation: none;
    }
    .gz-popover__arrow { fill: var(--gz-surface); }
    .gz-menu__item, .gz-dt__pop-item { min-height: 34px; font-size: 14px; }
    .gz-menu__search-wrap { border-bottom: 1px solid var(--gz-business-line); }
    .gz-menu__search { height: 36px; border-color: var(--gz-business-line); background: var(--gz-surface); }
    .gz-menu__separator, .gz-separator[data-orientation] { background: var(--gz-business-line); box-shadow: none; }
    .gz-menu__separator, .gz-separator[data-orientation="horizontal"] { height: 1px; }
    .gz-separator[data-orientation="vertical"] { width: 1px; }
    .gz-avatar { border-color: var(--gz-business-line); box-shadow: none; }
    .gz-avatar__fallback { background: var(--gz-secondary); }
    @media (hover: hover) { .gz-avatar:hover { rotate: none; translate: none; } }
    .gz-skeleton { box-shadow: none; border: 0; }

    /* Inputs and buttons */
    :is(.gz-button, .gz-input, .gz-textarea, .gz-select, .gz-dt__facet) {
      margin-bottom: 0;
      border-radius: 6px;
      border: 1px solid var(--gz-business-edge);
      font-size: 14px;
      line-height: 1.4;
      padding-inline: 12px;
      min-height: 36px;
      transition-property: background-color, border-color, filter;
    }
    .gz-button--sm { min-height: 32px; padding-inline: 10px; font-size: 13px; }
    .gz-button--lg { min-height: 44px; padding-inline: 18px; font-size: 16px; }
    .gz-button { border-color: transparent; min-width: 36px; }
    /* Pressed variants change text and surface together. Avoid low-contrast intermediate frames. */
    .gz-button[aria-pressed] { transition-property: border-color, filter; }
    .gz-button--outline { border-color: var(--gz-business-line); }
    .gz-button--icon { width: 36px; padding: 0; }
    .gz-button--icon.gz-button--sm { width: 32px; min-width: 32px; min-height: 32px; }
    .gz-button--icon.gz-button--lg { width: 44px; }
    .gz-button--ghost:is(:hover, :active):not(:disabled) { background: var(--gz-business-hover); border-radius: 6px; }
    .gz-button:is(:disabled, [aria-disabled="true"]):not([data-pending="true"]) {
      border: 1px solid var(--gz-business-line);
      background: var(--gz-business-wash);
      color: color-mix(in srgb, var(--gz-text-muted) 75%, var(--gz-surface));
      filter: none;
    }
    :is(.gz-input, .gz-textarea, .gz-select):disabled, .gz-input-group:has(.gz-input-group__control:disabled), .gz-dropzone:has(:disabled) {
      border: 1px solid var(--gz-business-line);
      background: var(--gz-business-wash);
      opacity: 1;
    }
    .gz-input-group:has(.gz-input-group__control:disabled) .gz-input-group__control { color: var(--gz-text-muted); }
    :scope[data-material] .gz-button:is(:disabled, [aria-disabled="true"]) { box-shadow: none; }
    .gz-button.gz-button--ghost, .gz-button.gz-button--ghost:is(:disabled, [aria-disabled="true"]):not([data-pending="true"]) { border-color: transparent; }
    .gz-button.gz-button--ghost:is(:disabled, [aria-disabled="true"]):not([data-pending="true"]) { background: transparent; }
    /* A filled face is the one main action. Removing something is outlined in red, so the two never look alike. */
    .gz-button.gz-button--destructive:not(:disabled, [aria-disabled="true"]) {
      --face: color-mix(in srgb, var(--gz-danger) 9%, var(--gz-surface));
      --fg: var(--gz-danger-ink);
      border-color: color-mix(in srgb, var(--gz-danger) 72%, var(--gz-surface));
    }
    .gz-button::before, .gz-card::before, .gz-select::before { display: none; }
    :is(.gz-button, .gz-badge) { text-shadow: none; font-weight: 600; }
    /* A badge is a note on a record, not an action: a tint with ink of its own colour. */
    .gz-badge { --ink: 30%; --tint: 30%; padding: 1px 8px; font-size: 12px; } /* pale faces; a badge with no variant is a reward one */
    .gz-badge:is(.gz-badge--primary, .gz-badge--success, .gz-badge--info, .gz-badge--destructive) { --ink: 70%; --tint: 16%; }
    .gz-badge:not(.gz-badge--outline) {
      border: 1px solid color-mix(in srgb, var(--face) calc(var(--tint) + 24%), var(--gz-surface));
      background: color-mix(in srgb, var(--face) var(--tint), var(--gz-surface));
      color: color-mix(in srgb, var(--face) var(--ink), var(--gz-text));
    }
    .gz-badge.gz-badge--outline { border: 1px solid var(--gz-business-line); }
    .gz-input, .gz-textarea { padding-block: 7px; background-color: var(--gz-surface); }
    .gz-input::placeholder { color: var(--gz-text-muted); }
    .gz-input.gz-tags { padding-block: 2px; }
    :scope[data-material] :is(.gz-button, .gz-select, .gz-dt__facet, .gz-badge, .gz-input, .gz-textarea, .gz-checkbox, .gz-toggle) {
      background-image: none;
      box-shadow: none;
      translate: none;
      scale: none;
    }
    .gz-button:not(:disabled, [aria-disabled="true"], .gz-button--ghost) { background: var(--face); }
    @media (hover: hover) { .gz-button:hover:not(:disabled, [aria-disabled="true"]) { filter: brightness(.96); } }
    .gz-button:active:not(:disabled, [aria-disabled="true"]) { filter: brightness(.9); }
    @media (hover: hover) { :is(.gz-input, .gz-textarea, .gz-select, .gz-dt__facet):hover:not(:disabled) { border-color: var(--gz-text); } }
    :scope :is(.gz-input, .gz-textarea, .gz-select):focus {
      outline: none;
      border-color: var(--gz-text);
      background-color: var(--gz-surface-top);
    }
    :scope :is(.gz-input, .gz-textarea, .gz-select)[aria-invalid="true"] { border-color: var(--gz-danger); }
    /* The rim is 1px, so focus and an error add a second one inside it. */
    :scope[data-material] :is(.gz-input, .gz-textarea, .gz-select):is(:focus, [data-force="focus"]),
    :scope[data-material] .gz-input-group:has(.gz-input-group__control:focus) { box-shadow: inset 0 0 0 1px var(--gz-text); }
    :scope[data-material] :is(.gz-input, .gz-textarea, .gz-select)[aria-invalid="true"],
    :scope[data-material] .gz-input-group:has(.gz-input-group__control[aria-invalid="true"]) { box-shadow: inset 0 0 0 1px var(--gz-danger); }
    :is(.gz-button, .gz-checkbox, .gz-dt__facet):focus-visible {
      outline: 1px solid var(--gz-text);
      outline-offset: 2px;
    }
    /* Composed fields */
    .gz-number { grid-template-columns: auto minmax(0, 1fr) auto; gap: 0; }
    .gz-number > .gz-button { border-color: var(--gz-business-edge); border-radius: 6px 0 0 6px; }
    .gz-number > .gz-button:last-child { border-radius: 0 6px 6px 0; }
    .gz-number > * + * { margin-inline-start: -1px; }
    .gz-number > .gz-input { width: calc(100% + 1px); border-radius: 0; }
    .gz-number > :is(:focus, :focus-visible) { position: relative; z-index: 1; }
    .gz-combobox__toggle svg { width: 16px; height: 16px; stroke-width: 2; }
    .gz-menu__indicator svg { stroke-width: 2.2; animation: none; }
    .gz-tags .gz-badge { background: var(--gz-business-hover); border-color: transparent; }
    .gz-input.gz-dropzone { border: 1px dashed var(--gz-business-edge); border-radius: 10px; }
    .gz-input.gz-dropzone[data-over] { border: 1px solid var(--gz-text); background: var(--gz-business-selected); }
    .gz-dropzone > svg { width: 24px; height: 24px; }
    .gz-photos__thumb { border: 1px solid var(--gz-business-edge); box-shadow: none; }
    @media (hover: hover) { button.gz-photos__thumb:hover { translate: none; } }
    .gz-files { gap: 0; }
    .gz-files__item { min-height: 52px; padding-block: 6px; }
    .gz-files__item + .gz-files__item { border-top: 1px solid var(--gz-business-line); }
    .gz-files__item > svg { width: 20px; height: 20px; }
    .gz-rating { --star: 24px; }
    .gz-rating__star path { fill: transparent; stroke: var(--gz-business-edge); }
    .gz-rating__lit path { fill: var(--gz-reward); stroke: color-mix(in srgb, var(--gz-reward) 62%, var(--gz-text)); }
    .gz-spinner { border-width: 2px; }

    /* Choice controls */
    .gz-checkbox, .gz-radio {
      width: 20px;
      height: 20px;
      padding: 0;
      background: var(--gz-surface);
      border-color: var(--gz-business-edge);
      box-shadow: none;
    }
    .gz-checkbox[data-state="checked"], .gz-switch[data-state="checked"] {
      color: var(--gz-primary-text);
      border-color: var(--gz-primary);
      background: var(--gz-primary);
      animation: none;
    }
    .gz-checkbox svg { width: 14px; height: 14px; animation: none; }
    .gz-radio__dot { width: 10px; height: 10px; background: var(--gz-primary); border: 0; box-shadow: none; animation: none; }
    .gz-radio-card { border-color: var(--gz-business-line); box-shadow: none; }
    @media (hover: hover) { .gz-radio-card:hover { translate: none; background: var(--gz-business-hover); } }
    .gz-radio-card:has([data-state="checked"]) { background: var(--gz-business-selected); border-color: var(--gz-business-edge); }
    .gz-switch { width: 38px; height: 22px; padding: 0 2px; box-shadow: none; border-color: var(--gz-business-edge); }
    .gz-switch__thumb { width: 16px; height: 16px; border: 0; background: var(--gz-text); box-shadow: none; translate: none; }
    .gz-switch[data-state="checked"] .gz-switch__thumb { translate: 16px 0; background: var(--gz-primary-text); }
    .gz-switch[data-state]:not([data-pending="true"]) .gz-switch__thumb { animation: none; }
    .gz-switch[data-state="unchecked"] { background: var(--gz-business-track); }
    .gz-switch:disabled:not([data-pending="true"]) { border-style: solid; background-clip: border-box; }
    .gz-switch[data-error="true"], .gz-slider[data-error="true"] .gz-slider__track,
    .gz-progress[data-error="true"] { border: 1px solid var(--gz-danger); box-shadow: none; animation: none; }
    .gz-progress, .gz-slider__track, .gz-gauge__bar, .gz-statbar__track, .gz-timer__bar, .gz-bar-chart__track {
      height: 8px;
      background: var(--gz-business-track);
      border: 0;
      box-shadow: none;
    }
    .gz-progress--sm, .gz-slider__track { height: 6px; }
    .gz-progress__fill, .gz-statbar__fill, .gz-timer__fill, .gz-gauge__bar-fill {
      background-image: none;
      box-shadow: none;
    }
    .gz-progress:not([data-pending="true"]) .gz-progress__fill { animation: none; }
    .gz-progress--success .gz-progress__fill { --fill: var(--gz-success); }
    .gz-slider__range { background: var(--gz-primary); }
    .gz-slider__thumb {
      width: 18px;
      height: 18px;
      border: 2px solid var(--gz-primary);
      background: var(--gz-surface);
      box-shadow: none;
    }
    .gz-slider__thumb:is(:hover, :active) { scale: none; translate: none; border-color: var(--gz-text); }

    /* Steps */
    .gz-stepper__marker { width: 28px; height: 28px; border: 1px solid var(--gz-business-edge); font-size: 13px; font-weight: 600; }
    .gz-stepper__step[data-state="current"] .gz-stepper__marker { border-color: var(--gz-primary); }
    .gz-stepper__step[data-state="done"] .gz-stepper__marker { border-color: var(--gz-success); }
    .gz-stepper__marker svg { width: 14px; height: 14px; stroke-width: 2.4; }
    .gz-stepper__step:not(:last-child)::after { inset: 28px auto 0 13px; width: 2px; background: var(--gz-business-track); }
    .gz-stepper__step[data-state="done"]:not(:last-child)::after { background: var(--gz-success); }
    .gz-stepper__text { padding-top: 4px; }
    .gz-stepper__title { font-size: 14px; font-weight: 600; }
    @container gz-stepper (min-width: 32rem) { .gz-stepper__step:not(:last-child)::after { inset: 13px auto auto 50%; width: 100%; height: 2px; } }

    /* Segments and navigation */
    .gz-tabs__list, .gz-toggle-group { width: fit-content; max-width: 100%; }
    .gz-tabs__list, .gz-toggle-group {
      padding: 4px;
      border: 0;
      background: var(--gz-business-wash);
      box-shadow: none;
    }
    .gz-tabs__trigger, .gz-toggle {
      min-height: 32px;
      min-width: 32px;
      background: transparent;
      border: 0;
      padding-inline: 12px;
      font-size: 14px;
      color: var(--gz-text-muted);
    }
    .gz-tabs__trigger :is(img, svg), .gz-toggle :is(img, svg) { width: 16px; height: 16px; }
    .gz-tool-dock__art > :is(img, svg) { width: 46px; height: 100%; }
    .gz-tabs__trigger[data-state="active"] { translate: none; }
    .gz-tabs__indicator { margin-top: 3px; }
    .gz-tabs__indicator, .gz-tabs__list:not([data-measured]) .gz-tabs__trigger[data-state="active"],
    .gz-toggle[data-state="on"] {
      background: var(--gz-surface);
      border: 0;
      box-shadow: 0 0 0 1px var(--gz-business-line);
      color: var(--gz-text);
    }
    :scope[data-material] .gz-toggle[data-state="on"] { box-shadow: 0 0 0 1px var(--gz-business-line); }
    @media (hover: hover) { .gz-toggle:hover { color: var(--gz-text); } }
    .gz-accordion { gap: 0; }
    .gz-accordion__item { border: 0; border-bottom: 1px solid var(--gz-business-line); border-radius: 0; background: transparent; box-shadow: none; }
    .gz-accordion__trigger { background: transparent; min-height: 44px; padding: 12px 0; font-size: 14px; font-weight: 600; }
    .gz-accordion__trigger:is(:hover, [data-state="open"]) { background: transparent; box-shadow: none; }
    @media (hover: hover) { .gz-accordion__trigger:hover { text-decoration: underline; text-underline-offset: 3px; } }
    .gz-accordion__inner { padding: 0 0 16px; }
    .gz-sidebar { gap: 4px; }
    .gz-sidebar > .gz-button { min-height: 36px; }
    .gz-sidebar > .gz-button:not([aria-current="page"], :disabled) { border-color: transparent; background: transparent; }
    @media (hover: hover) { .gz-sidebar > .gz-button:hover:not([aria-current="page"], :disabled) { background: var(--gz-business-hover); } }
    .gz-sidebar > .gz-button[aria-current="page"], :where(:scope, *).gz-command-palette [role="option"][aria-selected="true"] {
      background: var(--gz-business-selected);
      color: var(--gz-text);
    }
    .gz-inspector, .gz-empty-state { border: 1px solid var(--gz-business-line); border-radius: 10px; background: var(--gz-business-wash); box-shadow: none; }
    .gz-app-shell__bar { border-color: var(--gz-business-line); }
    .gz-split-pane__handle::after { width: 2px; background: var(--gz-business-line); }
    .gz-dashboard, .gz-workspace, .gz-property-grid, .gz-inbox, .gz-onboarding, .gz-bar-chart { font-size: 14px; }
    .gz-metric-card strong { font-weight: 600; }
    .gz-inbox li + li { border-top: 1px solid var(--gz-business-line); padding-top: 8px; }

    /* Calendar and data grids */
    .gz-calendar { padding: 12px; }
    .gz-calendar__row { grid-template-columns: repeat(7, minmax(0, 38px)); }
    .gz-calendar__cell { height: 38px; }
    .gz-calendar__day, .gz-calendar__nav { width: 34px; max-width: 100%; height: 34px; border-radius: 6px; }
    .gz-calendar__nav { margin: 0; border-color: var(--gz-business-line); }
    :scope[data-material] :is(.gz-calendar__day, .gz-calendar__nav) {
      translate: none;
      scale: none;
      animation: none;
      box-shadow: none;
    }
    .gz-calendar__day[data-outside] { color: var(--gz-text-muted); font-weight: 400; }
    .gz-calendar__day[data-marked] { padding-bottom: 6px; line-height: 1; }
    .gz-calendar__day[data-marked]::after { bottom: 3px; width: 4px; height: 4px; margin-left: -2px; box-shadow: none; }
    .gz-calendar__day[data-selected][data-marked]::after { background: var(--gz-primary-text); box-shadow: none; }
    .gz-calendar__cell:is([data-in-range], [data-range-start], [data-range-end]) { background: var(--gz-business-selected); }
    @media (hover: hover) { .gz-calendar__day:hover:not(:disabled), .gz-calendar__nav:hover { background: var(--gz-business-hover); border-color: transparent; } }
    .gz-calendar__day[data-selected]:not(:disabled) { background: var(--gz-primary); color: var(--gz-primary-text); border-color: transparent; }
    .gz-dt__toolbar .gz-button, .gz-dt__size-trigger.gz-select { margin-bottom: 0; }
    .gz-dt__search { flex: 1 1 180px; max-width: 260px; }
    .gz-dt__search .gz-input, .gz-dt__size-trigger.gz-select { min-height: 36px; }
    .gz-dt__select-bar { border-bottom: 1px solid var(--gz-business-line); background: var(--gz-business-selected); }
    @media (hover: hover) { .gz-dt__pop-item:hover, .gz-table--data .gz-table__body .gz-table__row:hover .gz-table__cell { background: var(--gz-business-hover); } }
    .gz-table { font-size: 14px; }
    .gz-table__head { height: 38px; font-weight: 600; background: var(--gz-surface); }
    .gz-table__cell, .gz-table--data .gz-table__cell { height: 40px; padding-block: 6px; }
    .gz-table :is(.gz-table__head, .gz-table__row, .gz-table__cell) {
      border-bottom: 1px solid var(--gz-business-line);
    }
    .gz-table--data .gz-table__body .gz-table__row[data-state="selected"] .gz-table__cell {
      background: var(--gz-business-selected);
    }
    .gz-table__footer { background: var(--gz-business-hover); box-shadow: inset 0 1px 0 var(--gz-business-edge); font-weight: 600; }
    .gz-table--data .is-pinned-edge-start { box-shadow: inset -1px 0 0 var(--gz-business-line); }
    .gz-table--data .is-pinned-edge-end { box-shadow: inset 1px 0 0 var(--gz-business-line); }
    .gz-dt__state { border: 1px dashed var(--gz-business-line); }
    .gz-display {
      max-width: 100%;
      white-space: normal;
      overflow-wrap: anywhere;
      font-weight: 700;
      line-height: 1.12;
      letter-spacing: -.02em;
      color: var(--gz-text);
      -webkit-text-stroke-width: 0;
      text-shadow: none;
    }
    .gz-display--md { font-size: 1.5rem; }
    .gz-display--lg { font-size: 2rem; }
    .gz-display--xl { font-size: clamp(2rem, 7vw, 3rem); }
    .gz-display--hero { font-size: clamp(2.5rem, 8vw, 5rem); }
    .gz-display--primary { color: var(--gz-primary); }
    .gz-display--success { color: var(--gz-success); }
    .gz-display--info { color: var(--gz-info); }
    .gz-display--reward { color: var(--gz-reward-text); background: var(--gz-reward); border-radius: 6px; padding: .1em .25em; }

    /* Meters and charts. Chart text is in the units of its 560-wide drawing, so it grows as the plot gets narrower. */
    .gz-skeleton { background-color: var(--gz-business-track); }
    .gz-gauge__track, .gz-knob__track { stroke: var(--gz-business-track); }
    .gz-gauge__tick-text { font-size: 11px; font-weight: 600; }
    .gz-chart__title { font-size: 14px; font-weight: 600; }
    .gz-chart { container: gz-chart / inline-size; }
    /* the drawing keeps its 560 by 200 shape: a plot taller than it would only add empty space */
    .gz-chart__plot { max-height: calc(100cqi * 200 / 560); padding: 0; border: 0; background: transparent; }
    .gz-chart__grid { stroke: var(--gz-business-line); }
    .gz-chart__axis, .gz-chart__threshold-label { font-size: 12px; font-weight: 500; }
    @container gz-chart (max-width: 480px) { .gz-chart__axis, .gz-chart__threshold-label { font-size: 15px; } }
    @container gz-chart (max-width: 380px) { .gz-chart__axis, .gz-chart__threshold-label { font-size: 18px; } }
    .gz-chart__line { stroke-width: 2; }
    .gz-chart__series[data-selected="true"] .gz-chart__line { stroke-width: 3; }
    .gz-chart__dot { stroke: var(--gz-surface); }
    .gz-chart__swatch { border: 0; }
    .gz-chart__tooltip { border: 1px solid var(--gz-business-line); background: var(--gz-surface); box-shadow: 0 4px 12px var(--gz-business-shadow); }

    /* Telemetry, game boards and HUD controls keep their geometry and semantic colours. */
    :is(.gz-knob__cap, .gz-status--pill, .gz-chart__pill, .gz-chart__plot, .gz-timer__dial,
        .gz-clock__tag, .gz-price, .gz-rarity, .gz-currency, .gz-currency__add, .gz-scoreboard__row,
        .gz-combo__badge, .gz-slot, .gz-gallery__card, .gz-tcard__face, .gz-portrait__frame,
        .gz-character__level,
        .gz-minimap, .gz-inventory__tabs, .gz-inventory__sort, .gz-shop__tabs, .gz-shop__item,
        .gz-perks__card, .gz-buffs__buff, .gz-skill__face, .gz-skill__side, .gz-craft__tabs,
        .gz-craft__recipe, .gz-orders__note, .gz-ranks__tabs, .gz-ranks__row, .gz-quests__row,
        .gz-ach__badge, .gz-daily__tile, .gz-dialogue__choice, .gz-reward__item, .gz-plot__tile,
        .gz-cal__day, .gz-gameshell__strip) {
      box-shadow: none;
      border-color: var(--gz-business-line);
      text-shadow: none;
    }
    :is(.gz-ach__medal, .gz-character__portrait, .gz-craft__bench, .gz-clock__sky, .gz-dialogue__portrait,
        .gz-dialogue__name, .gz-map, .gz-minimap__view, .gz-orders__pin, .gz-perks__check,
        .gz-quests__giver, .gz-ranks__step, .gz-shop__ribbon, .gz-skill__points, .gz-skill__stage,
        .gz-skill__badge, .gz-skill__zoom, .gz-tcard__head, .gz-tcard__art, .gz-tcard__back-mark) {
      box-shadow: none;
    }
    :is(.gz-gallery__card, .gz-shop__item, .gz-perks__card, .gz-tcard__front, .gz-orders__note) {
      background: var(--gz-surface);
      border-color: color-mix(in srgb, var(--rarity, var(--gz-text)) 26%, var(--gz-surface));
    }
    .gz-slot:not([data-locked]) {
      background: color-mix(in srgb, var(--rarity, var(--gz-text)) 7%, var(--gz-surface));
      border-color: var(--edge);
    }
    :scope[data-material] :is(.gz-gallery__card, .gz-shop__item, .gz-perks__card, .gz-quests__row,
        .gz-ach__badge, .gz-daily__tile, .gz-buffs__buff, .gz-dialogue__choice, .gz-cal__day,
        .gz-inventory__tab, .gz-ranks__tab, .gz-shop__tab, .gz-craft__tab, .gz-craft__recipe):is(:hover, :active) {
      translate: none;
      box-shadow: none;
      border-color: var(--gz-business-edge);
    }
    :is(.gz-inventory__tab, .gz-shop__tab, .gz-ranks__tab, .gz-craft__tab)[aria-selected="true"] {
      background: var(--gz-business-selected);
      color: var(--gz-text);
      translate: none;
    }
    .gz-perks__card[data-selected], .gz-cal__day[data-selected] { translate: none; }
    .gz-skill__node[data-state] .gz-skill__face { box-shadow: none; }
    .gz-skill__node[data-learnable] .gz-skill__face { border-color: var(--sk); }
    .gz-skill__node[data-state="maxed"] .gz-skill__face { border-color: var(--gz-reward); }
    .gz-knob__cap { background: var(--gz-surface); border-color: var(--gz-business-edge); }
    .gz-status__lamp { background: var(--lamp); box-shadow: none; border-width: 1px; }
    .gz-status--offline .gz-status__lamp { background: transparent; border-color: var(--gz-business-edge); }
    /* the palette's outline is near black at night, where these lines lie on a dark card */
    :is(.gz-gauge__tick, .gz-knob__tick) { stroke: var(--gz-business-edge); }
    :is(.gz-gauge__hub, .gz-knob__tick--lit) { stroke: var(--gz-text); }
    .gz-gauge__hub-dot { fill: var(--gz-text); }
    .gz-gauge__needle-blade { stroke: none; }
    .gz-gauge__bar-marker { background: var(--gz-text); }
    .gz-calendar__day[data-today]:not([data-selected]) { border-color: var(--gz-business-edge); }
    :is(.gz-inventory__tab, .gz-shop__tab, .gz-ranks__tab, .gz-craft__tab, .gz-craft__recipe)[aria-selected="true"],
    :is(.gz-quests__row, .gz-ach__badge, .gz-perks__card, .gz-cal__day, .gz-plot__tile, .gz-slot)[data-selected],
    :is(.gz-status, .gz-gauge, .gz-chart__pill)[data-selected="true"], .gz-knob[data-selected="true"] .gz-knob__dial {
      border-color: var(--gz-business-edge);
      box-shadow: inset 0 0 0 1px var(--gz-text);
    }
    /* contrast: the info hue needs ink on a flat surface, and the plate's white health figure needs its own ground on the light track */
    .gz-scoreboard__name[data-tone="info"] { color: color-mix(in srgb, var(--gz-info) 88%, var(--gz-text)); }
    .gz-plate .gz-health .gz-statbar__value { color: var(--gz-text); -webkit-text-stroke-width: 0; background: var(--gz-surface); border-radius: var(--gz-radius-full); padding: 0 6px; }
    .gz-table, .gz-metric-card, output { font-variant-numeric: tabular-nums; }
    .gz-dt__widths { margin-block: -6px; }
    .gz-dt__widths:not([open]) > summary { width: fit-content; line-height: 28px; font-weight: 500; }
    .gz-dt__select-bar { flex-wrap: wrap; padding-block: 8px; }
    .gz-dt__select-bar > div { min-width: 0; }
    :scope[data-density="compact"] .gz-table--data .gz-table__cell { height: 34px; padding-block: 4px; }
    .gz-business-summary .gz-table { table-layout: fixed; width: 100%; }
    .gz-business-summary .gz-table :is(th,td):first-child { width: 44px; }
    .gz-business-summary .gz-table :is(th,td):last-child { width: 48px; padding-inline: 2px; }
    .gz-business-summary .gz-dt__search { flex-basis: 100%; max-width: none; }
    .gz-business-summary .gz-table :is(th,td):nth-child(n+3):not(:last-child),
    .gz-business-summary .gz-dt__toolbar .gz-dt__action { display: none; }
    .gz-business-summary .gz-table__cell { white-space: normal; overflow-wrap: anywhere; }
    .gz-business-summary .gz-dt__state { flex-wrap: wrap; white-space: normal; padding-inline: 4px; }
    .gz-business-summary .gz-dt__pager-controls { max-width: 100%; }
    @media (pointer: coarse), (max-width: 600px) {
      .gz-table__sort, .gz-dt__pop-item { min-height: 44px; }
      .gz-dt__widths:not([open]) > summary { line-height: 44px; }
      :scope[data-density="compact"] .gz-table--data .gz-table__cell { height: 44px; }
    }
    @media (pointer: coarse) {
      :is(.gz-button, .gz-input, .gz-textarea, .gz-select, .gz-dt__facet) { min-height: 44px; }
      .gz-input, .gz-textarea, .gz-dt__search .gz-input { font-size: 16px; }
      .gz-button--icon, .gz-button--icon.gz-button--sm { min-width: 44px; min-height: 44px; }
      .gz-menu__item, .gz-tabs__trigger, .gz-toggle, .gz-dt__search .gz-input, .gz-dt__size-trigger.gz-select { min-height: 44px; }
      .gz-checkbox, .gz-radio { width: 24px; height: 24px; }
      .gz-switch { width: 44px; height: 28px; }
      .gz-switch__thumb { width: 22px; height: 22px; }
    }
  }
}
`;export{e as default};