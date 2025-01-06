'use client';
// import modules
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    assets: {
      backgroundImage?: string;
      backgroundImageMobile?: string;
      btnOverlay?: string;
      btnOverlayMobile?: string;
    };
    text: {
      title: string;
      desc: string;
    };
  }
  interface ThemeOptions {
    assets?: {
      backgroundImage?: string;
      backgroundImageMobile?: string;
      btnOverlay?: string;
      btnOverlayMobile?: string;
    };
    text: {
      title: string;
      desc: string;
    };
  }
}

export const defaultTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FFC90D',
      dark: '#FFC90D'
    },
    secondary: {
      main: '#FFFFFF50',
      dark: '#FFFFFF50'
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--primary-color': '#FFC90D',
          '--secondary-color': '#FFFFFF50'
        }
      }
    }
  },
  assets: {},
  text: {
    title: 'SET YOUR MEMORIES FREE!',
    desc: 'Your unforgettable nights are just a scan away. Relive the magic of HW Group its free now!'
  }
});

export const halloweenTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF7900',
      dark: '#FF7900'
    },
    secondary: {
      main: '#FFFFFF',
      dark: '#FFFFFF'
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--primary-color': '#FF7900',
          '--secondary-color': '#FFFFFF'
        }
      }
    }
  },
  assets: {
    backgroundImage: '/assets/background/bg-halloween.svg',
    backgroundImageMobile: '/assets/background/bg-halloween-mobile.svg',
    btnOverlay: '/assets/background/btn-overlay.svg',
    btnOverlayMobile: '/assets/background/btn-overlay-mobile.svg'
  },
  text: {
    title: 'SPOOKY SEASON AT HWG, CAPTURED',
    desc: 'Whether it’s a fun costume, a spooky face, or a goofy grin, your photos are just a face recognition away.'
  }
});
