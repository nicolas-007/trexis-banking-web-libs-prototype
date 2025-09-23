# TXB Design System Implementation Guide

This guide provides complete implementation details for the **TXB Design System** (treXis UI SDK) with atomic design architecture, theme-driven styling, and **pure Tailwind CSS utilities**. 

> **⚠️ Important**: This system no longer uses custom `.txb-*` utility classes. All styling is achieved through pure Tailwind utilities combined with theme-driven CSS variables.

## Complete Implementation Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Host Application                             │
│  ┌─────────────────────────────────────────────────────────────┤
│  │ provideBrandTheme(tenantTheme)                              │
│  │ ├── CSS Variables             # --ds-brand-500, --ds-accent-500
│  │ ├── PrimeNG Preset            # Component theming           │
│  │ ├── Font Injection            # Self-hosted Montserrat      │
│  │ └── Logo Variables            # Data-URI SVGs               │
│  ├── <trexis-ui-sdk-styles />    # Global CSS injection        │
│  └─────────────────────────────────────────────────────────────┤
│  │                    MFE Shell (TxbAppShell)                  │
│  │  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐│
│  │  │   ui-header     │ │   ui-sidebar    │ │ accounts-trans  ││
│  │  │     (MFE)       │ │     (MFE)       │ │   actions (MFE) ││
│  │  │                 │ │                 │ │                 ││
│  │  │ <txb-topbar>    │ │ Uses UI SDK     │ │ Uses atomic UI SDK ││
│  │  │ <txb-brand-logo>│ │ components      │ │ components:     ││
│  │  │ Theme-driven    │ │ CSS variables   │ │ • atoms/        ││
│  │  │ logo switching  │ │ only            │ │ • molecules/    ││
│  │  │                 │ │                 │ │ • organisms/    ││
│  │  └─────────────────┘ └─────────────────┘ └─────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

##  Atomic Design Architecture

### Complete Directory Structure

```
libs/ui/ui-sdk/
├── src/
│   ├── index.ts                           # Main entry point
│   ├── lib/
│   │   └── styles-injector.component.ts   # Global CSS injection
│   ├── atoms/                             #  ATOMS
│   │   ├── brand-logo/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-brand-logo.component.ts # Theme-aware logo
│   │   ├── icon-button/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-icon-button.component.ts # Interactive button
│   │   └── pill/
│   │       ├── public-api.ts              # Export
│   │       └── txb-pill.component.ts      # Filter/tag element
│   ├── molecules/                         #  MOLECULES
│   │   ├── card/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-card.component.ts      # Content container
│   │   └── card-list-item/
│   │       ├── public-api.ts              # Export
│   │       └── txb-card-list-item.component.ts # List row element
│   ├── organisms/                         #  ORGANISMS
│   │   ├── app-shell/
│   │   │   ├── package.json               # Secondary entry point
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-app-shell.component.ts # Complete layout
│   │   ├── topbar/
│   │   │   ├── public-api.ts              # Export
│   │   │   ├── txb-topbar.component.ts    # Navigation header
│   │   │   └── txb-topbar.component.html  # Template
│   │   ├── card-list/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-card-list.component.ts # Complete list
│   │   └── section-header/
│   │       ├── public-api.ts              # Export
│   │       └── txb-section-header.component.ts # Page sections
│   ├── styles/
│   │   ├── txb-globals.css                # Base design tokens
│   │   └── icons.css                      # Icon utilities
│   ├── tailwind/
│   │   ├── plugins/                       # Custom Tailwind plugins
│   │   │   ├── base.ts                    # Foundation utilities
│   │   │   ├── shell-layout.ts            # App shell layout
│   │   │   ├── card.ts                    # Card components
│   │   │   ├── pills.ts                   # Pill components
│   │   │   └── topbar.ts                  # Topbar components
│   │   └── trexis-plugins.ts              # Plugin aggregator
│   └── directives/                        # Shared directives
└── README.md                              # Component library docs
```

## ️ TXB Namespace Convention

### What is TXB?

**`txb`** = **T**re**x**is **B**rand

- **Purpose**: Namespace isolation for CSS and component selectors
- **Scope**: All UI SDK components, CSS classes, and utilities
- **Benefits**: Prevents conflicts in microfrontend architecture

### Naming Patterns

#### **Angular Components**
```typescript
// Component class names
TxbCardComponent        // TypeScript class
TxbPillComponent        // TypeScript class
TxbAppShellComponent    // TypeScript class

// Component selectors
<txb-card>              // HTML selector
<txb-pill>              // HTML selector
<txb-app-shell>         // HTML selector
```

#### **CSS Classes (BEM)**
```css
/* Block */
.txb-card { }
.txb-pill { }
.txb-shell { }

/* Element */
.txb-card__header { }
.txb-card__body { }
.txb-shell__main { }

/* Modifier */
.txb-card--hover { }
.txb-pill--active { }
.txb-shell--compact { }
```

