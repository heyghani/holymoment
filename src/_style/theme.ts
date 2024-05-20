// Import Modules
'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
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
  }
});

// Export Base Theme
export default theme;
