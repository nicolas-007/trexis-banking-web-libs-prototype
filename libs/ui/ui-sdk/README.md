# treXis UI SDK (TXB Design System)

A comprehensive, theme-driven UI component library for Angular microfrontend applications built on **Atomic Design** principles with complete brand switching capabilities.

## What is TXB Design System?

**TXB** = **treXis Design System**

The **`txb-`** prefix represents our complete design system:

- **Design System**: Complete UI component library with consistent patterns, tokens, and guidelines
- **Atomic Design**: Organized as Atoms → Molecules → Organisms
- **Multi-tenant**: Same design system works across different tenant brands
- **Namespace**: `txb-` prefix ensures CSS isolation and prevents conflicts
- **Theme-driven**: Instant brand switching via CSS variables
- **Microfrontend-ready**: Works seamlessly across distributed applications

### Design System Components

```typescript
// All treXis Design System components use txb- prefix
<txb-card>           // Design system card component
<txb-pill>           // Design system pill component
<txb-app-shell>      // Design system layout component
<txb-topbar>         // Design system navigation component

// CSS classes follow design system naming
.txb-card            // Design system component styles
.txb-card--hover     // Design system component variants
.txb-shell           // Design system layout utilities
```

## Overview

The treXis UI SDK provides a complete component library organized by atomic design tiers with theme-driven styling via CSS variables. All components automatically adapt to different tenant brands without requiring rebuilds.

## Architecture

### Atomic Design Structure

```
@treXis/ui-sdk/
├── atoms/           # Indivisible UI elements
│   ├── brand-logo/     # Theme-aware logos
│   ├── icon-button/    # Interactive buttons
│   └── pill/           # Filter/tag elements
├── molecules/       # Small combinations
│   ├── card/           # Content containers
│   └── card-list-item/ # List row elements
└── organisms/       # Complex compositions
    ├── app-shell/      # Complete layout system
    ├── card-list/      # Full list patterns
    ├── section-header/ # Page section headers
    └── topbar/         # Navigation headers
```

### Supporting Infrastructure
```
├── lib/             # Utility components
│   └── styles-injector.component.ts
├── directives/      # Shared directives
├── tailwind/        # Tailwind plugins & utilities
└── styles/          # Global CSS & design tokens
```

## Quick Start

### 1. Installation

```bash
npm install @treXis/ui-sdk
```

### 2. Setup Styles

Add the styles injector to your app root:

```typescript
// app.component.ts
import { StylesInjectorComponent } from '@treXis/ui-sdk';

@Component({
  template: `
    <treXis-ui-sdk-styles />  <!-- Injects global CSS -->
    <router-outlet />
  `
})
export class AppComponent {}
```

### 3. Use Components

```typescript
// Import from main entry point (recommended)
import { 
  TxbAppShellComponent,
  TxbCardComponent,
  TxbPillComponent 
} from '@treXis/ui-sdk';

// Or import from specific atomic paths
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';
import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';
```

### 4. Theme Integration

```typescript
// app.config.ts
import { provideBrandTheme } from '@treXis/theme-system-config';
import { tenantTheme } from '@company/ui-theme-tenant';

export const appConfig = {
  providers: [
    ...provideBrandTheme(tenantTheme)
  ]
};
```

## Component Usage

### App Shell (Layout)

```html
<txb-app-shell>
  <!-- Header slot -->
  <ng-container txbShellHeader>
    <txb-topbar brandName="My App"></txb-topbar>
  </ng-container>

  <!-- Sidebar slot -->
  <ng-container txbShellSidebar>
    <!-- Your navigation component -->
  </ng-container>

  <!-- Main content slot -->
  <div txbShellMain>
    <router-outlet></router-outlet>
  </div>
</txb-app-shell>
```

### Cards & Lists

```html
<!-- Individual card -->
<txb-card variant="txb-card--hover">
  <div class="txb-card__body">
    <h3>Card Title</h3>
    <p>Card content</p>
  </div>
</txb-card>

<!-- Card with variants -->
<txb-card variant="txb-card--hover">
  <div class="txb-card__body">Interactive card</div>
</txb-card>

<!-- Card list -->
<txb-card-list [items]="accountItems"></txb-card-list>
```

### Pills & Filters