#### **Tailwind Utilities**
```css
/* Layout utilities */
.txb-shell              /* App shell container */
.txb-shell__header      /* Shell header */
.txb-shell__sidebar     /* Shell sidebar */

/* Component utilities */
.txb-card-list          /* Card list layout */
.txb-pill-group         /* Pill group layout */
.txb-icon-btn           /* Icon button styling */
```

## Theme Integration

### PrimeNG Preset System

The UI SDK integrates with PrimeNG's `definePreset` API to create theme-aware component styling:

#### **How definePreset Works**

```typescript
// libs/ui-theme-tenant/src/lib/theme.ts
import { definePreset } from '@primeng/themes';

export const tenantPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      // Map our design tokens to PrimeNG's semantic color system
      50: 'var(--ds-brand-50)',
      100: 'var(--ds-brand-100)',
      500: 'var(--ds-brand-500)',  // Primary brand color
      600: 'var(--ds-brand-600)',  // Hover states
      // ...
    },
    colorScheme: {
      light: {
        primary: {
          color: 'var(--ds-brand-500)',           // Button background
          contrastColor: 'var(--ds-text-inverse)', // Button text
          hoverColor: 'var(--ds-brand-600)',      // Button hover
          activeColor: 'var(--ds-brand-700)'      // Button active
        },
        surface: {
          0: 'var(--ds-surface-0)',      // Card backgrounds
          100: 'var(--ds-gray-100)',     // Light backgrounds
          200: 'var(--ds-gray-200)',     // Borders
          // ...
        },
        text: {
          color: 'var(--ds-text-primary)',        // Default text
          mutedColor: 'var(--ds-text-secondary)'  // Muted text
        }
      }
    }
  },
  components: {
    // Override specific component styles
    button: {
      root: { 
        borderRadius: '{border.radius.xl}',     // Use preset tokens
        fontFamily: 'var(--ds-font-family)',   // Use design tokens
        fontSize: '0.875rem',
        fontWeight: '500',
        paddingX: '1.5rem',
        paddingY: '0.75rem'
      },
      background: 'var(--ds-cta-bg)',           // Design token
      hoverBackground: 'var(--ds-cta-bg-hover)',
      color: 'var(--ds-cta-text)'
    },
    card: {
      root: {
        background: 'var(--ds-card-bg)',
        borderColor: 'var(--ds-card-border)',
        borderRadius: '{border.radius.xl}',
        boxShadow: 'var(--ds-card-shadow)'
      }
    },
    inputtext: {
      root: {
        background: 'var(--ds-gray-50)',
        borderColor: 'var(--ds-gray-200)',
        color: 'var(--ds-text-primary)'
      },
      focus: {
        borderColor: '{primary.color}',
        boxShadow: 'var(--ds-focus-ring-shadow)'
      }
    }
  }
});
```

#### **Selective Component Overrides**

You can override only specific components while inheriting the base theme:

```typescript
// Override only buttons and cards, inherit everything else
export const customPreset = definePreset({ preset: 'lara' }, {
  // Keep all semantic colors from 'lara' theme
  // Only override specific components
  components: {
    button: {
      // Custom button styling
      root: { 
        borderRadius: 'var(--ds-radius-lg)',
        fontWeight: '600'
      },
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)'
    },
    card: {
      // Custom card styling  
      root: {
        borderRadius: 'var(--ds-radius-xl)',
        boxShadow: 'var(--ds-card-shadow)'
      }
    }
    // All other components (inputtext, dialog, table, etc.) 
    // inherit from the base 'lara' preset
  }
});
```

#### **Partial Semantic Overrides**

Override only specific semantic tokens:

```typescript
export const partialPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    // Only override primary colors, keep all other semantic colors
    primary: {
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)'
    }
    // secondary, surface, text, etc. inherit from 'lara'
  }
  // No components override - all inherit from 'lara'
});
```

#### **When to Use Selective Overrides**

**Override only components you need to customize:**

```typescript
// Example: Only customize buttons for a specific brand
export const minimalBrandPreset = definePreset({ preset: 'lara' }, {
  components: {
    button: {
      // Only override button styling
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)',
      root: { borderRadius: 'var(--ds-radius-lg)' }
    }
    // All other components (card, inputtext, dialog, table, etc.)
    // automatically inherit from 'lara' base preset
  }
});
```

**Override semantic tokens for global color changes:**

```typescript
// Example: Change primary color system-wide
export const rebrandPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      // This affects ALL components that use primary colors
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)',
      700: 'var(--ds-brand-700)'
    }
    // Keep all other semantic tokens from 'lara'
  }
  // No component overrides needed - semantic changes apply everywhere
});
```

