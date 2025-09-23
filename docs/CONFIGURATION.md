# Configuration Guide

This guide covers all configuration aspects of the treXis Web App SDK.

## Native Federation Configuration

### Remote Configuration

Each remote application needs a `federation.config.js` file in its root directory.

**Basic Remote Config** (`apps/remote-name/federation.config.js`):

```javascript
const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'remote-name',
  exposes: {
    './Routes': './apps/remote-name/src/app/remote-entry/entry.routes.ts',
    './Component': './apps/remote-name/src/app/remote-entry/remote-entry.component.ts'
  },
  shared: {
    ...shareAll({ 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    }),
    // Override specific packages if needed
    '@angular/core': { singleton: true, strictVersion: true },
    '@angular/common': { singleton: true, strictVersion: true }
  },
  skip: [
    /^@angular-devkit\//,
    /^@nx\//,
    /^@nrwl\//,
    /^@types\//,
    /^esbuild$/,
    /^typescript$/,
    /^webpack$/
  ]
});
```

### Host Configuration

Hosts use federation manifests to discover remotes.

**Federation Manifest** (`apps/host-name/public/assets/federation.manifest.json`):

```json
{
  "accounts-transactions": "http://localhost:4201/remoteEntry.json",
  "user-profile": "http://localhost:4202/remoteEntry.json",
  "dashboard": "http://localhost:4203/remoteEntry.json"
}
```

**Environment-specific Manifests**:

Development (`federation.manifest.json`):
```json
{
  "accounts-transactions": "http://localhost:4201/remoteEntry.json"
}
```

Production (`federation.manifest.prod.json`):
```json
{
  "accounts-transactions": "https://remotes.example.com/accounts-transactions/remoteEntry.json"
}
```

## Project Configuration

### Application Configuration

Each application has a `project.json` with specific targets.

**Host Application** (`apps/host-name/project.json`):

```json
{
  "name": "host-name",
  "sourceRoot": "apps/host-name/src",
  "projectType": "application",
  "targets": {
    "esbuild": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "host-name:esbuild-original:development",
        "dev": true,
        "browser": "apps/host-name/src/main.ts"
      },
      "configurations": {
        "production": {
          "target": "host-name:esbuild-original:production",
          "dev": false
        }
      }
    },
    "esbuild-original": {
      "executor": "@angular/build:application",
      "options": {
        "outputPath": "dist/apps/host-name",
        "index": "apps/host-name/src/index.html",
        "browser": "apps/host-name/src/main.ts",
        "polyfills": ["zone.js"],
        "tsConfig": "apps/host-name/tsconfig.app.json",
        "assets": [
          {
            "glob": "**/*",
            "input": "apps/host-name/public"
          }
        ],
        "styles": ["apps/host-name/src/styles.scss"]
      },
      "configurations": {
        "production": {
          "budgets": [
            {
              "type": "initial",
              "maximumWarning": "500kB",
              "maximumError": "1MB"
            },
            {
              "type": "anyComponentStyle",
              "maximumWarning": "2kB",
              "maximumError": "4kB"
            }
          ],
          "outputHashing": "all"
        }
      }
    },
    "serve": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "host-name:serve-original:development",
        "dev": true,
        "port": 0
      }
    },
    "serve-original": {
      "executor": "@angular/build:dev-server",
      "options": {
        "port": 4200
      },
      "configurations": {
        "development": {
          "buildTarget": "host-name:esbuild:development"
        },
        "production": {
          "buildTarget": "host-name:esbuild:production"
        }
      },
      "defaultConfiguration": "development"
    }
  }
}
```

**Remote Application** (`apps/remote-name/project.json`):

