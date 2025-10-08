import type { Config } from 'tailwindcss';

// helper: var() mapping
const mapScale = (keys: string[], prefix: string) =>
  Object.fromEntries(keys.map(k => [k, `var(--${prefix}-${k})`]));

const shades = ['50','100','200','300','400','500','600','700','800','900','950'];

export default {
  content: [
    './src/**/*.{html,ts,css}',

    // --- Option A: let UI‑SDK see MFE templates that use TW classes (recommended) ---
    '../../apps/ui-header/src/**/*.{html,ts}',
    '../../apps/ui-sidebar/src/**/*.{html,ts}',
    '../../apps/small-business-banking/src/**/*.{html,ts}',
  ],
  darkMode: ['class', '.app-dark'],
  theme: {
    screens: {
      sm:'640px', md:'768px', lg:'1024px', xl:'1280px','2xl':'1536px',
    },
    extend: {
      fontFamily: {
        sans: ['var(--ds-font-family)','system-ui','sans-serif'],
      },
      colors: {
        brand: mapScale(shades, 'ds-brand'),
        gray:  mapScale(shades, 'ds-gray'),
        // expose your accent tokens so we can use text-accent-500
        accent: {
          50:  'var(--ds-accent-50,  var(--ds-brand-50))',
          100: 'var(--ds-accent-100, var(--ds-brand-100))',
          200: 'var(--ds-accent-200, var(--ds-brand-200))',
          300: 'var(--ds-accent-300, var(--ds-brand-300))',
          400: 'var(--ds-accent-400, var(--ds-brand-400))',
          500: 'var(--ds-accent-500)', // Trexis teal / ZiFi purple
          600: 'var(--ds-accent-600)', // darker accent
          700: 'var(--ds-accent-700, var(--ds-brand-700))',
          800: 'var(--ds-accent-800, var(--ds-brand-800))',
          900: 'var(--ds-accent-900, var(--ds-brand-900))',
          950: 'var(--ds-accent-950, var(--ds-brand-950))',
        },

        success: { 50:'var(--ds-success-50)', 600:'var(--ds-success-600)' },
        warning: { 50:'var(--ds-warning-50)', 600:'var(--ds-warning-600)' },
        error:   { 50:'var(--ds-error-50)',   600:'var(--ds-error-600)' },
        info:    { 50:'var(--ds-info-50)',    600:'var(--ds-info-600)' },

        surface: { // NEW: we use these often in MFEs
          0:  'var(--ds-surface-0)',
          50: 'var(--ds-app-background, #F5F5F5)',
          100:'var(--ds-gray-100)',
          200:'var(--ds-gray-200)',
          300:'var(--ds-gray-300)',
          400:'var(--ds-gray-400)',
          500:'var(--ds-gray-500)',
          600:'var(--ds-gray-600)',
          700:'var(--ds-gray-700)',
          800:'var(--ds-gray-800)',
          900:'var(--ds-gray-900)',
        },
        text: {
          primary:   'var(--ds-text-primary)',
          secondary: 'var(--ds-text-secondary)',
          inverse:   'var(--ds-text-inverse)',
        },

        // Card rail color
        'card-rail': 'var(--ds-card-rail-color, var(--ds-accent-500))',

        white:'#ffffff', black:'#101828', transparent:'transparent', current:'currentColor'
      },
      borderRadius: {
        md: 'var(--ds-radius-md, 12px)',
        lg: 'var(--ds-radius-lg, 16px)'
      },
      boxShadow: {
        sm: 'var(--ds-shadow-sm, 0 1px 2px rgba(0,0,0,.05))',
        md: 'var(--ds-shadow-md, 0 4px 10px rgba(0,0,0,.08))',
        'focus-ring': 'var(--ds-focus-ring-shadow, 0 0 0 2px rgba(10,46,60,0.2))'
      }
    }
  },
  plugins: [],
  corePlugins: { preflight: true },
  // safelist: [
  //   // Color utilities we want at runtime
  //   { pattern: /^bg-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
  //   { pattern: /^text-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
  //   { pattern: /^text-accent-(50|100|200|300|400|500|600|700|800|900|950)$/ },   // keep accent classes
  //   { pattern: /^border-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },

  //   // surface + text token helpers used by MFEs/SDK
  //   { pattern: /^bg-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
  //   { pattern: /^border-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
  //   { pattern: /^text-text-(primary|secondary|inverse)$/ },

  //   // Rings used in focus/active
  //   'ring-2','ring-inset','ring-offset-2',
  //   'focus-visible:ring-2','focus-visible:ring-inset','focus-visible:ring-offset-2',
  //   'ring-brand-500','focus-visible:ring-brand-500',

  //   // Common layout/text utilities used by consumers
  //   'flex','inline-flex','items-center','justify-between','justify-center','text-right',
  //   'grid','grid-cols-1','sm:grid-cols-2','grid-rows-[72px_auto]',
  //   'gap-1','gap-1.5','gap-2','gap-3','gap-4',
  //   'p-4','p-5','px-3','px-4','py-1','py-2','py-3','mb-4',
  //   'h-11','h-14','h-9','h-[72px]','w-9',
  //   'rounded','rounded-lg','rounded-full',
  //   'text-xs','text-sm','text-base','text-lg','text-3xl','font-bold','tracking-tight',
  //   'uppercase','leading-normal','select-none','sticky','top-0','top-11',
  //   'hover:shadow-md','shadow-sm','shadow','shadow-md','transition','transition-opacity','transition-colors',
  //   'hover:opacity-80', 'rounded-tl', 'rounded-bl',

  //   //exact arbitrary values used in your sidebar/header (since content may not scan MFEs)
  //   'w-20','h-[292px]','h-[688px]','w-[25px]','h-[25px]',
  //   'gap-[5px]','px-[25.5px]','rounded-[23px]',
  //   'ml-[-12.5px]','mr-[-12.5px]','ml-[-20px]','mr-[-20px]','ml-[-9px]','mr-[-9px]',
  //   'text-[9px]','tracking-[0.18px]',
  //   'bg-white/10','hover:bg-white/10',
  //   'shadow-[0_4px_20px_rgba(0,0,0,0.10)]', 'rounded-r-none', 'rounded-[4px_0_0_4px]',

  //   // SVG/graphics helpers you already had
  //   'fill-none','stroke-brand-500','stroke-[3]',

  //   // Data state variants you're using
  //   'data-[active=true]:bg-brand-50','data-[active=true]:text-brand-700','data-[active=true]:border-brand-200',
  //   'data-[active=true]:ring-2','data-[active=true]:ring-brand-500','data-[active=true]:ring-offset-2',

  //   // --- Header-specific additions ---
  //   'w-full', 'max-w-screen-2xl', 'mx-auto', 'px-3', 'sm:px-4',
  //   'inline-flex', 'gap-[15px]',
  //   'h-[29px]', 'rounded-[23px]', 'hover:bg-gray-100/70', 'transition-colors',
  //   'w-6','h-6','w-5','h-5','w-4','h-4','w-[25px]','h-[25px]',
  //   'w-[28%]','h-[60%]','w-[84%]','h-[76%]','w-[85.71%]',
  //   'relative','absolute','inset-0','translate-x-[16%]','translate-y-[12%]',
  //   'top-0','left-0','h-full','opacity-80',
  //   'text-xs','font-medium','rounded',
  //   'hover:opacity-70','transition-opacity','duration-200',
  //   'shrink-0','min-w-0','truncate','focus:outline-none','focus-visible:ring-2','focus-visible:ring-offset-2',
  //   'bg-info-50','border-info-600','text-info-600','focus-visible:ring-info-600',
  //   'bg-success-50','border-success-600','text-success-600','focus-visible:ring-success-600',
  //   'bg-warning-50','border-warning-600','text-warning-600','focus-visible:ring-warning-600',
  //   'bg-error-50','border-error-600','text-error-600','focus-visible:ring-error-600',
  //   'bg-card-rail'
  // ]
  safelist: [
    { pattern: /.*/ }
  ]
} satisfies Config;