#### **Preset Inheritance Chain**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           1. BASE PRESET (LARA)                                │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Lara Theme│ │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │
│  │             │ │   Styles    │ │   Styles    │ │   Styles    │ │   Styles    │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        2. DESIGN TOKENS                                        │
│  --ds-brand-500: #1a365d    --ds-card-bg: #FFFFFF    --ds-text-primary: #111827│
│  --ds-brand-600: #2c5282    --ds-radius-lg: 12px     --ds-accent-500: #4299e1  │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      3. definePreset OVERRIDE                                  │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Your Theme│ │Override  │ │Override  │ │⬇️ Inherit   │ │⬇️ Inherit   │ │
│  │   Preset    │ │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │
│  │             │ │             │ │             │ │  (from Lara)│ │  (from Lara)│ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    4. FINAL PRIMENG COMPONENTS                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Custom    │ │Custom    │ │Lara      │ │Lara      │ │Lara      │ │
│  │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │   Toast     │ │
│  │(Tenant brand│ │(Design token│ │ (Default)   │ │ (Default)   │ │ (Default)   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Legend:**
- **Custom Components**: Overridden with your design tokens
- **Inherited Components**: Use base Lara preset styling  
- **Override**: You provide custom configuration
- **⬇️ Inherit**: Automatically uses base preset configuration

#### **Practical Decision Flow**

```
Need to Style PrimeNG Component?
│
├─ Global Color Change? ────────────► Override Semantic Tokens
│  │                                  │
│  │  semantic: {                     │
│  │    primary: {                    ▼
│  │      500: 'var(--ds-brand-500)'  ALL components get new primary color
│  │    }                             │
│  │  }                               │
│  │                                  │
├─ Specific Component? ──────────────► Override Component Config  
│  │                                  │
│  │  components: {                   │
│  │    button: {                     ▼
│  │      background: 'var(--ds-brand-500)' ONLY button gets custom styling
│  │    }                             │
│  │  }                               │
│  │                                  │
└─ Minor Tweaks? ────────────────────► Inherit from Base Preset
   │                                  │
   │  // No override needed           │
   │  // Inherits from 'lara' preset  ▼
   │                                  Component uses Lara default styling
   │                                  │
   └──────────────────────────────────┴──────► Efficient Theme Configuration
```

#### **CSS Variable Flow**

```css
/* 1. Theme defines design tokens */
:root {
  --ds-brand-500: #1a365d;
  --ds-card-bg: #FFFFFF;
}

/* 2. definePreset maps tokens to PrimeNG variables */
.p-button {
  background: var(--p-button-primary-background);  /* Set by preset */
}

/* 3. Preset configuration sets PrimeNG variables */
/* From definePreset components.button.background: 'var(--ds-brand-500)' */
/* Results in: --p-button-primary-background: var(--ds-brand-500) */

/* 4. Final rendering uses our design token */
/* Button background = #1a365d (Tenant brand color) */
```

#### **Complete System Flow**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     THEME PACKAGE (@company/ui-theme-tenant)                   │
│                                                                                 │
│  tenantTheme                                                                 │
│  ├── CSS Variables ────────────► --ds-brand-500: #1a365d                       │
│  │                               --ds-card-bg: #FFFFFF                         │
│  │                               --ds-accent-500: #4299e1                      │
│  │                                                                             │
│  ├── definePreset Config ──────► Base: { preset: 'lara' }                      │
│  │                               Override: { semantic: {...}, components: {...}}│
│  │                                                                             │
│  └── Assets ───────────────────► Font files, Logo SVGs                         │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           PRIMENG PROCESSING                                   │
│                                                                                 │
│   PrimeNG Theme Engine                                                        │
│  ├── 1. Load Base Preset ──────► Lara theme (buttons, cards, inputs, etc.)     │
│  ├── 2. Apply Overrides ───────► Your semantic + component customizations      │
│  ├── 3. Generate CSS Vars ─────► --p-button-primary-background: var(--ds-brand-500)│
│  └── 4. Merge Final Theme ─────► Complete PrimeNG theme with your branding     │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         RUNTIME APPLICATION                                    │
│                                                                                 │
│  Host App: provideBrandTheme(tenantTheme)                                       │
│  ├── CSS Variables Applied ────► :root { --ds-brand-500: #1a365d; }            │
│  ├── PrimeNG Components ───────► <p-button> gets tenant brand background       │
│  └── TXB Components ───────────► <txb-pill> gets same accent colors            │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      FINAL RENDERED COMPONENTS                                 │
│                                                                                 │
│  PrimeNG Components          TXB Components                               │
│  ├── p-button (Tenant brand)    ├── txb-pill (Tenant accent)                   │
│  ├── p-card (Design tokens)     ├── txb-card (Design tokens)                   │
│  ├── p-input (Lara default)     ├── txb-shell (Surface colors)                 │
│  └── p-dialog (Lara default)    └── txb-topbar (Brand colors)                  │
│                                                                                 │
│  Consistent theming across both PrimeNG and TXB components                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

#### **Practical Example: Adding Toast Component**

```typescript
// Add Toast component to your theme preset
export const extendedPreset = definePreset({ preset: 'lara' }, {
  // Keep existing semantic configuration
  semantic: {
    primary: {
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)'
    }
  },
  components: {
    // Keep existing button configuration
    button: {
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)'
    },
    
    // Add new Toast component styling
    toast: {
      root: {
        background: 'var(--ds-surface-0)',
        borderColor: 'var(--ds-gray-200)',
        borderRadius: 'var(--ds-radius-lg)',
        boxShadow: 'var(--ds-shadow-md)',
        color: 'var(--ds-text-primary)'
      },
      icon: {
        color: 'var(--ds-brand-500)'
      },
      summary: {
        color: 'var(--ds-text-primary)',
        fontWeight: '600'
      },
      detail: {
        color: 'var(--ds-text-secondary)',
        fontSize: '0.875rem'
      }
    }
  }
});
```

#### **Benefits of Selective Overrides**

- **Minimal configuration**: Only override what you need
- ** Inheritance**: Automatically get updates to base preset
- **Performance**: Smaller theme bundles
- **️ Maintainability**: Less code to maintain
- **Consistency**: Base preset ensures consistent styling

#### **Variant System with Theming**

**YES - Variants work perfectly with theming!**

```css
/* Variants use CSS variables - fully theme-compatible */

/* Base component */
.txb-card {
  background: var(--ds-card-bg);        /* Tenant surface color */
  border: 1px solid var(--ds-card-border); /* Tenant border color */
  box-shadow: var(--ds-card-shadow);    /* Tenant shadow */
}

/* Variants extend base with CSS variables */
.txb-card--hover:hover {
  box-shadow: var(--ds-shadow-md);      /* Tenant enhanced shadow */
  transform: translateY(-1px);
}

.txb-card--elevated {
  box-shadow: var(--ds-shadow-lg);      /* Tenant large shadow */
}

.txb-pill--highlighted {
  background: var(--ds-brand-50);       /* Tenant light brand */
  border-color: var(--ds-brand-200);    /* Tenant brand border */
  color: var(--ds-brand-700);           /* Tenant brand text */
}
```

**Multi-tenant results:**
```css
/* Tenant A (Blue) */
:root {
  --ds-brand-50: #eff6ff;     /* Light blue background */
  --ds-brand-200: #bfdbfe;    /* Blue border */
  --ds-brand-700: #1d4ed8;    /* Dark blue text */
}

/* Tenant B (Purple) */  
:root {
  --ds-brand-50: #f3e8ff;     /* Light purple background */
  --ds-brand-200: #c4b5fd;    /* Purple border */
  --ds-brand-700: #6d28d9;    /* Dark purple text */
}

/* Same variant classes, different tenant colors! */
.txb-pill--highlighted /* Blue for Tenant A, Purple for Tenant B */
```

#### **PrimeNG + TXB Integration Overview**

```
                         THEME INTEGRATION ARCHITECTURE
                                     
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           DESIGN TOKENS LAYER                                  │
│  --ds-brand-500: #131335  │  --ds-card-bg: #FFFFFF  │  --ds-accent-500: #666799 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                  ┌─────────────────────┼─────────────────────┐
                  ▼                     ▼                     ▼
┌─────────────────────────────┐ ┌─────────────────────────────┐ ┌─────────────────┐
│      PRIMENG PRESET         │ │     TAILWIND PLUGINS        │ │   TXB WRAPPING  │
│                             │ │                             │ │                 │
│ definePreset('lara', {      │ │ addComponents({             │ │ <p-button       │
│   components: {             │ │   '.txb-pill': {            │ │   class="txb-   │
│     button: {               │ │     background: 'var(--ds-  │ │   button">      │
│       background:           │ │     accent-500)'            │ │                 │
│       'var(--ds-brand-500)' │ │   }                         │ │ Maps PrimeNG    │
│     }                       │ │ })                          │ │ to TXB classes  │
│   }                         │ │                             │ │                 │
│ })                          │ │ Generates TXB utilities     │ │                 │
│                             │ │                             │ │                 │
│ Sets PrimeNG CSS variables  │ │                             │ │                 │
└─────────────────────────────┘ └─────────────────────────────┘ └─────────────────┘
                  │                     │                     │
                  └─────────────────────┼─────────────────────┘
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        FINAL RENDERED COMPONENTS                               │
│                                                                                 │
│  PrimeNG Components              TXB Components                           │
│  ├── <p-button> (Tenant brand)      ├── <txb-pill> (Tenant accent)             │
│  ├── <p-card> (Design tokens)       ├── <txb-card> (Design tokens)             │
│  ├── <p-input> (Lara default)       ├── <txb-shell> (Surface colors)           │
│  └── <p-dialog> (Lara default)      └── <txb-topbar> (Brand colors)            │
│                                                                                 │
│  Both systems use the same --ds-* design tokens for consistent theming      │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### CSS Variable System

All styling uses CSS custom properties with `--ds-*` naming:

```css
/* Design system tokens */
--ds-brand-500          /* Primary brand color */
--ds-accent-500         /* Accent color for interactive elements */
--ds-surface-0          /* Primary surface (usually white) */
--ds-text-primary       /* Primary text color */
--ds-card-bg            /* Card background */
--ds-card-shadow        /* Card shadow */
```

### Theme Definition

```typescript
// libs/ui-theme-zifi/src/lib/theme.ts
export const tenantTheme: BrandThemeConfig = {
  cssVars: {
    '--ds-brand-500': '#1a365d',     // Tenant primary
    '--ds-accent-500': '#4299e1',    // Tenant accent
    '--ds-surface-0': '#FFFFFF',     // White surface
    '--ds-card-bg': '#FFFFFF',       // Card background
    '--ds-card-border': '#E2E8F0',   // Card border
    '--ds-card-shadow': '0 1px 2px rgba(26,54,93,0.06)', // Card shadow
    '--ds-logo-header': dataUrl(TENANT_HEADER_SVG), // Logo
  },
  preset: tenantPreset,  // PrimeNG theming
  // ...
};
```

### Theme Application

```typescript
// Host application
import { provideBrandTheme } from '@trexis/theme-system-config';
import { tenantTheme } from '@company/ui-theme-tenant';

export const appConfig = {
  providers: [
    ...provideBrandTheme(tenantTheme)  // Applies all theme variables
  ]
};
```

## PrimeNG Integration

### Wrapping Strategy

The UI SDK wraps PrimeNG components to provide consistent `txb-` naming and theme integration:

#### **Core Wrapping Pattern**

```typescript
// 1. Wrap PrimeNG component with txb- selector
// 2. Map design tokens to PrimeNG CSS variables
// 3. Add custom txb- styling classes
// 4. Expose simplified API

@Component({
  selector: 'txb-input',              // Our namespace
  standalone: true,
  imports: [InputTextModule],
  template: `
    <input 
      pInputText
      [value]="value"
      [disabled]="disabled"
      [placeholder]="placeholder"
      [class]="'txb-input ' + variant"
      (input)="valueChange.emit($event.target.value)">
  `
  // NO styles here - generated by Tailwind plugin
})
export class TxbInputComponent {
  @Input() value: string = '';
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() variant: string = '';
  @Output() valueChange = new EventEmitter<string>();
}
```

#### **Corresponding Tailwind Plugin**

```typescript
// tailwind/plugins/input.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-input': {
      /* Map design tokens to PrimeNG variables */
      '--p-inputtext-background': 'var(--ds-surface-0)',
      '--p-inputtext-border-color': 'var(--ds-gray-300)',
      '--p-inputtext-color': 'var(--ds-text-primary)',
      '--p-inputtext-focus-border-color': 'var(--ds-brand-500)',
      '--p-inputtext-focus-shadow': 'var(--ds-focus-ring-shadow)',
      
      /* Custom txb styling */
      borderRadius: 'var(--ds-radius-lg)',
      fontFamily: 'var(--ds-font-family)'
    },
    
    '.txb-input--error': {
      '--p-inputtext-border-color': 'var(--ds-error-600)',
      '--p-inputtext-focus-border-color': 'var(--ds-error-600)'
    },
    
    '.txb-input--success': {
      '--p-inputtext-border-color': 'var(--ds-success-600)',
      '--p-inputtext-focus-border-color': 'var(--ds-success-600)'
    }
  });
});
```

#### **Real Implementation: TxbTopbarComponent**

```typescript
// organisms/topbar/txb-topbar.component.ts
import { BadgeModule } from 'primeng/badge';
import { StyleClassModule } from 'primeng/styleclass';