```json
{
  "name": "remote-name",
  "sourceRoot": "apps/remote-name/src",
  "projectType": "application",
  "targets": {
    "esbuild": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "remote-name:esbuild-original:development",
        "dev": true,
        "browser": "apps/remote-name/src/main.ts"
      },
      "configurations": {
        "production": {
          "target": "remote-name:esbuild-original:production",
          "dev": false
        }
      }
    },
    "esbuild-original": {
      "executor": "@angular/build:application",
      "options": {
        "outputPath": "dist/apps/remote-name",
        "index": "apps/remote-name/src/index.html",
        "browser": "apps/remote-name/src/main.ts",
        "polyfills": ["zone.js"],
        "tsConfig": "apps/remote-name/tsconfig.app.json",
        "assets": [
          {
            "glob": "**/*",
            "input": "apps/remote-name/public"
          }
        ],
        "styles": ["apps/remote-name/src/styles.scss"]
      },
      "configurations": {
        "production": {
          "budgets": [
            {
              "type": "initial",
              "maximumWarning": "500kB",
              "maximumError": "1MB"
            }
          ],
          "outputHashing": "all"
        }
      }
    },
    "serve": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "remote-name:serve-original:development",
        "dev": true,
        "port": 0
      }
    },
    "serve-original": {
      "executor": "@angular/build:dev-server",
      "options": {
        "port": 4201
      },
      "configurations": {
        "development": {
          "buildTarget": "remote-name:esbuild:development"
        }
      }
    }
  }
}
```

### Library Configuration

**Publishable Library** (`libs/category/library-name/project.json`):

```json
{
  "name": "library-name",
  "sourceRoot": "libs/category/library-name/src",
  "prefix": "trexis",
  "projectType": "library",
  "targets": {
    "build": {
      "executor": "@nx/angular:package",
      "outputs": ["{workspaceRoot}/dist/{projectRoot}"],
      "options": {
        "project": "libs/category/library-name/ng-package.json"
      },
      "configurations": {
        "production": {
          "tsConfig": "libs/category/library-name/tsconfig.lib.prod.json"
        }
      }
    },
    "test": {
      "executor": "@nx/jest:jest",
      "outputs": ["{workspaceRoot}/coverage/{projectRoot}"],
      "options": {
        "jestConfig": "libs/category/library-name/jest.config.ts"
      }
    },
    "lint": {
      "executor": "@nx/eslint:lint"
    }
  }
}
```

## TypeScript Configuration

### Workspace TypeScript Config

**Root TypeScript Config** (`tsconfig.base.json`):

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "rootDir": ".",
    "sourceMap": true,
    "declaration": false,
    "moduleResolution": "bundler",
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "lib": ["ES2022", "dom"],
    "skipLibCheck": true,
    "skipDefaultLibCheck": true,
    "baseUrl": ".",
    "paths": {
      "@trexis/business-accounts-transactions-sdk": [
        "libs/business/accounts-transactions-sdk/src/index.ts"
      ],
      "@trexis/platform-api-client-graphql-shared-sdk": [
        "libs/platform/api-client-graphql-shared-sdk/src/index.ts"
      ],
      "@trexis/platform-data-model-shared-sdk": [
        "libs/platform/data-model-shared-sdk/src/index.ts"
      ],
      "@trexis/platform-identity-shared-sdk": [
        "libs/platform/identity-shared-sdk/src/index.ts"
      ],
      "@trexis/platform-state-shared-sdk": [
        "libs/platform/state-shared-sdk/src/index.ts"
      ],
      "@trexis/ui-accounts-transactions": [
        "libs/ui/accounts-transactions-ui/src/index.ts"
      ]
    }
  },
  "exclude": ["node_modules", "tmp"]
}
```

### Application TypeScript Config

**Application Config** (`apps/app-name/tsconfig.app.json`):

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "../../dist/out-tsc",
    "types": ["node"]
  },
  "files": ["src/main.ts"],
  "include": ["src/**/*.ts"],
  "exclude": ["jest.config.ts", "src/**/*.test.ts", "src/**/*.spec.ts"]
}
```

### Library TypeScript Config

**Library Config** (`libs/category/library-name/tsconfig.lib.json`):

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "../../../dist/out-tsc",
    "declaration": true,
    "declarationMap": true,
    "inlineSources": true,
    "types": []
  },
  "include": ["src/**/*.ts"],
  "exclude": [
    "src/**/*.spec.ts",
    "src/test-setup.ts",
    "jest.config.ts",
    "src/**/*.test.ts"
  ]
}
```

## Angular Configuration

### Module Federation Bootstrap

**Host Main.ts** (`apps/host-name/src/main.ts`):

```typescript
import { initFederation } from '@angular-architects/native-federation';

(async () => {
  try {
    await initFederation('assets/federation.manifest.json');
    await import('./bootstrap');
  } catch (error) {
    console.error('Federation initialization failed:', error);
  }
})();
```

**Host Bootstrap** (`apps/host-name/src/bootstrap.ts`):

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);
```

