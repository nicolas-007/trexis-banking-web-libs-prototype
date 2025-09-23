import { definePreset } from '@primeng/themes';
import { BrandThemeConfig, BrandFontFace } from '@trexis/theme-system-config';

// Trexis logo SVG (based on the provided design)
const TREXIS_HEADER_SVG = `
<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="0.664697" transform="matrix(-1 0 0 1 30 14.6677)" fill="white"/>
<rect width="30" height="0.664696" transform="matrix(4.37114e-08 1 1 -4.37114e-08 14.6899 0)" fill="white"/>
<path d="M20.0297 26.8538H25.1035L17.4927 15.0111L25.1035 3.14624H20.0297L15.0223 11.3331L10.1035 3.14624H5.02966L12.5297 15.0111L5.02966 26.8538H10.1035L15.0223 18.7112L20.0297 26.8538Z" fill="#009FB7"/>
</svg>

`.trim();

function dataUrl(svg: string): string {
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

// Trexis card visual SVG
const TREXIS_CARD_VISUAL_SVG = `
<svg width="70" height="44" viewBox="0 0 70 44" fill="none" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.5" clip-path="url(#clip0_952_1430)">
<rect width="70" height="44" fill="white"/>
<rect width="70" height="44" rx="3" fill="#9A9A9A"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M-11.2895 13.037H2.30809C4.15116 13.1058 5.6467 13.6958 6.13335 15.7795L9.08847 30.7694L9.99374 35.2842L18.2705 13.037H27.2072L13.923 45.6274H4.98582L-2.54696 17.2792C-5.14597 15.7625 -8.11218 14.5427 -11.4286 13.6962L-11.2895 13.037Z" fill="white" fill-opacity="0.1"/>
<rect x="3.26531" y="13.037" width="11.4286" height="8.14815" rx="4.07407" fill="url(#paint2_linear_952_1430)"/>
<path d="M10.4094 12.787L10.4495 12.9882V12.9902L10.4544 13.0126C10.4575 13.0286 10.4614 13.0525 10.4671 13.0829C10.4784 13.1437 10.4946 13.2322 10.5139 13.3447C10.5526 13.57 10.604 13.8918 10.6555 14.2773C10.7584 15.0472 10.8626 16.0777 10.8626 17.1113C10.8626 18.1449 10.7584 19.1754 10.6555 19.9453C10.604 20.3307 10.5526 20.6525 10.5139 20.8779L10.4671 21.1396L10.4544 21.2099L10.4495 21.2324V21.2343L10.4094 21.4355H7.55006L7.51003 21.2343V21.2324L7.50514 21.2099L7.49147 21.1396C7.48011 21.0789 7.46391 20.9903 7.4446 20.8779C7.40589 20.6525 7.35449 20.3307 7.30299 19.9453C7.20015 19.1754 7.09695 18.1449 7.09694 17.1113C7.09694 16.0777 7.20016 15.0472 7.30299 14.2773L7.4446 13.3447L7.49147 13.0829L7.50514 13.0126L7.51003 12.9902V12.9882L7.55006 12.787H10.4094Z" fill="url(#paint3_linear_952_1430)" stroke="#A2A2A2" stroke-width="0.5"/>
</g>
<defs>
<linearGradient id="paint2_linear_952_1430" x1="20.4082" y1="17.1111" x2="12.7051" y2="6.30683" gradientUnits="userSpaceOnUse">
<stop stop-color="#DBDBDB"/>
<stop offset="0.378929" stop-color="#FAFAFA"/>
<stop offset="1" stop-color="#DEDEDE"/>
</linearGradient>
<linearGradient id="paint3_linear_952_1430" x1="16.3266" y1="6.92561" x2="4.12477" y2="5.52856" gradientUnits="userSpaceOnUse">
<stop stop-color="#DBDBDB"/>
<stop offset="0.379945" stop-color="#FAFAFA"/>
<stop offset="1" stop-color="#DEDEDE"/>
</linearGradient>
<clipPath id="clip0_952_1430">
<rect width="70" height="44" fill="white"/>
</clipPath>
</defs>
</svg>
`.trim();

// Trexis sidebar icons (inline SVG)
const TREXIS_ACCOUNTS_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="25" viewBox="0 0 26 25" fill="none">
<path d="M19.65 6.6H16.8V4.8C16.8 3.80997 15.945 3 14.9 3H11.1C10.055 3 9.2 3.80997 9.2 4.8V6.6H6.35C4.73493 6.6 3.5 7.76994 3.5 9.3V18.3C3.5 19.8301 4.73493 21 6.35 21H19.65C21.2651 21 22.5 19.8301 22.5 18.3V9.3C22.5 7.76994 21.2651 6.6 19.65 6.6ZM11.1 4.8H14.9V6.6H11.1V4.8ZM6.35 8.4H19.65C20.22 8.4 20.6 8.75997 20.6 9.3V11.1H5.4V9.3C5.4 8.75997 5.77997 8.4 6.35 8.4ZM19.65 19.2H6.35C5.77997 19.2 5.4 18.84 5.4 18.3V12.9H7.3V13.8C7.3 14.34 7.67997 14.7 8.25 14.7C8.82003 14.7 9.2 14.34 9.2 13.8V12.9H16.8V13.8C16.8 14.34 17.18 14.7 17.75 14.7C18.32 14.7 18.7 14.34 18.7 13.8V12.9H20.6V18.3C20.6 18.84 20.22 19.2 19.65 19.2Z" fill="currentColor"/>
</svg>

`.trim();

const TREXIS_MOVE_MONEY_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="23" height="25" viewBox="0 0 23 25" fill="currentColor">
<path d="M15.8374 1.28571L15.8374 1.28569C15.7963 1.24913 15.7801 1.22126 15.7743 1.20904C15.7687 1.19723 15.7696 1.19343 15.7696 1.19558C15.7696 1.19774 15.7687 1.19394 15.7743 1.18213C15.7801 1.16991 15.7963 1.14203 15.8374 1.10548C15.9953 0.964841 16.2291 0.964841 16.387 1.10548L21.7576 5.88791C21.7576 5.88795 21.7577 5.88799 21.7577 5.88803C21.7988 5.92461 21.815 5.95249 21.8208 5.96474C21.8264 5.97658 21.8255 5.98037 21.8255 5.97818C21.8255 5.97599 21.8264 5.97975 21.8208 5.99154C21.815 6.00374 21.7988 6.03162 21.7577 6.0682L16.387 10.8508C16.2291 10.9914 15.9953 10.9914 15.8374 10.8508C15.7963 10.8142 15.7801 10.7863 15.7743 10.7741C15.7687 10.7623 15.7696 10.7585 15.7696 10.7606C15.7696 10.7628 15.7687 10.759 15.7743 10.7472C15.7801 10.735 15.7963 10.7071 15.8374 10.6705L18.9254 7.92065L20.8871 6.17384H18.2604H1.34268C1.13469 6.17384 1.05165 6.11374 1.03425 6.09824C1.02465 6.08969 1.01916 6.08189 1.01454 6.0712C1.00965 6.05987 1 6.03158 1 5.9782C1 5.92482 1.00965 5.89653 1.01454 5.8852C1.01916 5.87451 1.02465 5.86671 1.03425 5.85816C1.05165 5.84266 1.13469 5.78256 1.34268 5.78256H18.2604H20.887L18.9255 4.03577L15.8374 1.28571Z" fill="currentColor" stroke="currentColor" stroke-width="1.8777"/>
<path d="M4.56512 16.8696H20.4829V16.8697H21.4829C21.6179 16.8697 21.6736 16.9125 21.7065 16.9498C21.7493 16.9983 21.8255 17.1274 21.8255 17.3914C21.8255 17.6555 21.7493 17.7845 21.7065 17.8331C21.6736 17.8703 21.6179 17.9131 21.4829 17.9131H4.56512H2.34925L3.81525 19.5747L6.90332 23.0748L6.90334 23.0748C7.10681 23.3054 7.10681 23.6513 6.90334 23.8819C6.80355 23.995 6.73166 24 6.71333 24C6.695 24 6.6231 23.995 6.52332 23.8819L1.15261 17.795C0.949131 17.5644 0.949131 17.2185 1.15261 16.9879L6.52332 10.9011C6.6231 10.788 6.695 10.783 6.71333 10.783C6.73166 10.783 6.80355 10.788 6.90334 10.9011C7.10681 11.1317 7.10681 11.4776 6.90334 11.7082L3.81527 15.208L2.34916 16.8696H4.56512Z" fill="currentColor" stroke="currentColor" stroke-width="1.3333"/>
</svg>
`.trim();

const TREXIS_CONTACT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="25" viewBox="0 0 26 25" fill="none">
<path d="M22.5 5.83333V16.5C22.5 16.8536 22.3541 17.1928 22.0945 17.4428C21.8348 17.6929 21.4826 17.8333 21.1154 17.8333H9.56252L6.78637 20.1758C6.78302 20.1793 6.77925 20.1824 6.77512 20.185C6.52649 20.3884 6.21087 20.5 5.88464 20.5C5.68151 20.4997 5.48093 20.4564 5.29704 20.3733C5.05785 20.2672 4.85548 20.0969 4.71414 19.8829C4.57279 19.6689 4.49846 19.4203 4.50002 19.1667V5.83333C4.50002 5.47971 4.6459 5.14057 4.90557 4.89052C5.16523 4.64048 5.51742 4.5 5.88464 4.5H21.1154C21.4826 4.5 21.8348 4.64048 22.0945 4.89052C22.3541 5.14057 22.5 5.47971 22.5 5.83333Z" fill="#0A2E3C"/>
</svg>

`.trim();


// (Deprecated) Trexis brand utilities CSS removed; Tailwind utilities are used instead


export const trexisCssVars: Record<string, string> = {
  '--ds-brand-50': '#E7F3F7', '--ds-brand-100': '#D0E7EF', '--ds-brand-200': '#A2CFDF',
  '--ds-brand-300': '#74B7CF', '--ds-brand-400': '#459FBE', '--ds-brand-500': '#0A2E3C',
  '--ds-brand-600': '#082733', '--ds-brand-700': '#061F29', '--ds-brand-800': '#041820',
  '--ds-brand-900': '#031016', '--ds-brand-950': '#020A0E',
  '--ds-text-primary': '#111827', '--ds-text-secondary': '#6B7280', '--ds-text-inverse': '#FFFFFF',
  '--ds-bg-primary': '#F5F5F5', '--ds-bg-secondary': '#FFFFFF', '--ds-surface-0': '#FFFFFF',
  '--ds-gray-50': '#F9FAFB', '--ds-gray-100': '#F3F4F6', '--ds-gray-200': '#E5E7EB',
  '--ds-gray-300': '#D1D5DB', '--ds-gray-400': '#9CA3AF', '--ds-gray-500': '#6B7280',
  '--ds-gray-600': '#4B5563', '--ds-gray-700': '#374151', '--ds-gray-800': '#1F2937',
  '--ds-gray-900': '#111827',
  '--ds-info-50': '#EFF6FF', '--ds-info-600': '#1C5CFD',
  '--ds-warning-50': '#FFF7ED', '--ds-warning-600': '#F18609',
  '--ds-error-50': '#FEF2F2', '--ds-error-600': '#D11F13',
  '--ds-success-50': '#ECFDF5', '--ds-success-600': '#0A8A38',
  '--ds-cta-bg': '#0A2E3C', '--ds-cta-bg-hover': '#082733', '--ds-cta-text': '#FFFFFF', '--ds-cta-border': '#0A2E3C',
  '--ds-focus-ring-shadow': '0 0 0 2px rgba(10,46,60,0.2)',
  '--ds-card-bg': '#FFFFFF', '--ds-card-border': '#E5E7EB', '--ds-card-shadow': '0 1px 2px rgba(0,0,0,0.06)',
  '--ds-table-border': '#E5E7EB', '--ds-border-subtle': '#EFEFEF',
  '--ds-table-row-striped': '#FAFAFA', '--ds-table-row-hover': '#F3F4F6',
  '--ds-selection-bg': '#E6F2F6', '--ds-selection-text': '#0A2E3C',
  '--ds-accent-500': '#009FB7', '--ds-accent-600': '#007E93',
  // Typography tokens
  '--ds-font-family': 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  '--ds-font-h1-size': '32px', '--ds-font-h1-weight': '700',
  '--ds-font-h2-size': '24px', '--ds-font-h2-weight': '700',
  '--ds-font-h3-size': '18px', '--ds-font-h3-weight': '400',
  '--ds-font-body-size': '16px', '--ds-font-body-weight': '400',
  '--ds-font-caption-size': '14px', '--ds-font-caption-weight': '400',
  '--ds-font-footnote-size': '12px', '--ds-font-footnote-weight': '400',
  // Shell/layout tokens
  '--ds-app-background': '#F5F5F5',
  '--ds-text-muted': '#8A8A8A',
  // Logo assets + sizes
  '--ds-logo-header': dataUrl(TREXIS_HEADER_SVG),
  '--ds-logo-header-w': '120px',
  '--ds-logo-header-h': '28px',
  // Optional dark variant (same for now)
  '--ds-logo-header-dark': dataUrl(TREXIS_HEADER_SVG),
  // Optional mark glyph for compact places
  '--ds-logo-mark': dataUrl(TREXIS_HEADER_SVG),
  '--ds-logo-mark-w': '24px',
  '--ds-logo-mark-h': '24px',

  // Sidebar navigation icons
  '--ds-icon-accounts': dataUrl(TREXIS_ACCOUNTS_SVG),
  '--ds-icon-move-money': dataUrl(TREXIS_MOVE_MONEY_SVG),
  '--ds-icon-contact': dataUrl(TREXIS_CONTACT_SVG),

  // Header action icons (PrimeIcons classes)
  '--ds-icon-mail': 'pi pi-envelope',
  '--ds-icon-notifications': 'pi pi-bell',
  '--ds-icon-profile': 'pi pi-user',
  '--ds-icon-chevron-down': 'pi pi-chevron-down',

  // Account card assets
  '--ds-card-visual-url': dataUrl(TREXIS_CARD_VISUAL_SVG),
  '--ds-signal-icon-url': '/assets/trexis/icons/trexis_small.png',
  '--ds-info-icon-url': '/assets/trexis/icons/info-icon.svg',
};

// Use the base preset by name so no '@primeng/themes/lara/*' sub-imports are emitted
export const trexisPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      50:'var(--ds-brand-50)',100:'var(--ds-brand-100)',200:'var(--ds-brand-200)',
      300:'var(--ds-brand-300)',400:'var(--ds-brand-400)',500:'var(--ds-brand-500)',
      600:'var(--ds-brand-600)',700:'var(--ds-brand-700)',800:'var(--ds-brand-800)',
      900:'var(--ds-brand-900)',950:'var(--ds-brand-950)'
    },
    colorScheme: {
      light: {
        primary: {
          color:'var(--ds-brand-500)', contrastColor:'var(--ds-text-inverse)',
          hoverColor:'var(--ds-brand-600)', activeColor:'var(--ds-brand-700)'
        },
        highlight: {
          background:'var(--ds-brand-50)', focusBackground:'var(--ds-brand-100)',
          color:'var(--ds-brand-800)', focusColor:'var(--ds-brand-900)'
        },
        surface: {
          0:'var(--ds-surface-0)', 50:'var(--ds-gray-50)', 100:'var(--ds-gray-100)',
          200:'var(--ds-gray-200)', 300:'var(--ds-gray-300)', 400:'var(--ds-gray-400)',
          500:'var(--ds-gray-500)', 600:'var(--ds-gray-600)', 700:'var(--ds-gray-700)',
          800:'var(--ds-gray-800)', 900:'var(--ds-gray-900)'
        },
        text: {
          color:'var(--ds-text-primary)', hoverColor:'var(--ds-text-primary)',
          mutedColor:'var(--ds-text-secondary)', hoverMutedColor:'var(--ds-text-primary)'
        }
      }
    }
  },
  components: {
    button: {
      root: { borderRadius:'{border.radius.xl}', fontFamily:'var(--ds-font-family)', fontSize:'0.875rem', fontWeight:'500', letterSpacing:'-0.01em', paddingX:'1.5rem', paddingY:'0.75rem', gap:'0.5rem' },
      background:'var(--ds-cta-bg)', hoverBackground:'var(--ds-cta-bg-hover)', activeBackground:'var(--ds-cta-bg-hover)',
      color:'var(--ds-cta-text)', borderColor:'var(--ds-cta-border)', hoverBorderColor:'var(--ds-cta-bg-hover)',
      outlined:{ borderColor:'var(--ds-gray-200)' }
    },
    inputtext: {
      root:{ background:'var(--ds-gray-50)', borderColor:'var(--ds-gray-200)', borderRadius:'{border.radius.lg}', color:'var(--ds-text-primary)', fontFamily:'var(--ds-font-family)', fontSize:'0.875rem', paddingX:'0.75rem', paddingY:'0.875rem' },
      hover:{ borderColor:'var(--ds-gray-300)' },
      focus:{ borderColor:'{primary.color}', boxShadow:'var(--ds-focus-ring-shadow)' },
      invalid:{ borderColor:'var(--ds-error-600)' }
    },
    card: {
      root:{ background:'var(--ds-card-bg)', borderColor:'var(--ds-card-border)', borderRadius:'{border.radius.xl}', boxShadow:'var(--ds-card-shadow)', color:'var(--ds-text-primary)' },
      body:{ padding:'1.5rem' }, title:{ fontSize:'1.125rem', fontWeight:'600', marginBottom:'0.5rem' },
      subtitle:{ color:'var(--ds-text-secondary)', fontSize:'0.875rem', marginBottom:'1rem' }
    },
    dialog: {
      root:{ borderRadius:'{border.radius.xl}', boxShadow:'0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)' },
      header:{ borderBottomColor:'var(--ds-gray-200)', padding:'1.5rem' },
      content:{ padding:'1.5rem' }, footer:{ borderTopColor:'var(--ds-gray-200)', padding:'1.5rem' }
    },
    table: {
      root:{ borderColor:'var(--ds-table-border)', borderRadius:'{border.radius.xl}' },
      header:{ background:'transparent', borderColor:'var(--ds-table-border)' },
      headerCell:{ color:'var(--ds-text-primary)', fontWeight:'500', fontSize:'0.875rem', padding:'12px 8px 16px 8px' },
      bodyRow:{ borderColor:'var(--ds-border-subtle)' },
      bodyCell:{ padding:'21px 10px', color:'var(--ds-text-secondary)', background:'transparent' },
      striped:{ background:'var(--ds-table-row-striped)' },
      hover:{ background:'var(--ds-table-row-hover)' },
      row:{ selected:{ background:'var(--ds-selection-bg)', color:'var(--ds-selection-text)' } }
    },
    toolbar: {
      root: {
        background: '{primary.600}',
        color: '{primary.contrast.color}',
        borderRadius: '0',
        padding: '.5rem 1rem',
        borderColor: 'transparent'
      }
    },
    message: {
      root: {
        borderRadius: '0',
        padding: '.75rem 1rem',
        width: '100%',
        minHeight: '3rem'
      },
      text: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        color: 'var(--ds-text-primary, #111827)'
      },
      icon: {
        size: '1rem',
        color: 'var(--ds-accent-600, #007E93)'
      },
      info: {
        background: 'color-mix(in srgb, var(--ds-accent-500, #009FB7) 14%, transparent)',
        borderColor: 'var(--ds-accent-500, #009FB7)',
        color: 'var(--ds-text-primary, #111827)'
      },
      close: {
        insetInlineEnd: '.75rem',
        insetBlockStart: '.75rem',
        width: '1rem',
        height: '1rem',
        color: 'var(--ds-accent-600, #007E93)',
        opacity: '.9',
        hover: {
          opacity: '1'
        }
      }
    }
  }
});

export const trexisFontFaces: BrandFontFace[] = [
  {
    family: 'Montserrat',
    weight: '100 900',
    style: 'normal',
    display: 'swap',
    src: [{ url: '/assets/trexis/fonts/Montserrat-VariableFont_wght.ttf', format: 'woff2-variations' }],
    preload: true,
    crossOrigin: 'anonymous'
  },
  {
    family: 'Montserrat',
    weight: '100 900',
    style: 'italic',
    display: 'swap',
    src: [{ url: '/assets/trexis/fonts/Montserrat-Italic-VariableFont_wght.ttf', format: 'woff2-variations' }],
    preload: false,
    crossOrigin: 'anonymous'
  }
];

export const trexisTheme: BrandThemeConfig = {
  preset: trexisPreset,
  cssVars: trexisCssVars,
  fontFaces: trexisFontFaces,
  options: {
    darkModeSelector: '.app-dark',
    cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
  },
  ripple: true,
  inputStyle: 'outlined'
};