@Component({
  selector: 'txb-topbar',
  standalone: true,
  imports: [CommonModule, BadgeModule, StyleClassModule, BrandLogoComponent],
  templateUrl: './txb-topbar.component.html'
})
export class TxbTopbarComponent {
  // Uses PrimeNG Badge and StyleClass modules
  // But wraps them with txb- conventions
}
```

```html
<!-- txb-topbar.component.html -->
<div class="txb-topbar txb-topbar--brand">
  <div class="flex items-center gap-4">
    <txb-brand-logo variant="header"></txb-brand-logo>
  </div>
  
  <!-- PrimeNG Badge wrapped with txb- styling -->
  <a *ngFor="let item of navItems" class="txb-nav-item">
    <i [class]="'pi ' + item.icon"></i>
    <span>{{ item.label }}</span>
    <!-- PrimeNG badge with txb- styling -->
    <p-badge *ngIf="item.badge" 
             [value]="item.badge" 
             severity="info" 
             class="txb-badge">
    </p-badge>
  </a>
</div>
```

#### **CSS Variable Mapping**

```css
/* Theme sets design tokens */
:root {
  --ds-brand-500: #131335;
  --ds-accent-500: #666799;
  --ds-surface-0: #FFFFFF;
}

/* UI SDK maps design tokens to PrimeNG variables */
.txb-button {
  --p-button-primary-background: var(--ds-brand-500);
  --p-button-primary-hover-background: var(--ds-brand-600);
}