```html
<!-- Individual pill -->
<txb-pill [active]="isActive" (toggled)="onToggle()">
  Filter Name
</txb-pill>

<!-- Pill group -->
<div class="txb-pill-group">
  <txb-pill [active]="filter === 'all'" (toggled)="setFilter('all')">All</txb-pill>
  <txb-pill [active]="filter === 'active'" (toggled)="setFilter('active')">Active</txb-pill>
</div>
```

## Styling System

### TXB Prefix Convention

All UI SDK components and CSS classes use the **`txb-`** prefix:

- **`txb-`** = **treXis Design System prefix**
- **Purpose**: Namespace for all treXis Design System components and utilities
- **Scope**: All components, CSS classes, and design system utilities
- **Benefits**: Prevents conflicts and clearly identifies treXis Design System elements

```typescript
// Component selectors
<txb-card>           // TxbCardComponent
<txb-pill>           // TxbPillComponent  
<txb-app-shell>      // TxbAppShellComponent

// CSS classes
.txb-card            // Component block
.txb-card__header    // Component element
.txb-card--hover     // Component modifier
```

### BEM Convention

The UI SDK follows **BEM (Block Element Modifier)** naming convention with the `txb-` prefix:

```css
/* Block */
.txb-card { }

/* Element */
.txb-card__header { }
.txb-card__body { }
.txb-card__footer { }

/* Modifier */
.txb-card--hover { }
.txb-card--elevated { }
.txb-card--compact { }
```

### CSS Token Naming

All styling uses CSS custom properties with consistent naming:

```css
/* Brand tokens */
--ds-brand-500     /* Primary brand color */
--ds-brand-600     /* Darker brand variant */

/* Surface tokens */
--ds-surface-0     /* Primary surface (usually white) */
--ds-surface-50    /* Light background */
--ds-gray-100      /* Light gray */
--ds-gray-200      /* Border gray */

/* Typography tokens */
--ds-text-primary    /* Primary text color */
--ds-text-secondary  /* Muted text color */
--ds-text-inverse    /* Inverse text (usually white) */

/* Component tokens */
--ds-card-bg         /* Card background */
--ds-card-border     /* Card border color */
--ds-card-shadow     /* Card shadow */
--ds-accent-500      /* Accent color for interactive elements */
```

### Component Variants

Components accept a `variant` property to apply **BEM modifier classes**:

```html
<!-- Basic usage -->
<txb-card variant="txb-card--hover">...</txb-card>
<txb-pill variant="txb-pill--large">...</txb-pill>

<!-- Multiple variants -->
<txb-card variant="txb-card--hover txb-card--elevated">...</txb-card>

<!-- Conditional variants -->
<txb-card [variant]="isActive ? 'txb-card--highlighted' : 'txb-card--hover'">
```

**How variants work:**
1. **Input**: `variant="txb-card--hover"`
2. **Applied**: `class="txb-card txb-card--hover"`  
3. **Styled**: Tailwind plugin defines `.txb-card--hover` styles
4. **Result**: Component gets modifier styling

### Variant Categories

#### **Visual Variants** (Appearance)
```html
<txb-card variant="txb-card--hover">Hover effects</txb-card>
<txb-card variant="txb-card--elevated">Enhanced shadow</txb-card>
<txb-topbar variant="txb-topbar--brand">Brand background</txb-topbar>
```

#### **Size Variants** (Spacing/Sizing)
```html
<txb-card variant="txb-card--compact">Reduced padding</txb-card>
<txb-card variant="txb-card--spacious">Increased padding</txb-card>
<txb-pill variant="txb-pill--large">Large pill</txb-pill>
<txb-pill variant="txb-pill--small">Small pill</txb-pill>
```

#### **State Variants** (Status/Condition)
```html
<txb-pill variant="txb-pill--highlighted">Special highlighting</txb-pill>
<txb-button variant="txb-button--loading">Loading state</txb-button>
<txb-input variant="txb-input--error">Error state</txb-input>
```

### Variant + Theming Integration

**✅ Variants are fully theme-compatible:**

```css
/* Variant styles use CSS variables */
.txb-pill--highlighted {
  background: var(--ds-brand-50);       /* Tenant light color */
  border-color: var(--ds-brand-200);    /* Tenant border */
  color: var(--ds-brand-700);           /* Tenant text */
}

/* Same variant, different tenant results: */
/* Tenant A: Light blue pill with blue border */
/* Tenant B: Light purple pill with purple border */
```