### Routing Configuration

**Host Routing** (`apps/host-name/src/app/app.routes.ts`):

```typescript
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const appRoutes: Routes = [
  {
    path: 'accounts-transactions',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'accounts-transactions',
        exposedModule: './Routes'
      }).then((m: any) => m.routes)
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'dashboard',
        exposedModule: './Routes'
      }).then((m: any) => m.routes)
  },
  { path: '', pathMatch: 'full', redirectTo: 'accounts-transactions' },
  { path: '**', redirectTo: 'accounts-transactions' }
];
```

**Remote Routing** (`apps/remote-name/src/app/remote-entry/entry.routes.ts`):

```typescript
import { Routes } from '@angular/router';
import { RemoteEntryComponent } from './remote-entry.component';

export const routes: Routes = [
  { path: '', component: RemoteEntryComponent },
  // Add child routes if needed
  { path: 'details/:id', component: RemoteEntryComponent },
];
```

## Package.json Scripts

Add these helpful scripts to your root `package.json`:

```json
{
  "scripts": {
    "start": "nx serve small-business-banking",
    "build": "nx build",
    "test": "nx test",
    "serve:all": "concurrently \"nx serve accounts-transactions\" \"nx serve small-business-banking\" \"nx serve employee-banking\"",
    "serve:remote": "nx serve accounts-transactions",
    "serve:host1": "nx serve small-business-banking", 
    "serve:host2": "nx serve employee-banking",
    "build:libs": "nx run-many -t build -p platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,ui-accounts-transactions",
    "build:apps": "nx run-many -t build -p accounts-transactions,small-business-banking,employee-banking",
    "build:all": "npm run build:libs && npm run build:apps",
    "test:all": "nx run-many -t test",
    "lint:all": "nx run-many -t lint",
    "release:version": "nx release version --projects=platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,ui-accounts-transactions --specifier=prerelease --preid=alpha",
    "release:publish": "nx release publish --projects=platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,ui-accounts-transactions --tag=alpha"
  }
}
```

## Environment Configuration

### Development Environment

Create environment-specific configuration files:

**Development** (`.env.development`):
```
NODE_ENV=development
API_BASE_URL=http://localhost:3000
FEDERATION_MANIFEST=assets/federation.manifest.json
LOG_LEVEL=debug
```

**Production** (`.env.production`):
```
NODE_ENV=production
API_BASE_URL=https://api.example.com
FEDERATION_MANIFEST=assets/federation.manifest.prod.json
LOG_LEVEL=error
```

### Platform SDK Configuration

Configure platform SDKs with environment-specific settings:

```typescript
// In your Business SDK provider
export function provideBusinessSdk(): Provider[] {
  return [
    ...provideGraphQLClient({ 
      endpoint: environment.apiUrl + '/graphql' 
    }),
    ...provideAuthTokenProvider({
      clientId: environment.auth.clientId,
      authority: environment.auth.authority
    })
  ];
}
```

## Build and Deployment Configuration

### Production Build

```bash
# Build libraries first
npm run build:libs

# Build applications
nx build accounts-transactions --configuration=production
nx build small-business-banking --configuration=production
nx build employee-banking --configuration=production
```

### Docker Configuration

**Dockerfile for Remote**:
```dockerfile
FROM nginx:alpine

COPY dist/apps/accounts-transactions /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf**:
```nginx
events {}
http {
  include /etc/nginx/mime.types;
  
  server {
    listen 80;
    location / {
      root /usr/share/nginx/html;
      try_files $uri $uri/ /index.html;
      
      # Enable CORS for federation
      add_header Access-Control-Allow-Origin *;
    }
  }
}
```

## Troubleshooting Configuration

### Common Issues

1. **Port Conflicts**: Ensure unique ports for each application
2. **Path Mapping**: Verify TypeScript paths match actual file locations
3. **Federation Manifest**: Check remote URLs are accessible
4. **Build Order**: Always build libraries before applications

### Debug Configuration

Enable verbose logging:

```typescript
// In federation.config.js
module.exports = withNativeFederation({
  // ... other config
  dev: {
    verbose: true,
    logLevel: 'debug'
  }
});
```

Check configuration:
```bash
nx show project accounts-transactions
nx graph
```