.txb-card {
  --p-card-background: var(--ds-surface-0);
  --p-card-border-color: var(--ds-gray-200);
}

.txb-badge {
  --p-badge-info-background: var(--ds-accent-500);
  --p-badge-info-color: var(--ds-text-inverse);
}
```

##  Component Implementation

### Atoms (Basic Building Blocks)

#### TxbPillComponent
```typescript
// atoms/pill/txb-pill.component.ts
@Component({
  selector: 'txb-pill',
  standalone: true,
  template: `
    <button 
      type="button"
      class="txb-pill"
      [class.txb-pill--active]="active"
      (click)="onToggle()">
      <ng-content></ng-content>
    </button>
  `
  // NO styles - generated by Tailwind plugin
})
export class TxbPillComponent {
  @Input() active: boolean = false;
  @Output() toggled = new EventEmitter<void>();
}
```

#### Corresponding Tailwind Plugin
```typescript
// tailwind/plugins/pills.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-pill': {
      appearance: 'none',
      background: 'var(--ds-surface-0)',
      border: '1px solid var(--ds-gray-400)',
      borderRadius: '999px',
      padding: '0.25rem 0.75rem',
      font: '500 14px/18px var(--ds-font-family)',
      color: 'var(--ds-text-primary)',
      cursor: 'pointer',
      transition: 'all 0.15s ease'
    },
    
    '.txb-pill--active': {
      background: 'color-mix(in srgb, var(--ds-accent-500) 12%, white)',
      borderColor: 'var(--ds-accent-500)',
      color: 'var(--ds-accent-600)'
    },
    
    '.txb-pill:hover:not(.txb-pill--active)': {
      background: 'var(--ds-gray-50)',
      borderColor: 'var(--ds-gray-300)'
    }
  });
});
```

### Molecules (Small Combinations)

#### TxbCardComponent
```typescript
// molecules/card/txb-card.component.ts
@Component({
  selector: 'txb-card',
  standalone: true,
  template: `
    <div class="txb-card" [ngClass]="variant">
      <ng-content></ng-content>
    </div>
  `
  // NO styles - generated by Tailwind plugin
})
export class TxbCardComponent {
  @Input() variant: string = '';
}
```

#### Corresponding Tailwind Plugin
```typescript
// tailwind/plugins/card.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-card': {
      background: 'var(--ds-card-bg)',
      border: '1px solid var(--ds-card-border)',
      borderRadius: 'var(--ds-radius-lg)',
      boxShadow: 'var(--ds-card-shadow)',
      color: 'var(--ds-text-primary)',
      overflow: 'hidden'
    },
    
    '.txb-card--hover:hover': {
      boxShadow: 'var(--ds-shadow-md)',
      transform: 'translateY(-1px)',
      transition: 'all 0.15s ease'
    },
    
    '.txb-card--elevated': {
      boxShadow: 'var(--ds-shadow-lg)'
    },
    
    '.txb-card__header': {
      padding: '1rem 1rem 0.5rem',
      borderBottom: '1px solid var(--ds-gray-200)'
    },
    
    '.txb-card__body': {
      padding: '1rem'
    },
    
    '.txb-card__footer': {
      padding: '0.5rem 1rem 1rem',
      borderTop: '1px solid var(--ds-gray-200)'
    }
  });
});
```

### Organisms (Complex Compositions)

#### TxbAppShellComponent
```typescript
// organisms/app-shell/txb-app-shell.component.ts
@Component({
  selector: 'txb-app-shell',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="txb-shell">
      <header class="txb-shell__header">
        <ng-content select="[txbShellHeader]"></ng-content>
      </header>
      <div class="txb-shell__body">
        <aside class="txb-shell__sidebar">
          <ng-content select="[txbShellSidebar]"></ng-content>
        </aside>
        <main class="txb-shell__main">
          <div class="txb-shell__container">
            <ng-content select="[txbShellMain]"></ng-content>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TxbAppShellComponent {}
```

## Tailwind Plugin System

### Architecture Principle: Separation of Concerns

**Components**: Only handle logic, templates, and class application
**Tailwind Plugins**: Generate all CSS styles with design tokens

```typescript
// WRONG - Styles in component
@Component({
  selector: 'txb-card',
  styles: [`
    .txb-card { background: var(--ds-card-bg); }
  `]
})

// CORRECT - Styles in Tailwind plugin
@Component({
  selector: 'txb-card',
  template: `<div class="txb-card">...</div>`
  // No styles property
})
```

### Plugin Structure

```typescript
// tailwind/plugins/card.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-card': {
      background: 'var(--ds-card-bg)',
      border: '1px solid var(--ds-card-border)',
      borderRadius: 'var(--ds-radius-lg)',
      boxShadow: 'var(--ds-card-shadow)',
      color: 'var(--ds-text-primary)'
    },
    '.txb-card--hover:hover': {
      boxShadow: 'var(--ds-shadow-md)',
      transform: 'translateY(-1px)'
    }
  });
});
```

### Plugin Aggregation

```typescript
// tailwind/trexis-plugins.ts
import base from './plugins/base';
import shellLayout from './plugins/shell-layout';
import card from './plugins/card';
import pills from './plugins/pills';
import topbar from './plugins/topbar';

