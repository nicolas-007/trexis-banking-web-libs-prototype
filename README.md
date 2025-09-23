# treXis Banking Web Libraries

A collection of reusable Angular libraries for building banking applications, including platform SDKs, business logic, UI components, and theming systems.

## 📦 What's Included

### Platform Libraries
- **`@trexis/platform-identity-shared-sdk`** - Authentication, authorization, and user identity management
- **`@trexis/platform-data-model-shared-sdk`** - Shared data models and types
- **`@trexis/platform-state-shared-sdk`** - State management utilities and atoms
- **`@trexis/platform-api-client-graphql-shared-sdk`** - GraphQL client and API utilities

### Business Libraries
- **`@trexis/business-accounts-transactions-sdk`** - Core accounts and transactions business logic
- **`@trexis/business-accounts-transactions-ui`** - UI components for accounts and transactions

### UI & Design System
- **`@trexis/ui-sdk`** - Core UI component library (atoms, molecules, organisms)
- **`@trexis/theme-system-config`** - Theme configuration and switching utilities
- **`@trexis/ui-theme-trexis`** - treXis brand theme
- **`@trexis/ui-theme-zifi`** - Zifi brand theme

### Tenant-Specific Libraries
- **`@zifi/ui-accounts-transactions`** - Zifi-branded accounts and transactions components

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 8+
- Angular 19+

### Installation

Install the libraries you need in your Angular application:

```bash
# Core platform libraries
npm install @trexis/platform-identity-shared-sdk
npm install @trexis/platform-data-model-shared-sdk
npm install @trexis/platform-state-shared-sdk

# UI components and theming
npm install @trexis/ui-sdk
npm install @trexis/theme-system-config
npm install @trexis/ui-theme-trexis

# Business logic
npm install @trexis/business-accounts-transactions-sdk
npm install @trexis/business-accounts-transactions-ui
```

### Basic Usage

#### 1. Set up theming in your app

```typescript
// app.config.ts
import { provideBrandTheme } from '@trexis/theme-system-config';
import { TREXIS_THEME } from '@trexis/ui-theme-trexis';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideBrandTheme(TREXIS_THEME),
  ],
};
```

#### 2. Use UI components

```typescript
// your-component.ts
import { Component } from '@angular/core';
import { TxbCardComponent, TxbButtonComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TxbCardComponent, TxbButtonComponent],
  template: `
    <txb-card>
      <h2>Welcome to Banking</h2>
      <txb-button variant="primary">Get Started</txb-button>
    </txb-card>
  `
})
export class DashboardComponent {}
```

#### 3. Set up identity/authentication

```typescript
// app.config.ts
import { provideIdentity } from '@trexis/platform-identity-shared-sdk';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideIdentity({
      authority: 'https://your-auth-server.com',
      clientId: 'your-client-id',
      redirectUri: window.location.origin + '/callback',
    }),
  ],
};
```

#### 4. Use business logic

```typescript
// accounts.component.ts
import { Component, inject } from '@angular/core';
import { AccountsTransactionsApi } from '@trexis/business-accounts-transactions-sdk';
import { AccountsTransactionsWidgetComponent } from '@trexis/business-accounts-transactions-ui';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [AccountsTransactionsWidgetComponent],
  template: `
    <accounts-transactions-widget 
      [accounts]="accounts()" 
      [transactions]="transactions()">
    </accounts-transactions-widget>
  `
})
export class AccountsComponent {
  private api = inject(AccountsTransactionsApi);
  
  accounts = this.api.getAccounts();
  transactions = this.api.getTransactions();
}
```

## 🛠️ Development

### Building Libraries

```bash
# Build all libraries
npm run build

# Build in watch mode (for development)
npm run build:watch
```

### Testing

```bash
# Run tests for all libraries
npm test

# Run tests for a specific library
npx nx test platform-identity-shared-sdk
```

### Linting

```bash
# Lint all libraries
npm run lint

# Lint a specific library
npx nx lint ui-sdk
```

### Storybook (Design System)

```bash
# Start Storybook development server (when available)
npm run storybook

# Build Storybook for deployment (when available)
npm run build-storybook
```

## 📚 Library Documentation

### Platform Libraries

#### Identity SDK
Provides authentication, authorization, and user management:

```typescript
import { IdentityFacade, AuthGuard } from '@trexis/platform-identity-shared-sdk';

// Protect routes
const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  }
];

// Use identity facade
export class HeaderComponent {
  private identity = inject(IdentityFacade);
  
  user$ = this.identity.user$;
  isAuthenticated$ = this.identity.isAuthenticated$;
  
  login() {
    this.identity.login();
  }
  
  logout() {
    this.identity.logout();
  }
}
```

#### State Management
Lightweight state management with atoms:

```typescript
import { atom, computed } from '@trexis/platform-state-shared-sdk';

// Create atoms
const countAtom = atom(0);
const doubledCount = computed(() => countAtom() * 2);

// Use in components
export class CounterComponent {
  count = countAtom;
  doubled = doubledCount;
  
  increment() {
    countAtom.update(c => c + 1);
  }
}
```

### UI SDK

The UI SDK follows atomic design principles:

- **Atoms**: Basic building blocks (buttons, inputs, pills)
- **Molecules**: Simple combinations (cards, form fields)
- **Organisms**: Complex components (topbar, app shell)

```typescript
import { 
  TxbButtonComponent,           // Atom
  TxbCardComponent,             // Molecule  
  TxbTopbarComponent,           // Organism
  TxbAppShellComponent          // Organism
} from '@trexis/ui-sdk';
```

### Theming

Switch between themes dynamically:

```typescript
import { ThemeSwitcherService } from '@trexis/theme-system-config';
import { TREXIS_THEME } from '@trexis/ui-theme-trexis';
import { ZIFI_THEME } from '@trexis/ui-theme-zifi';

export class ThemeSwitcherComponent {
  private themeSwitcher = inject(ThemeSwitcherService);
  
  switchToTreXis() {
    this.themeSwitcher.setTheme(TREXIS_THEME);
  }
  
  switchToZifi() {
    this.themeSwitcher.setTheme(ZIFI_THEME);
  }
}
```

## 🚀 Publishing

### Local Development Publishing

1. **Start local registry** (optional):
   ```bash
   npx verdaccio --listen 4873
   ```

2. **Version libraries**:
   ```bash
   npm run release:version
   ```

3. **Publish to registry**:
   ```bash
   npm run release:publish
   ```

### Production Publishing

Update `.npmrc` to point to your production registry:

```bash
# .npmrc
@trexis:registry=https://your-private-registry.com
# or for public npm
@trexis:registry=https://registry.npmjs.org
```

## 👨‍💻 Engineer Workflow (Cross-Repo Development)

You have two solid choices for continuing development across repositories. You can keep both and use whichever is appropriate.

### Option A — Local Registry (Verdaccio) for Team Development

**In `trexis-banking-web-libs` repository:**

```bash
# Start a local npm registry
npx verdaccio --listen 4873

# Point only this repo at it
echo "@trexis:registry=http://localhost:4873" > .npmrc

# Build libs (watch optional)
npm run build

# Version and publish dev builds of changed packages
npm run release:version
npm run release:publish
```

**In `trexis-banking-web-apps` repository:**

```bash
# Point only this repo at the local registry
echo "@trexis:registry=http://localhost:4873" > .npmrc

# Install the @trexis/* packages (use dev tag if you publish with --tag dev)
npm i @trexis/platform-identity-shared-sdk@dev \
      @trexis/platform-data-model-shared-sdk@dev \
      @trexis/platform-state-shared-sdk@dev \
      @trexis/platform-api-client-graphql-shared-sdk@dev \
      @trexis/business-accounts-transactions-sdk@dev \
      @trexis/ui-sdk@dev

# Run
npm run start:all
```

**Update Loop:**

1. Make a change in the libs repo
2. Run `npm run build` (or `build:watch`)
3. Then `npm run release:version && npm run release:publish`
4. In the apps repo, update to the new version(s) with `npm i @trexis/...@dev` if needed, or keep a relaxed semver range that picks up dev tags

## 🏗️ Architecture

### Library Structure
```
libs/
├── platform/           # Core platform services
│   ├── identity-shared-sdk/
│   ├── data-model-shared-sdk/
│   ├── state-shared-sdk/
│   └── api-client-graphql-shared-sdk/
├── business/           # Business domain logic
│   ├── accounts-transactions-sdk/
│   └── accounts-transactions-ui/
├── ui/                 # Design system
│   ├── ui-sdk/
│   └── theme-system-config/
├── tenants/            # Tenant-specific customizations
│   └── zifi/
└── ui-theme-*/         # Brand themes
```

### Dependency Flow
```
Applications
    ↓
Business Libraries (accounts-transactions-ui)
    ↓
Business SDKs (accounts-transactions-sdk)
    ↓
Platform SDKs (identity, state, data-model, api-client)
    ↓
UI SDK + Themes
```

## 🤝 Contributing

### Adding a New Library

```bash
# Generate a new library
npx nx g @nx/angular:library my-new-lib --publishable --importPath="@trexis/my-new-lib"

# Build and test
npm run build
npm test
```

### Code Style

- Follow Angular style guide
- Use standalone components
- Implement proper TypeScript types
- Include unit tests
- Document public APIs

## 📋 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run build` | Build all libraries |
| `npm run build:watch` | Build all libraries in watch mode |
| `npm test` | Run all tests |
| `npm run lint` | Lint all libraries |
| `npm run storybook` | Start Storybook dev server (when available) |
| `npm run build-storybook` | Build Storybook (when available) |
| `npm run release:version` | Version libraries |
| `npm run release:publish` | Publish libraries |
| `npm run clean` | Clean workspace |

## 🐛 Troubleshooting

### Common Issues

1. **Build failures**: Ensure all dependencies are installed and versions are compatible
2. **Import errors**: Check that library paths match the published package names
3. **Theme not applying**: Verify theme provider is configured in app config
4. **Authentication issues**: Check identity provider configuration

### Getting Help

- Check the documentation in `/docs` folder
- Review example usage in the library source code
- Open an issue in the repository

## 📄 License

MIT License - see LICENSE file for details.