## Understanding Variants

### What are Variants?

**Variants** are **BEM modifier classes** that provide different visual styles for the same component:

```typescript
// Basic component
<txb-card>Basic card</txb-card>
// → <div class="txb-card">Basic card</div>

// Component with variant
<txb-card variant="txb-card--hover">Interactive card</txb-card>
// → <div class="txb-card txb-card--hover">Interactive card</div>
```

### Available Variants

#### **Card Variants:**
```html
<txb-card variant="txb-card--hover">Hover effects</txb-card>
<txb-card variant="txb-card--elevated">Enhanced shadow</txb-card>
<txb-card variant="txb-card--compact">Reduced padding</txb-card>
<txb-card variant="txb-card--spacious">Increased padding</txb-card>
```

#### **Pill Variants:**
```html
<txb-pill variant="txb-pill--large">Large pill</txb-pill>
<txb-pill variant="txb-pill--small">Small pill</txb-pill>
<txb-pill variant="txb-pill--highlighted">Special highlighting</txb-pill>
```

#### **Topbar Variants:**
```html
<txb-topbar variant="txb-topbar--brand">Brand background</txb-topbar>
<txb-topbar variant="txb-topbar--surface">Surface background</txb-topbar>
```

### Advanced Variant Usage

#### **Multiple Variants:**
```html
<txb-card variant="txb-card--hover txb-card--elevated">
  Hover + elevated effects
</txb-card>
```

#### **Conditional Variants:**
```typescript
@Component({
  template: `
    <txb-card [variant]="getCardVariant()">
      Dynamic styling based on state
    </txb-card>
  `
})
export class MyComponent {
  @Input() isImportant = false;
  @Input() isInteractive = true;
  
  getCardVariant(): string {
    const variants = [];
    if (this.isInteractive) variants.push('txb-card--hover');
    if (this.isImportant) variants.push('txb-card--elevated');
    return variants.join(' ');
  }
}
```

### Variants + Theming

**✅ All variants work with any tenant theme:**

```css
/* Variant uses design tokens */
.txb-pill--highlighted {
  background: var(--ds-brand-50);       /* Tenant light color */
  border-color: var(--ds-brand-200);    /* Tenant border */
  color: var(--ds-brand-700);           /* Tenant text */
}

/* Results for different tenants: */
/* Tenant A: Light blue highlighted pill */
/* Tenant B: Light purple highlighted pill */
/* Tenant C: Light green highlighted pill */
```

### Utility Classes

The SDK provides Tailwind-powered utility classes:

```css
/* Layout utilities */
.txb-shell           /* App shell container */
.txb-shell__header   /* Shell header */
.txb-shell__sidebar  /* Shell sidebar */
.txb-shell__main     /* Shell main content */

/* Component utilities */
.txb-card            /* Card component */
.txb-pill            /* Pill component */
.txb-icon-btn        /* Icon button */
.txb-topbar          /* Topbar component */
```

## Theme Switching

### Instant Brand Switching

Switch themes without rebuilding components:

```typescript
// Switch to Tenant A theme
import { tenantATheme } from '@company/ui-theme-tenant-a';
...provideBrandTheme(tenantATheme)

// Switch to Tenant B theme
import { tenantBTheme } from '@company/ui-theme-tenant-b';
...provideBrandTheme(tenantBTheme)
```

### What Updates Automatically
- ✅ All CSS variables (`--ds-brand-500`, `--ds-accent-500`, etc.)
- ✅ Logo images (`--ds-logo-header` switches to theme logo)
- ✅ Typography (`--ds-font-family` switches to theme font)
- ✅ PrimeNG component styling
- ✅ All UI SDK components
- ✅ All microfrontend components using CSS variables

## Documentation

- **[Architecture Guide](./docs/ARCHITECTURE.md)** - Detailed system architecture
- **[BEM Conventions](./docs/BEM-CONVENTIONS.md)** - CSS naming standards
- **[Token System](./docs/TOKEN-SYSTEM.md)** - CSS variable documentation
- **[Component Guide](./docs/COMPONENT-GUIDE.md)** - Usage examples
- **[Atomic Design](./docs/ATOMIC-DESIGN.md)** - Component hierarchy principles