const trexisPlugins = [
  base,
  shellLayout,
  card,
  pills,
  topbar,
];

export default trexisPlugins;
```

## Import Patterns

### Main Entry Point (Recommended)

```typescript
// Import from main entry point
import { 
  TxbAppShellComponent,
  TxbTopbarComponent,
  TxbCardComponent,
  TxbPillComponent,
  StylesInjectorComponent
} from '@trexis/ui-sdk';
```

### Atomic Entry Points (Tree Shaking)

```typescript
// Import from specific atomic paths
import { TxbPillComponent } from '@trexis/ui-sdk/atoms/pill';
import { TxbIconButtonComponent } from '@trexis/ui-sdk/atoms/icon-button';
import { TxbBrandLogoComponent } from '@trexis/ui-sdk/atoms/brand-logo';

import { TxbCardComponent } from '@trexis/ui-sdk/molecules/card';
import { TxbCardListItemComponent } from '@trexis/ui-sdk/molecules/card-list-item';

import { TxbAppShellComponent } from '@trexis/ui-sdk/organisms/app-shell';
import { TxbTopbarComponent } from '@trexis/ui-sdk/organisms/topbar';
import { TxbCardListComponent } from '@trexis/ui-sdk/organisms/card-list';
import { TxbSectionHeaderComponent } from '@trexis/ui-sdk/organisms/section-header';
```

## Implementation Examples

### Host Application Setup

```typescript
// apps/small-business-banking/src/app/app.component.ts
import { StylesInjectorComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, StylesInjectorComponent],
  template: `
    <trexis-ui-sdk-styles />  <!-- Global CSS injection -->
    <router-outlet />
  `
})
export class AppComponent {}
```

### Shell Layout Implementation

```typescript
// apps/small-business-banking/src/app/shell/shell.component.ts
import { TxbAppShellComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [TxbAppShellComponent, RouterOutlet],
  template: `
    <txb-app-shell>
      <!-- Header slot -->
      <ng-container txbShellHeader>
        <ng-container [ngComponentOutlet]="Header()"></ng-container>
      </ng-container>

      <!-- Sidebar slot -->
      <ng-container txbShellSidebar>
        <ng-container [ngComponentOutlet]="Sidebar()"></ng-container>
      </ng-container>

      <!-- Main content slot -->
      <div txbShellMain>
        <router-outlet></router-outlet>
      </div>
    </txb-app-shell>
  `
})
export class ShellComponent {
  // MFE loading logic...
}
```

### MFE Header Implementation

```typescript
// apps/ui-header/src/app/header.component.ts
import { TxbTopbarComponent, TxbBrandLogoComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TxbTopbarComponent, TxbBrandLogoComponent],
  template: `
    <txb-topbar 
      [brandName]="brandName"
      variant="brand"
      [navItems]="navItems"
      (navSelected)="onNavigation($event)">
      
      <!-- Additional actions -->
      <button class="txb-icon-btn">
        <i class="pi pi-bell"></i>
      </button>
    </txb-topbar>
  `
})
export class HeaderComponent {
  brandName = 'Business Banking';
  navItems = [
    { label: 'Dashboard', icon: 'pi-th-large', to: '/dashboard' },
    { label: 'Accounts', icon: 'pi-wallet', to: '/accounts' }
  ];
}
```

### Business UI Implementation

```typescript
// libs/business/accounts-transactions-ui/src/lib/widget.component.ts
import { 
  TxbSectionHeaderComponent,
  TxbCardComponent,
  TxbCardListComponent,
  TxbPillComponent
} from '@trexis/ui-sdk';

