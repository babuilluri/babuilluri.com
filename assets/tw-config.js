/* Tailwind (CDN) design tokens, taken from the Stitch "Dr. Illuri VLSI Lab Portal" design. */
globalThis.tailwind = globalThis.tailwind || {};
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'light-green': '#86EFAC', 'on-light-green': '#00210F',
        'success': '#10B981', 'warning': '#F59E0B',
        'light-primary': '#0037B0', 'light-on-primary': '#FFFFFF',
        'light-secondary': '#006780', 'light-tertiary': '#5700C0',
        'light-surface': '#F8F9FF',
        'light-surface-container-lowest': '#FFFFFF', 'light-surface-container-low': '#EFF4FF',
        'light-surface-container': '#E5EEFF', 'light-surface-container-high': '#DCE9FF',
        'light-on-surface': '#0B1C30', 'light-on-surface-variant': '#434655',
        'light-outline-variant': '#C4C5D7',
        'dark-primary': '#B7C4FF', 'dark-on-primary': '#002682', 'dark-primary-container': '#1D4ED8',
        'dark-on-primary-container': '#CAD3FF',
        'dark-secondary': '#6CD3F7', 'dark-tertiary': '#D2BBFF',
        'dark-surface': '#031427',
        'dark-surface-container-lowest': '#000F21', 'dark-surface-container-low': '#0B1C30',
        'dark-surface-container': '#102034', 'dark-surface-container-high': '#1B2B3F',
        'dark-on-surface': '#D3E4FE', 'dark-on-surface-variant': '#C4C5D7',
        'dark-outline-variant': '#434655',
      },
      borderRadius: { 'sm': '4px', 'DEFAULT': '8px', 'md': '12px', 'lg': '16px', 'xl': '24px', 'full': '9999px' },
      spacing: { 'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px', 'gutter-xl': '32px', 'section': '64px' },
      fontFamily: {
        'display': ['"Space Grotesk"', 'sans-serif'], 'headline': ['"Space Grotesk"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'], 'label': ['"Inter"', 'sans-serif'], 'mono': ['"Space Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['52px', { lineHeight: '58px', letterSpacing: '-1px', fontWeight: '700' }],
        'display-lg-mobile': ['34px', { lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg-mobile': ['26px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'title-lg': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'body-md': ['15px', { lineHeight: '24px' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.25px', fontWeight: '500' }],
        'mono-md': ['13px', { lineHeight: '20px' }],
      },
    },
  },
};