## Development

### Building

```bash
# Build the UI SDK
nx build ui-sdk

# Build CSS utilities
cd libs/ui/ui-sdk && npm run tw:build
```

### Testing

```bash
# Run tests
nx test ui-sdk

# E2E tests
nx e2e ui-sdk-e2e
```

## Advanced Usage

### PrimeNG Integration

The UI SDK wraps PrimeNG components with `txb-` conventions and theme integration:

```typescript
// Example: Wrapping PrimeNG Button
@Component({
  selector: 'txb-button',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <p-button 
      [label]="label"
      [severity]="severity"
      [class]="'txb-button ' + variant"
      (onClick)="clicked.emit($event)">
    </p-button>
  `
  // NO styles - generated by Tailwind plugin
})
export class TxbButtonComponent {
  @Input() label: string = '';
  @Input() severity: 'primary' | 'secondary' = 'primary';
  @Input() variant: string = '';
  @Output() clicked = new EventEmitter<Event>();
}
```

**Corresponding Tailwind Plugin:**
```typescript
// tailwind/plugins/button.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-button': {
      /* Map design tokens to PrimeNG CSS variables */
      '--p-button-primary-background': 'var(--ds-brand-500)',
      '--p-button-primary-border-color': 'var(--ds-brand-600)',
      '--p-button-primary-color': 'var(--ds-text-inverse)',
      '--p-button-primary-hover-background': 'var(--ds-brand-600)',
      
      /* Custom txb styling */
      borderRadius: 'var(--ds-radius-lg)',
      fontFamily: 'var(--ds-font-family)'
    },
    
    '.txb-button--secondary': {
      '--p-button-secondary-background': 'var(--ds-surface-0)',
      '--p-button-secondary-border-color': 'var(--ds-gray-300)',
      '--p-button-secondary-color': 'var(--ds-text-primary)'
    }
  });
});
```

**Benefits:**
- **✅ Consistent API**: All components use `txb-*` selectors
- **✅ Theme Integration**: PrimeNG inherits design tokens
- **✅ Custom Styling**: Add `txb-*` CSS classes
- **✅ Future-Proofing**: Can replace PrimeNG if needed

### Custom Themes

Create your own theme by extending the base configuration:

```typescript
import { BrandThemeConfig } from '@treXis/theme-system-config';

export const customTenantTheme: BrandThemeConfig = {
  cssVars: {
    '--ds-brand-500': '#your-brand-color',
    '--ds-accent-500': '#your-accent-color',
    '--ds-logo-header': 'url("your-tenant-logo.svg")'
  },
  // ... other theme config
};
```

### Component Customization

Override component styles using CSS variables:

```css
/* Custom card styling */
.my-special-card {
  --ds-card-bg: #f0f9ff;
  --ds-card-border: #0ea5e9;
  --ds-card-shadow: 0 4px 12px rgba(14, 165, 233, 0.15);
}
```

## Exports

### Main Entry Point

```typescript
import { 
  TxbAppShellComponent,
  TxbTopbarComponent,
  TxbCardComponent,
  TxbPillComponent,
  StylesInjectorComponent
} from '@treXis/ui-sdk';
```

### Atomic Entry Points

```typescript
// Atoms
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
import { TxbIconButtonComponent } from '@trexis/ui-sdk-atoms/icon-button';
import { TxbBrandLogoComponent } from '@trexis/ui-sdk-atoms/brand-logo';

// Molecules
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';
import { TxbCardListItemComponent } from '@trexis/ui-sdk-molecules/card-list-item';

// Organisms
import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';
import { TxbTopbarComponent } from '@trexis/ui-sdk-organisms/topbar';
import { TxbCardListComponent } from '@trexis/ui-sdk-organisms/card-list';
import { TxbSectionHeaderComponent } from '@trexis/ui-sdk-organisms/section-header';
```

## Contributing

1. Follow **Atomic Design** principles when adding components
2. Use **BEM naming** for CSS classes
3. Leverage **CSS variables** for all styling
4. Ensure **theme compatibility** across all brands
5. Write **comprehensive tests** for new components

## License

MIT License - see LICENSE file for details.