@Component({
  selector: 'accounts-transactions-widget',
  standalone: true,
  imports: [
    TxbSectionHeaderComponent,
    TxbCardComponent,
    TxbCardListComponent,
    TxbPillComponent
  ],
  template: `
    <!-- Section header with filters -->
    <txb-section-header title="Accounts">
      <div class="txb-pill-group">
        <txb-pill [active]="filter === 'all'" (toggled)="setFilter('all')">All</txb-pill>
        <txb-pill [active]="filter === 'checking'" (toggled)="setFilter('checking')">Checking</txb-pill>
        <txb-pill [active]="filter === 'savings'" (toggled)="setFilter('savings')">Savings</txb-pill>
      </div>
    </txb-section-header>

    <!-- Hero card with totals -->
    <txb-card class="mb-4" variant="txb-card--hover">
      <div class="txb-card__body">
        <div class="txb-hero__head">
          <div>
            <div class="txb-kicker">BANK ACCOUNTS ({{ accounts().length }})</div>
            <div class="txb-total">{{ total() | currency }}</div>
            <div class="txb-subtle">Available Balance</div>
          </div>
          <!-- Sparkline visualization -->
          <div class="txb-spark">
            <svg viewBox="0 0 300 60">
              <path [attr.d]="sparkPath()" class="txb-spark__path"></path>
            </svg>
          </div>
        </div>
      </div>
    </txb-card>

    <!-- Account list -->
    <txb-card-list [items]="accountItems()"></txb-card-list>
  `,
  styleUrls: ['./widget.styles.css']
})
export class AccountsTransactionsWidgetComponent {
  // Component logic...
}
```

## CSS Implementation

### Base Tokens (txb-globals.css)

```css
/* Fallback design tokens */
:root {
  --ds-brand-500: #0A2E3C;
  --ds-text-primary: #0A2E3C;
  --ds-text-secondary: #6B7280;
  --ds-text-inverse: #ffffff;
  --ds-surface-0: #ffffff;
  --ds-surface-50: #F5F5F5;
  --ds-border-subtle: #E5E7EB;
  --ds-font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --ds-radius-sm: 8px;
  --ds-radius-md: 12px;
  --ds-radius-lg: 16px;
  --ds-shadow-sm: 0 1px 2px rgba(0,0,0,.05);
  --ds-shadow-md: 0 4px 10px rgba(0,0,0,.08);
}
```

### Component Styles

```css
/* Generated by Tailwind plugins */
.txb-card {
  background: var(--ds-card-bg);
  border: 1px solid var(--ds-card-border);
  border-radius: var(--ds-radius-lg);
  box-shadow: var(--ds-card-shadow);
  color: var(--ds-text-primary);
}

.txb-pill {
  appearance: none;
  background: var(--ds-surface-0);
  border: 1px solid var(--ds-gray-400);
  border-radius: 999px;
  color: var(--ds-text-primary);
  font: 500 14px/18px var(--ds-font-family);
  padding: 8px 14px;
}

.txb-pill--active {
  background: color-mix(in srgb, var(--ds-accent-500) 12%, white);
  border-color: var(--ds-accent-500);
}
```

## Build Process

### CSS Generation

```bash
# Generate Tailwind CSS with txb- utilities
cd libs/ui/ui-sdk
npm run tw:build

# Output: styles.generated.css with all txb- classes
```

### Component Building

```bash
# Build Angular package with all atomic components
nx build ui-sdk

# Output: dist/libs/ui/ui-sdk with all entry points
```

### Host Application Build

```bash
# Build host application with UI SDK integration
nx build small-business-banking

# Includes: UI SDK styles, theme integration, MFE loading
```

## Usage Verification

### Check Generated CSS

```bash
# Verify txb- classes are generated
grep "txb-" libs/ui/ui-sdk/src/styles.generated.css

# Should show:
# .txb-card{...}
# .txb-pill{...}
# .txb-shell{...}
```

### Check Component Exports

```typescript
// Verify components are exported
import { 
  TxbCardComponent,
  TxbPillComponent,
  TxbAppShellComponent 
} from '@trexis/ui-sdk';

console.log('Components loaded:', {
  TxbCardComponent,
  TxbPillComponent, 
  TxbAppShellComponent
});
```

### Check Theme Variables

```javascript
// Verify theme variables are applied
const root = document.documentElement;
console.log('Brand color:', getComputedStyle(root).getPropertyValue('--ds-brand-500'));
console.log('Accent color:', getComputedStyle(root).getPropertyValue('--ds-accent-500'));
```

## Best Practices

### 1. Always Use TXB Prefix

```css
/* Correct - UI SDK classes */
.txb-card { }
.txb-pill { }

/* Incorrect - Missing prefix */
.card { }
.pill { }
```

### 2. Follow BEM Conventions

```css
/* Correct BEM structure */
.txb-component { }
.txb-component__element { }
.txb-component--modifier { }

/* Incorrect nesting */
.txb-component-element { }
.txb-component.modifier { }
```

### 3. Use CSS Variables

```css
/* Theme-aware styling */
.txb-component {
  background: var(--ds-surface-0);
  color: var(--ds-text-primary);
}

/* Hardcoded colors */
.txb-component {
  background: #ffffff;
  color: #111827;
}
```

### 4. Maintain Atomic Hierarchy

```typescript
/* Correct composition */
// Organisms can use molecules and atoms
import { TxbCardComponent } from '@trexis/ui-sdk/molecules/card';

// Molecules can use atoms
import { TxbPillComponent } from '@trexis/ui-sdk/atoms/pill';

/* Incorrect reverse dependency */
// Atoms should NOT depend on molecules or organisms
```

## Related Documentation

- **[UI SDK README](../libs/ui/ui-sdk/README.md)** - Quick start and overview
- **[Architecture Guide](../libs/ui/ui-sdk/docs/ARCHITECTURE.md)** - System design details
- **[BEM Conventions](../libs/ui/ui-sdk/docs/BEM-CONVENTIONS.md)** - CSS naming standards
- **[Token System](../libs/ui/ui-sdk/docs/TOKEN-SYSTEM.md)** - CSS variable reference
- **[Component Guide](../libs/ui/ui-sdk/docs/COMPONENT-GUIDE.md)** - Usage examples
- **[Atomic Design](../libs/ui/ui-sdk/docs/ATOMIC-DESIGN.md)** - Component hierarchy